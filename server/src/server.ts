import dotenv from "dotenv";
import connectDB from "./config/database";
dotenv.config();

import app from "./app";

const PORT = process.env.PORT || 8000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log("server started successfully");
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};


startServer();