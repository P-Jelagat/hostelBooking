import express from "express";
import Transaction from "../models/Transaction.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, adminOnly, async (req, res) => {
    try {
        const transactions = await Transaction.find()
            .populate("student", "name email registrationNumber")
            .sort({ createdAt: -1 });

        res.json(transactions);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

export default router;
