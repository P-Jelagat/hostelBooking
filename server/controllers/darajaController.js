import axios from "axios";
import crypto from "crypto";
import Hostel from "../models/Hostel.js";
import Booking from "../models/Booking.js";
import Transaction from "../models/Transaction.js";

const BASE_URL = "https://sandbox.safaricom.co.ke";

const getAccessToken = async () => {
    const consumerKey = process.env.DARAJA_CONSUMER_KEY?.trim();
    const consumerSecret = process.env.DARAJA_CONSUMER_SECRET?.trim();

    if (!consumerKey || !consumerSecret) {
        throw new Error("Daraja Consumer Key or Secret is missing.");
    }

    console.log("Daraja credentials loaded:", {
        consumerKeyPresent: !!consumerKey,
        consumerSecretPresent: !!consumerSecret
    });

    const response = await axios.get(
        "https://sandbox.safaricom.co.ke/oauth/v1/generate",
        {
            params: {
                grant_type: "client_credentials"
            },
            auth: {
                username: consumerKey,
                password: consumerSecret
            },
            headers: {
                Accept: "application/json"
            }
        }
    );

    return response.data.access_token;
};

const formatPhone = (phone) => {
    let number = phone.replace(/\D/g, "");

    if (number.startsWith("0")) {
        number = "254" + number.substring(1);
    }

    if (number.startsWith("7") || number.startsWith("1")) {
        number = "254" + number;
    }

    return number;
};

export const initiateDarajaPayment = async (req, res) => {
    try {
        const { hostelId, roomId, bedId, phoneNumber } = req.body;

        if (!hostelId || !roomId || !bedId || !phoneNumber) {
            return res.status(400).json({
                message: "Missing payment information."
            });
        }

        const hostel = await Hostel.findById(hostelId);

        if (!hostel) {
            return res.status(404).json({ message: "Hostel not found." });
        }

        const room = hostel.rooms.id(roomId);
        const bed = room?.beds.id(bedId);

        if (!bed || bed.status !== "available") {
            return res.status(400).json({
                message: "This bed is no longer available."
            });
        }

        const amount = Math.round(hostel.price);
        const phone = formatPhone(phoneNumber);

        const booking = await Booking.create({
            student: req.user.id,
            hostel: hostel._id,
            roomId,
            bedId,
            amount,
            status: "pending"
        });

        const transaction = await Transaction.create({
            student: req.user.id,
            booking: booking._id,
            phoneNumber: phone,
            amount,
            transactionReference: `HH-${Date.now()}-${crypto.randomInt(1000, 9999)}`,
            status: "pending"
        });

        const token = await getAccessToken();

        const timestamp = new Date()
            .toISOString()
            .replace(/[-T:.Z]/g, "")
            .slice(0, 14);

        const shortcode = process.env.DARAJA_SHORTCODE;
        const password = Buffer.from(
            `${shortcode}${process.env.DARAJA_PASSKEY}${timestamp}`
        ).toString("base64");

        const response = await axios.post(
            `${BASE_URL}/mpesa/stkpush/v1/processrequest`,
            {
                BusinessShortCode: shortcode,
                Password: password,
                Timestamp: timestamp,
                TransactionType: "CustomerPayBillOnline",
                Amount: amount,
                PartyA: phone,
                PartyB: shortcode,
                PhoneNumber: phone,
                CallBackURL: process.env.DARAJA_CALLBACK_URL,
                AccountReference: "HOSTELHUB",
                TransactionDesc: "Hostel Booking"
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );

        transaction.checkoutRequestId =
            response.data.CheckoutRequestID;

        transaction.merchantRequestId =
            response.data.MerchantRequestID;

        await transaction.save();

        res.status(200).json({
            message: "Daraja payment request submitted.",
            transaction,
            darajaResponse: response.data
        });

    } catch (error) {
    console.error("DARAJA ERROR:", error.message);
    console.error("STATUS:", error.response?.status);
    console.error("RESPONSE:", error.response?.data);
    console.error("URL:", error.config?.url);

    res.status(500).json({
        message: "Daraja request failed.",
        details: error.response?.data || error.message
    });
}
};

export const darajaCallback = async (req, res) => {
    try {
        const callback = req.body?.Body?.stkCallback;

        if (!callback) {
            return res.status(400).json({
                message: "Invalid callback."
            });
        }

        const transaction = await Transaction.findOne({
            checkoutRequestId: callback.CheckoutRequestID
        });

        if (!transaction || transaction.status !== "pending") {
            return res.json({ ResultCode: 0, ResultDesc: "Received" });
        }

        const booking = await Booking.findById(transaction.booking);

        if (callback.ResultCode === 0) {
            const items = callback.CallbackMetadata?.Item || [];

            const receipt = items.find(
                item => item.Name === "MpesaReceiptNumber"
            )?.Value;

            const hostel = await Hostel.findById(booking.hostel);
            const room = hostel?.rooms.id(booking.roomId);
            const bed = room?.beds.id(booking.bedId);

            if (!bed || bed.status !== "available") {
                transaction.status = "failed";
                transaction.resultDescription = "Bed no longer available.";
                booking.status = "cancelled";
            } else {
                bed.status = "occupied";
                await hostel.save();

                transaction.status = "successful";
                transaction.mpesaReceiptNumber = receipt;
                transaction.resultDescription = callback.ResultDesc;

                booking.status = "confirmed";
            }
        } else {
            transaction.status = "failed";
            transaction.resultDescription = callback.ResultDesc;
            booking.status = "cancelled";
        }

        await transaction.save();
        await booking.save();

        return res.json({
            ResultCode: 0,
            ResultDesc: "Callback processed successfully."
        });

    } catch (error) {
        console.error("Daraja callback error:", error.message);

        return res.status(500).json({
            message: "Callback processing failed."
        });
    }
};