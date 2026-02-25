import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const go = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        await User.deleteOne({ email: 'admin@drivenow.com' });
        await User.create({
            name: 'Admin User',
            email: 'admin@drivenow.com',
            password: 'Password123',
            role: 'admin'
        });
        console.log('Admin created.');
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}
go();
