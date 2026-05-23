import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import passport from "passport";
import session from "express-session";
import dotenv from "dotenv";
import http from "http"; // add this
import { Server } from "socket.io"; // add this
import mongoose from "mongoose"; // needed for graceful shutdown

dotenv.config();

// Import database connection
import connectDB from "./db/connectDB.js";



// Import socket.io config
import socketConfig from "./config/socket.js"; //  import socket handler

// Import routes
import authRoutes from "./routes/authRoutes.js";
import userRoutes from './routes/user.js';
import chatRoutes from './routes/chat.js';
import aiRoutes from './routes/ai.js';

// Import error handler
import errorHandler from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// =======================
// 1. CORS CONFIGURATION
// =======================
const allowedOrigins = [process.env.CLIENT_URL || 'http://localhost:5173'];
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

// =======================
// 2. BODY PARSERS
// =======================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// =======================
// 3. SESSION CONFIGURATION
// =======================
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'your-session-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    },
  })
);



// =======================
// 4. ROUTES
// =======================
app.use("/api/auth", authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/ai', aiRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development"
  });
});

// Root route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Assistant Backend Server",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      health: "/api/health"
    }
  });
});

// =======================
// 6. ERROR HANDLING
// =======================
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// =======================
// 7. CREATE HTTP SERVER & ATTACH SOCKET.IO
// =======================
const server = http.createServer(app); //  create HTTP server

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  },
});

// Pass io to socket config
socketConfig(io); //  initialize socket events

// =======================
// 8. START SERVER
// =======================
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    server.listen(PORT, () => { //  use server.listen, not app.listen
      console.log(`🚀 Server running at http://localhost:${PORT}`);
      console.log(`📡 Environment: ${process.env.NODE_ENV || "development"}`);
      console.log(`🔗 Client URL: ${process.env.CLIENT_URL || "http://localhost:5173"}`);
    });
  } catch (error) {
    console.error(" Failed to start server:", error);
    process.exit(1);
  }
};

// Graceful shutdown
const gracefulShutdown = () => {
  console.log("Received shutdown signal, closing server...");
  mongoose.connection.close(false, () => {
    console.log("MongoDB connection closed.");
    process.exit(0);
  });
};

process.on("SIGTERM", gracefulShutdown);
process.on("SIGINT", gracefulShutdown);

process.on("unhandledRejection", (err, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", err.message);
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
});

startServer();