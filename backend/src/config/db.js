import mongoose from "mongoose";

export const connectionDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected Successfully");
    } catch (error) {
        console.error("Error in connecting MongoDb",error);
        process.exit(1) 
    }
}