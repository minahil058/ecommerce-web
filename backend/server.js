import express from 'express';
import dotenv from 'dotenv';

// Load environment variables immediately
dotenv.config();

import cors from 'cors';
import connectDB from './config/mongodb.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logFile = path.resolve('debug.log');
const log = (msg) => {
    const timestamp = new Date().toISOString();
    fs.appendFileSync(logFile, `[${timestamp}] ${msg}\n`);
    console.log(msg);
};
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';

// Connect to database
connectDB();
connectCloudinary();


const app = express();

// Middleware
app.use(cors()); // Allow all origins during development
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Endpoints
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)

app.get('/', (req, res) => {
    res.send('API Working');
});

// Basic test route
app.get('/api/health', (req, res) => {
    res.json({ message: 'Backend server is running!' });
});

app.get('/trace', (req, res) => {
    res.json({ origin: 'DESKTOP' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    log(`--- ERROR HANDLER HIT ---`);
    log(`Status: ${statusCode}, Message: ${err.message}`);
    log(`Stack: ${err.stack}`);
    res.status(statusCode).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack
    });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});
