import express from "express";

import {
    initiatePayment,
    simulatePayment
} from "../controllers/transactionController.js";

import Transaction from "../models/Transaction.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

import {
    initiateDarajaPayment,
    darajaCallback
} from "../controllers/darajaController.js";

const router = express.Router();

router.post("/daraja/initiate", protect, initiateDarajaPayment);

router.post("/daraja/callback", darajaCallback);

// Student payment endpoints
router.post("/initiate", protect, initiatePayment);
router.post("/:id/simulate", protect, simulatePayment);

// Admin transaction history
router.get("/", protect, adminOnly, async (req, res) => {
    try {
        const transactions = await Transaction.find()
            .populate("student", "name email registrationNumber")
            .populate("booking")
            .sort({ createdAt: -1 });

        res.json(transactions);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


export default router;