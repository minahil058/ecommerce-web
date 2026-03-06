import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    image: { type: Array, required: true }
});

const Product = mongoose.models.product || mongoose.model('product', productSchema);

async function check() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const products = await Product.find({});
        console.log('--- DATABASE PRODUCTS ---');
        products.slice(0, 10).forEach(p => {
            console.log(JSON.stringify({ name: p.name, image: p.image }));
        });
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

check();
