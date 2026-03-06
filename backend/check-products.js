import mongoose from 'mongoose';
import dotenv from 'dotenv';
import productModel from './models/Product.js';

dotenv.config();

const checkProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const count = await productModel.countDocuments();
        console.log(`📊 Number of products in database: ${count}`);

        if (count > 0) {
            const products = await productModel.find({});
            console.log('📋 Existing Product Titles:', products.map(p => p.name).join(', '));
        }

        await mongoose.disconnect();
    } catch (error) {
        console.error('❌ Error checking products:', error.message);
        process.exit(1);
    }
};

checkProducts();
