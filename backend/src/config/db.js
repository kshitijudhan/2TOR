import mongoose from "mongoose";

export async function connectToDatabase() {
  const { MONGODB_URI, MONGO_DBNAME } = process.env;

  if (!MONGODB_URI) {
    throw new Error(
      "MONGODB_URI is missing. Add your MongoDB connection string to backend/.env.",
    );
  }

  await mongoose.connect(MONGODB_URI, { dbName: MONGO_DBNAME });
  console.log("Connected to MongoDB");
}
