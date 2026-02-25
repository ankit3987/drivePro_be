import mongoose from 'mongoose';

const driverSchema = new mongoose.Schema({
    name: { type: String, required: true },
    contact: { type: String, required: true },
    licenseNumber: { type: String, required: true, unique: true },
    experienceYears: { type: Number, required: true },
    pricePerDay: { type: Number, required: true },
    image: { type: String, required: true }, // driver photo
    available: { type: Boolean, default: true }
}, { timestamps: true });

const Driver = mongoose.model('Driver', driverSchema);
export default Driver;
