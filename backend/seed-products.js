import mongoose from 'mongoose';
import dotenv from 'dotenv';
import productModel from './models/Product.js';

dotenv.config();

const sampleProducts = [
    {
        name: "Women Round Neck Cotton Top",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 100,
        image: ["https://p1.jm.com/p/011/723/723/11723723_1.jpg"],
        category: "Women",
        subCategory: "Topwear",
        sizes: ["S", "M", "L"],
        bestseller: true,
        date: Date.now()
    },
    {
        name: "Men Slim Fit T-Shirt",
        description: "Classic slim-fit t-shirt made from premium cotton for all-day comfort.",
        price: 120,
        image: ["https://p1.jm.com/p/011/723/723/11723723_1.jpg"],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Kids Unisex Cotton Hoodie",
        description: "Soft and warm cotton hoodie for kids, perfect for everyday wear.",
        price: 150,
        image: ["https://p1.jm.com/p/011/723/723/11723723_1.jpg"],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M"],
        bestseller: true,
        date: Date.now()
    }
];

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        await productModel.insertMany(sampleProducts);
        console.log('🚀 Sample products seeded successfully!');

        await mongoose.disconnect();
    } catch (error) {
        console.error('❌ Error seeding products:', error.message);
        process.exit(1);
    }
};

seedProducts();
