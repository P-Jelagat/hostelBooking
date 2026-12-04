import mongoose from "mongoose";

const bedSchema = new mongoose.Schema({
    bedNumber: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["available", "occupied"],
        default: "available"
    }
});

const roomSchema = new mongoose.Schema({
    roomNumber: {
        type: String,
        required: true
    },

    beds: [bedSchema]
});

const hostelSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    description: String,

    price: {
        type: Number,
        required: true
    },

    image: String,

    amenities: [String],

    rooms: [roomSchema]

}, { timestamps: true });

export default mongoose.model("Hostel", hostelSchema);