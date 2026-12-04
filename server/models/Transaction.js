import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    booking: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Booking",
        required: true
    },

    phoneNumber: {
        type: String,
        required: true
    },

    amount: {
        type: Number,
        required: true
    },

    transactionReference: {
        type: String,
        required: true,
        unique: true
    },

    // Daraja payment details
    checkoutRequestId: String,
    merchantRequestId: String,
    mpesaReceiptNumber: String,
    resultDescription: String,

    status: {
        type: String,
        enum: ["pending", "successful", "failed"],
        default: "pending"
    }

}, { timestamps: true });

export default mongoose.model("Transaction", transactionSchema);