import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

export const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGODB_URI_FALLBACK;

  if (!mongoUri) {
    console.warn('⚠️ [MongoDB] No MONGODB_URI set in .env file.');
    return;
  }

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`✅ [MongoDB] Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ [MongoDB Error]: ${error.message}`);
    // If Atlas fails, try fallback
    if (process.env.MONGODB_URI_FALLBACK && mongoUri !== process.env.MONGODB_URI_FALLBACK) {
      try {
        console.log('🔄 Trying fallback MongoDB connection...');
        const conn = await mongoose.connect(process.env.MONGODB_URI_FALLBACK);
        console.log(`✅ [MongoDB Fallback] Connected: ${conn.connection.host}`);
      } catch (err) {
        console.error(`❌ [MongoDB Fallback Error]: ${err.message}`);
      }
    }
  }
};
