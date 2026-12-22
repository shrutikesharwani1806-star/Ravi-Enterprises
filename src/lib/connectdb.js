import dns from "node:dns";
import net from "node:net";
import mongoose from "mongoose";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    throw new Error(
      "MONGODB_URI environment variable is not configured in Vercel / .env.local"
    );
  }

  try {
    dns.setDefaultResultOrder("verbatim");
    if (typeof net.setDefaultAutoSelectFamilyAttemptTimeout === "function") {
      net.setDefaultAutoSelectFamilyAttemptTimeout(5000);
    }
  } catch {
    // ignore
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        bufferCommands: false,
        maxPoolSize: 10,
        minPoolSize: 1,
        autoSelectFamily: true,
        autoSelectFamilyAttemptTimeout: 5000,
        serverSelectionTimeoutMS: 20000,
        connectTimeoutMS: 15000,
        socketTimeoutMS: 20000,
      })
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export { connectDB };
export default connectDB;
