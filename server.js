import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());

// Render provides process.env.PORT, otherwise default to 5000
const GATEWAY_PORT = process.env.PORT || 5000;

// Central configuration for all backends
// Each backend will be spawned on a dedicated hidden port
const services = {
  workout: {
    port: 5001,
    cmd: 'node',
    args: ['features/Workout/Backend/server.js'],
    routes: ['/api/workouts', '/api/bmi', '/api/leaderboard'],
    env: { MONGO_URI: process.env.WORKOUT_MONGO_URI }
  },
  calorie: {
    port: 5002,
    cmd: 'node',
    args: ['features/Calorie-Tracking/calorie/server.js'],
    routes: ['/api/calorie', '/api/diary'],
    env: { MONGO_URI: process.env.CALORIE_MONGO_URI }
  },
  progress: {
    port: 5003,
    cmd: 'node',
    args: ['features/Progress Tracking/backend/server.js'],
    routes: ['/api/gallery'],
    env: {
      MONGO_URI: process.env.PROGRESS_MONGO_URI,
      CLOUDINARY_CLOUD_NAME: process.env.PROGRESS_CLOUDINARY_CLOUD_NAME,
      CLOUDINARY_API_KEY: process.env.PROGRESS_CLOUDINARY_API_KEY,
      CLOUDINARY_API_SECRET: process.env.PROGRESS_CLOUDINARY_API_SECRET
    }
  },
  recovery: {
    port: 5004,
    cmd: 'node',
    args: ['features/Recovery and Sleep/backend/server.js'],
    routes: ['/api/wellness'],
    env: { MONGO_URI: process.env.RECOVERY_MONGO_URI }
  },
  login: {
    port: 5005,
    cmd: 'node',
    args: ['features/Login/Backend/server.js'],
    routes: ['/api/v1/user'],
    env: { 
      MONGO_URI: process.env.LOGIN_MONGO_URI,
      SECRET_KEY: process.env.LOGIN_SECRET_KEY,
      MAIL_USER: process.env.LOGIN_MAIL_USER,
      MAIL_PASS: process.env.LOGIN_MAIL_PASS 
    }
  },
  diet: {
    port: 5006,
    cmd: 'node',
    args: ['features/diet-chart/backend/server.js'],
    routes: ['/diet-plan', '/diet-plan-pdf'],
    env: { API_KEY: process.env.DIET_CHART_API_KEY }
  }
};

console.log('Starting FitStack API Gateway...');

// 1. Spawn all background services
Object.entries(services).forEach(([name, config]) => {
  console.log(`Starting [${name}] backend on internal port ${config.port}...`);
  const child = spawn(config.cmd, config.args, {
    cwd: __dirname,
    env: { ...process.env, PORT: config.port, ...(config.env || {}) }, // Inject unique port and feature-specific mapping
    stdio: 'inherit' // Log output to the main console
  });

  child.on('error', (err) => {
    console.error(`Failed to start [${name}] service:`, err);
  });
  
  child.on('close', (code) => {
    console.log(`[${name}] service exited with code ${code}`);
  });
});

// 2. Setup Route Proxies
// For each route, we proxy requests coming into the gateway down to the specific backend service
Object.entries(services).forEach(([name, config]) => {
  config.routes.forEach(route => {
    app.use(route, createProxyMiddleware({
      target: `http://localhost:${config.port}`,
      changeOrigin: true,
      ws: true, // proxy websockets if needed
      onProxyReq: (proxyReq, req, res) => {
         // optional request interceptor
      },
      onError: (err, req, res) => {
          console.warn(`[Proxy Error] ${name} (${route}):`, err.message);
          if (!res.headersSent) {
              res.status(502).json({ error: 'Service Unavailable or Booting Up...' });
          }
      }
    }));
  });
});

// Health check endpoint for the Gateway itself
app.get('/health', (req, res) => {
  res.json({ status: 'API Gateway is actively routing traffic', services: Object.keys(services) });
});

// Start Gateway
app.listen(GATEWAY_PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 FitStack API Gateway running on port ${GATEWAY_PORT}`);
  console.log(`All external traffic should be sent to this port.`);
  console.log(`======================================================\n`);
});
