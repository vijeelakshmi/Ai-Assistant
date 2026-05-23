import mongoose from "mongoose";

const connectDB= async () => {
  try {
    const conn = await mongoose.connect(process.env.DATABASE_URL);
    console.log("Database connected successfully:", conn.connection.host);
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

export default connectDB;
