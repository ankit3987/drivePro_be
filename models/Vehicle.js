import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
    make: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    category: { type: String, enum: ['Economy', 'Luxury', 'SUV'], default: 'Economy' },
    pricePerDay: { type: Number, required: true },
    image: { type: String, required: true }, // URL to image
    available: { type: Boolean, default: true }
}, { timestamps: true });

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
export default Vehicle;
