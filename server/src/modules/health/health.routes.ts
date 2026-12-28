import express from "express";
import mongoose from "mongoose";
import { success } from "zod";

const router = express.Router();

router.get("/", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  res.status(dbConnected ? 200 : 500).json({
    success:dbConnected,
    message : dbConnected ? "Store API is healthy" : "Database connection unavailable",
    data:{
        server : "running",
        database : dbConnected ? "connected" : "disconnected",
    }
  });
});


export default router