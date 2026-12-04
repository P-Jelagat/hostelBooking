import express from "express";
import Hostel from "../models/Hostel.js";

const router = express.Router();

// GET ALL HOSTELS
router.get("/", async (req, res) => {
    try {
        const hostels = await Hostel.find();

        const formattedHostels = hostels.map(hostel => {
            const totalBeds = hostel.rooms.reduce(
                (total, room) => total + room.beds.length, 0
            );

            const availableBeds = hostel.rooms.reduce(
                (total, room) =>
                    total + room.beds.filter(
                        bed => bed.status === "available"
                    ).length,
                0
            );

            return {
                ...hostel.toObject(),
                totalBeds,
                availableBeds,
                occupiedBeds: totalBeds - availableBeds
            };
        });

        res.json(formattedHostels);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET SINGLE HOSTEL
router.get("/:id", async (req, res) => {
    try {
        const hostel = await Hostel.findById(req.params.id);

        if (!hostel) {
            return res.status(404).json({
                message: "Hostel not found."
            });
        }

        res.json(hostel);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

export default router;