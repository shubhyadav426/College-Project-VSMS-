const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
    vehicleNumber: String,
    vehicleName: String,
    model: String,
    type: String,
    status: {
        type: String,
        default: "Available"
    }
}, { timestamps: true });

module.exports = mongoose.model("Vehicle", vehicleSchema);
