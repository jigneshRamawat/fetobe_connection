import mongoose from "mongoose";
export const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB);
    console.log(" DB Connected Successfully");
  } catch (err) {
    console.log(err);
  }
};