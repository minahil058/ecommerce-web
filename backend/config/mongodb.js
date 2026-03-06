import mongoose from "mongoose";

const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            console.error("❌ Error: MONGODB_URI is not defined in .env file.");
            process.exit(1);
        }

        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 30000, // Wait 30s before failing
            family: 4, // Force IPv4 to avoid DNS resolution issues
        });

        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error("❌ MongoDB Connection failed!");

        if (error.code === 'ECONNREFUSED' || error.message.includes('ECONNREFUSED')) {
            console.error("👉 Reason: Could not reach the MongoDB server. If using Atlas, check your Internet connection and IP Whitelist.");
        } else if (error.message.includes('Authentication failed')) {
            console.error("👉 Reason: Invalid Username or Password. Check your MONGODB_URI in .env.");
        } else if (error.message.includes('queryTxt ETIMEOUT') || error.message.includes('queryTxt ENOTFOUND')) {
            console.error("👉 Reason: DNS SRV resolution failed. This is common with some ISPs or DNS settings.");
            console.error("💡 TIP: Try using the 'Standard Connection String' from Atlas (starting with mongodb:// instead of mongodb+srv://) or change your DNS to 8.8.8.8.");
        } else {
            console.error(`👉 Reason: ${error.message}`);
        }

        process.exit(1);
    }
};

export default connectDB;