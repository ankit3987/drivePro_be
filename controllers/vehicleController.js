import Vehicle from '../models/Vehicle.js';

// @desc    Fetch all vehicles
// @route   GET /api/vehicles
// @access  Public
export const getVehicles = async (req, res) => {
    const vehicles = await Vehicle.find({});
    res.json(vehicles);
};

// @desc    Add a vehicle
// @route   POST /api/vehicles
// @access  Private/Admin
export const addVehicle = async (req, res) => {
    const { make, model, year, category, pricePerDay, image } = req.body;
    const vehicle = new Vehicle({ make, model, year, category, pricePerDay, image });
    const createdVehicle = await vehicle.save();
    res.status(201).json(createdVehicle);
};
