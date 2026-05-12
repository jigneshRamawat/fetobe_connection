import mongoose from "mongoose";

export const connectDb = async () => {
    try{
        await mongoose.connect(process.env.MONGODB);
        console.log("connect DB")
    }
    catch(err){
        console.log("Error connecting to the database", err);
    }
}
