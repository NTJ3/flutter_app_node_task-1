// server.js
import dotenv from "dotenv";
import express from "express";
import { onGetProductInfo } from "./routes.js";

// Load environment variables
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// CORS middleware for cross-origin requests
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// Health check endpoint
app.get("/", async (req, res) => {
  res.json({
    status: "running",
    service: "Flutter API Task 1 Server",
    endpoints: {
      "/": "GET - Health check",
      "/product/info": "GET - Get product information",
    },
  });
});


app.get("/product/info/:id", onGetProductInfo)






app.listen(port, () => {
  console.log(`\n🚀 Server running on port ${port}`);
});
