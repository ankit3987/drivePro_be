import express from 'express';
import { getDrivers, addDriver } from '../controllers/driverController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(getDrivers)
    .post(protect, admin, addDriver);

export default router;
