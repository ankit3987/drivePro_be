import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Vehicle from './models/Vehicle.js';
import User from './models/User.js';
import Driver from './models/Driver.js';

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Vehicle.deleteMany();
        await Driver.deleteMany();

        const vehicles = [
            { make: 'Mercedes', model: 'S-Class', year: 2024, category: 'Luxury', pricePerDay: 250, image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&auto=format&fit=crop&q=60' },
            { make: 'BMW', model: '7 Series', year: 2024, category: 'Luxury', pricePerDay: 230, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=60' },
            { make: 'Range Rover', model: 'Autobiography', year: 2024, category: 'SUV', pricePerDay: 200, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0b1e?w=800&auto=format&fit=crop&q=60' },
        ];

        await Vehicle.insertMany(vehicles);

        const drivers = [
            { name: 'John Smith', contact: '555-0101', licenseNumber: 'D123456', experienceYears: 10, pricePerDay: 100, image: 'https://images.unsplash.com/photo-1542385151-efd9edfb41e4?w=800&auto=format&fit=crop&q=60' }
        ];

        await Driver.insertMany(drivers);

        const adminExists = await User.findOne({ email: 'admin@drivenow.com' });
        if (!adminExists) {
            await User.create({
                name: 'Admin User',
                email: 'admin@drivenow.com',
                password: 'Password123',
                role: 'admin'
            });
        }

        console.log('Data Seeded Successfully');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedData();
