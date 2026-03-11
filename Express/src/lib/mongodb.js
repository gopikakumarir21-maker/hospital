import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/hospital_db";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      console.log('✅ MongoDB connected successfully via mongoose');
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (e) {
    cached.promise = null;
    throw e;
  }
}

// Helper function to get the native MongoDB driver from Mongoose
export async function getNativeDb() {
  const mongooseInstance = await connectToDatabase();
  return mongooseInstance.connection.db;
}