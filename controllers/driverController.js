import Driver from '../models/Driver.js';

// @desc    Fetch all drivers
// @route   GET /api/drivers
// @access  Public
export const getDrivers = async (req, res) => {
    const drivers = await Driver.find({});
    res.json(drivers);
};

// @desc    Add a driver
// @route   POST /api/drivers
// @access  Private/Admin
export const addDriver = async (req, res) => {
    const { name, contact, licenseNumber, experienceYears, pricePerDay, image } = req.body;
    const driver = new Driver({ name, contact, licenseNumber, experienceYears, pricePerDay, image });
    const createdDriver = await driver.save();
    res.status(201).json(createdDriver);
};
