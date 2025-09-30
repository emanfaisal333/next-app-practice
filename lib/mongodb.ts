// lib/mongodb.ts
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string; // add this in .env.local
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

// In development mode, use a global variable to avoid creating
// a new connection every time Next.js hot-reloads.
if (process.env.NODE_ENV === "development") {
  if (!(global as any)._mongoClientPromise) {
    client = new MongoClient(uri, options);
    (global as any)._mongoClientPromise = client.connect();
  }
  clientPromise = (global as any)._mongoClientPromise;
} else {
  // In production, always create a new client
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

clientPromise.then(() => {
  console.log("✅ Connected to MongoDB successfully!");
}).catch(err => {
  console.error("❌ MongoDB connection failed:", err);
});

export default clientPromise;
