import dns from "node:dns";
import net from "node:net";
import mongoose from "mongoose";

function ensureNetworkCompatibility() {
  try {
    dns.setDefaultResultOrder("ipv4first");
  } catch {
    // ignore in restricted environments
  }
  try {
    if (typeof net.setDefaultAutoSelectFamilyAttemptTimeout === "function") {
      net.setDefaultAutoSelectFamilyAttemptTimeout(500);
    }
  } catch {
    // ignore
  }
}

const cached =
  global._mongooseCache ||
  (global._mongooseCache = {
    conn: null,
    promise: null,
    lastFailedAt: 0,
    lastError: "",
  });

const FAILURE_COOLDOWN_MS = 3000;

export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not configured.");
  }

  ensureNetworkCompatibility();

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (mongoose.connection.readyState !== 1 && mongoose.connection.readyState !== 2) {
    cached.conn = null;
    cached.promise = null;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        maxPoolSize: 10,
        minPoolSize: 1,
        autoSelectFamily: true,
        autoSelectFamilyAttemptTimeout: 500,
        serverSelectionTimeoutMS: 8000,
        connectTimeoutMS: 8000,
        socketTimeoutMS: 20000,
      })
      .then((mongooseInstance) => {
        cached.lastFailedAt = 0;
        cached.lastError = "";
        return mongooseInstance;
      })
      .catch((err) => {
        cached.promise = null;
        cached.conn = null;
        cached.lastFailedAt = Date.now();
        cached.lastError = err?.message || "MongoDB connection failed.";
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export const connectDB = connectToDatabase;

export async function tryConnectDatabase(force = false) {
  ensureNetworkCompatibility();

  if (cached.conn && mongoose.connection.readyState === 1) {
    return { connected: true, conn: cached.conn, error: "" };
  }
  if (
    !force &&
    cached.lastFailedAt &&
    Date.now() - cached.lastFailedAt < FAILURE_COOLDOWN_MS
  ) {
    return { connected: false, conn: null, error: cached.lastError };
  }
  if (force) {
    cached.lastFailedAt = 0;
    if (mongoose.connection.readyState !== 1 && mongoose.connection.readyState !== 2) {
      cached.conn = null;
      cached.promise = null;
    }
  }
  try {
    const conn = await connectToDatabase();
    return { connected: true, conn, error: "" };
  } catch (err) {
    return {
      connected: false,
      conn: null,
      error: err?.message || "MongoDB connection failed.",
    };
  }
}

// Pre-warm Atlas connection pool at runtime so initial requests resolve fast
if (
  typeof window === "undefined" &&
  process.env.NEXT_PHASE !== "phase-production-build" &&
  process.env.MONGODB_URI &&
  !cached.conn &&
  !cached.promise
) {
  connectToDatabase().catch(() => {
    cached.lastFailedAt = 0;
  });
}
