import mongoose from "mongoose";

// serverless mein har request par naya connect na ho, is liye connection reuse hota hai
const connectDb = async () => {
    if (mongoose.connection.readyState === 1) return;

    try {
        await mongoose.connect(process.env.MONGO_DB_URI, {
            serverSelectionTimeoutMS: 5000 // 5 sec mein error de, Vercel ke 10 sec timeout se pehle
        });
        console.log("Mongo DB connected");
    } catch (error) {
        console.log(error.message);
        throw error;
    }
};

export default connectDb;
