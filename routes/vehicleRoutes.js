import express from 'express';
import { getVehicles, addVehicle } from '../controllers/vehicleController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(getVehicles)
    .post(protect, admin, addVehicle);

export default router;
