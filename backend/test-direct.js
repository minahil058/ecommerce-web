import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const testDirectConnection = async () => {
    // Constructing direct string from known nodes
    const directURI = "mongodb://zaheerminahil95_db_user:minahil123@ac-smgtdqz-shard-00-00.0xw9np1.mongodb.net:27017,ac-smgtdqz-shard-00-01.0xw9np1.mongodb.net:27017,ac-smgtdqz-shard-00-02.0xw9np1.mongodb.net:27017/forever-db?ssl=true&replicaSet=atlas-smgtdqz-shard-0&authSource=admin&retryWrites=true&w=majority";

    console.log("Testing Direct Connection String...");
    try {
        await mongoose.connect(directURI, {
            serverSelectionTimeoutMS: 10000,
            family: 4
        });
        console.log("✅ Success! Direct connection worked.");
        process.exit(0);
    } catch (error) {
        console.error("❌ Failed! Direct connection also failed.");
        console.error(error.message);
        process.exit(1);
    }
};

testDirectConnection();
