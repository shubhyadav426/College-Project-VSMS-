const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");

// 💰 ADD PAYMENT
router.post("/", async (req, res) =>
{
    try
    {
        const payment = new Payment(req.body);
        await payment.save();
        res.json(payment);
    } catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

// 📋 GET ALL PAYMENTS
router.get("/", async (req, res) =>
{
    try
    {
        const payments = await Payment.find().populate("vehicleId");
        res.json(payments);
    } catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;