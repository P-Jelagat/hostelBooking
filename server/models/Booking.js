import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    hostel: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hostel",
        required: true
    },

    roomId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },

    bedId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },

    amount: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ["pending", "confirmed", "cancelled"],
        default: "pending"
    }

}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);