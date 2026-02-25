import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const debug = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const admin = await User.findOne({ email: 'admin@drivenow.com' });
        console.log('Admin found:', !!admin);
        if (admin) {
            console.log('Admin password hash:', admin.password);
            const isMatch = await admin.matchPassword('Password123');
            console.log('Match Password123:', isMatch);
        }
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
};

debug();
