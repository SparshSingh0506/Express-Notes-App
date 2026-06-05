import "dotenv/config"

import mongoose from "mongoose";

export default async function connectDB() {
  const dbConnectionString = process.env.DATABASE_URL;
  
  if (!dbConnectionString) {
    throw new Error("Can't connect to DB: Connection string is missing");
  }

  await mongoose.connect(dbConnectionString);
  console.log("Connected to DB");
}