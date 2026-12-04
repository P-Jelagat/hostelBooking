import Hostel from "../models/Hostel.js";
import Booking from "../models/Booking.js";
import Transaction from "../models/Transaction.js";

// Start a payment
export const initiatePayment = async (req, res) => {
    try {
        const { hostelId, roomId, bedId, phoneNumber } = req.body;

        if (!hostelId || !roomId || !bedId || !phoneNumber) {
            return res.status(400).json({
                message: "Please provide all booking and payment details."
            });
        }

        // Check whether the selected bed exists and is available
        const hostel = await Hostel.findOne({
            _id: hostelId,
            rooms: {
                $elemMatch: {
                    _id: roomId,
                    beds: {
                        $elemMatch: {
                            _id: bedId,
                            status: "available"
                        }
                    }
                }
            }
        });

        if (!hostel) {
            return res.status(400).json({
                message: "This bed is no longer available."
            });
        }

        const room = hostel.rooms.id(roomId);
        const bed = room.beds.id(bedId);

        // Create pending booking
        const booking = await Booking.create({
            student: req.user.id,
            hostel: hostelId,
            roomId,
            bedId,
            amount: hostel.price,
            status: "pending"
        });

        // Create pending transaction
        const transactionReference =
            `HH-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        const transaction = await Transaction.create({
            student: req.user.id,
            booking: booking._id,
            phoneNumber,
            amount: hostel.price,
            transactionReference,
            status: "pending"
        });

        res.status(201).json({
            message: "Payment initiated successfully.",
            booking,
            transaction,
            hostel: hostel.name,
            room: room.roomNumber,
            bed: bed.bedNumber
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Simulate a payment result
export const simulatePayment = async (req, res) => {
    try {
        const { outcome } = req.body;

        if (!["success", "failed", "cancelled"].includes(outcome)) {
            return res.status(400).json({
                message: "Invalid payment outcome."
            });
        }

        const transaction = await Transaction.findOne({
            _id: req.params.id,
            student: req.user.id
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found."
            });
        }

        if (transaction.status !== "pending") {
            return res.status(400).json({
                message: "This transaction has already been processed."
            });
        }

        const booking = await Booking.findById(transaction.booking);

        if (!booking || booking.status !== "pending") {
            return res.status(400).json({
                message: "This booking cannot be processed."
            });
        }

        if (outcome === "success") {

            // Atomically occupy the selected bed only if it is still available
            const updatedHostel = await Hostel.findOneAndUpdate(
                {
                    _id: booking.hostel,
                    rooms: {
                        $elemMatch: {
                            _id: booking.roomId,
                            beds: {
                                $elemMatch: {
                                    _id: booking.bedId,
                                    status: "available"
                                }
                            }
                        }
                    }
                },
                {
                    $set: {
                        "rooms.$[room].beds.$[bed].status": "occupied"
                    }
                },
                {
                    arrayFilters: [
                        { "room._id": booking.roomId },
                        {
                            "bed._id": booking.bedId,
                            "bed.status": "available"
                        }
                    ],
                    new: true
                }
            );

            if (!updatedHostel) {
                transaction.status = "failed";
                await transaction.save();

                booking.status = "cancelled";
                await booking.save();

                return res.status(409).json({
                    message: "Sorry, this bed has already been booked."
                });
            }

            transaction.status = "successful";
            booking.status = "confirmed";

        } else {
            transaction.status = outcome;
            booking.status = "cancelled";
        }

        await transaction.save();
        await booking.save();

        res.json({
            message: outcome === "success"
                ? "Payment successful! Your bed is confirmed."
                : `Payment ${outcome}. Your booking was not confirmed.`,
            transaction,
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};