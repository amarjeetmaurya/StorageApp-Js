// import { MongoClient } from "mongodb";

// export const client = new MongoClient("mongodb://ogdev:admin@localhost:27017/testDB?authSource=admin");

// export async function connectDB() {
//   await client.connect();
//   const db = client.db();
//   console.log("Database connected");
//   return db;
// }

// process.on("SIGINT", async () => {
//   await mongoose.disconnect();
//   console.log("Database Disconnected!");
//   process.exit(0);
// });

import mongoose from "mongoose";

export async function connectDB() {
  try {
    await mongoose.connect("mongodb://ogdev:admin@localhost:27017/testDB?authSource=admin&replicaSet=rs0");
    console.log("✅ Database connected");
  } catch (err) {
    console.error("❌ Database connection error:", err);
    process.exit(1);
  }
}

process.on("SIGINT", async () => {
  await mongoose.disconnect();
  console.log("Database Disconnected!");
  process.exit(0);
});
