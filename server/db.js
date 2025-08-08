import mongoose from "mongoose";

export const connectDB = async(req,res) => {
    try {
        const instance = await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongo DB Connected Successfully");
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}