import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Hostel from "./models/Hostel.js";
import dns from "dns/promises"

dns.setServers(['1.1.1.1', '8.8.8.8']);


dotenv.config();

const seedHostels = async () => {

    try {

        await connectDB();

        await Hostel.deleteMany();

        const hostelData = [
            {
                name: "The Ivy Residence",
                location: "North Campus",
                description: "Modern student accommodation with comfortable living spaces.",
                price: 5000,
                amenities: ["WiFi", "Laundry", "Study Area", "Security"]
            },
            {
                name: "Maple Heights",
                location: "East Campus",
                description: "Affordable accommodation in a peaceful environment.",
                price: 4500,
                amenities: ["WiFi", "Parking", "Security", "Water"]
            },
            {
                name: "The Residence",
                location: "West Campus",
                description: "A contemporary residence designed for student living.",
                price: 6000,
                amenities: ["WiFi", "Study Area", "Laundry", "Security"]
            },
            {
                name: "Willow Gardens",
                location: "South Campus",
                description: "Comfortable accommodation with spacious rooms.",
                price: 5500,
                amenities: ["WiFi", "Kitchen", "Security", "Water"]
            },
            {
                name: "Cedar House",
                location: "Central Campus",
                description: "Convenient student accommodation close to campus facilities.",
                price: 4000,
                amenities: ["WiFi", "Laundry", "Parking", "Security"]
            }
        ];

        const hostels = hostelData.map((hostel) => {

            const rooms = [];

            for (let i = 1; i <= 5; i++) {

                const beds = [];

                for (let j = 1; j <= 5; j++) {

                    beds.push({
                        bedNumber: `B${j}`,
                        status: "available"
                    });

                }

                rooms.push({
                    roomNumber: `R10${i}`,
                    beds
                });

            }

            return {
                ...hostel,
                rooms
            };

        });

        await Hostel.insertMany(hostels);

        console.log("Hostels seeded successfully!");
        console.log("5 hostels created.");
        console.log("25 rooms created.");
        console.log("125 bed spaces created.");

        await mongoose.connection.close();

        process.exit(0);

    } catch (error) {

        console.error("Seeding failed:", error);

        await mongoose.connection.close();

        process.exit(1);

    }

};

seedHostels();