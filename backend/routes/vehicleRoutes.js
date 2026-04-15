const express = require("express");
const router = express.Router();
const Vehicle = require("../models/Vehicle");


// DASHBOARD DATA
router.get("/dashboard", async (req, res) =>
{
    try
    {
        const total = await Vehicle.countDocuments();
        const active = await Vehicle.countDocuments({ status: "Active" });
        const inactive = await Vehicle.countDocuments({ status: "Inactive" });

        res.json({
            total,
            active,
            inactive,
        });
    } catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});


// Add Vehicle
router.post("/", async (req, res) =>
{
    const vehicle = new Vehicle(req.body);
    await vehicle.save();
    res.json(vehicle);
});


// Get All Vehicles
router.get("/", async (req, res) =>
{
    const vehicles = await Vehicle.find();
    res.json(vehicles);
});


// Update Vehicle
router.put("/:id", async (req, res) =>
{
    const updated = await Vehicle.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(updated);
});


// Delete Vehicle
router.delete("/:id", async (req, res) =>
{
    await Vehicle.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});


module.exports = router;