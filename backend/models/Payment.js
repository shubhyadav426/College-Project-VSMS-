const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
    vehicleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vehicle",
    },
    amount: {
        type: Number,
        required: true,
    },
    method: {
        type: String,
        enum: [ "Cash", "UPI", "Card" ],
        required: true,
    },
    status: {
        type: String,
        default: "Completed",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("Payment", paymentSchema);