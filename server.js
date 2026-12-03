import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import cloudinary from './config/cloudinary.js';
import apiRoutes from './routes/api.js';
import authRoutes from './routes/auth.js';
import uploadRoutes from './routes/upload.js';
import adminRoutes from './routes/admin.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middlewares
app.use(cors({
  origin: '*', // Allow requests from any frontend URL
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static public assets
const assetsPath = path.resolve(__dirname, '../indian/public/assets');
if (fs.existsSync(assetsPath)) {
  app.use('/assets', express.static(assetsPath));
}

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    message: 'SkyWeb Backend server is running',
    timestamp: new Date().toISOString(),
  });
});

// Mount All Backend Data & Operations Routes
app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/admin', adminRoutes);

// Start Server with automatic fallback if port is in use
const startServer = (port) => {
  const server = app.listen(port, () => {
    console.log(`🚀 SkyWeb Backend running on http://localhost:${port}`);
    console.log(`📡 API Endpoints available at http://localhost:${port}/api/`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`⚠️ Port ${port} is already in use by another service. Retrying on port ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });
};

startServer(Number(PORT));
