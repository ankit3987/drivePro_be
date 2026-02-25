import express from 'express';
import { addBooking, getMyBookings, getBookings } from '../controllers/bookingController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .post(protect, addBooking)
    .get(protect, admin, getBookings);

router.route('/mybookings').get(protect, getMyBookings);

export default router;
