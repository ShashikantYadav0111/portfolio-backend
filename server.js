import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./db/connectDb.js";
import cardRouter from "./routes/card.route.js";
const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;

dotenv.config();

const app = new express();
app.use(express.json());
app.use(cors());
await connectDb(MONGO_URI);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    timestamp: new Date().toISOString(),
    service: process.env.npm_package_name || "NodeJS API",
    version: process.env.npm_package_version || "1.0.0",
    environment: process.env.NODE_ENV || "development",
  });
});

app.use("/api/v1/card", cardRouter);

app.listen(PORT, () => {
  console.log(`Server Listening on PORT:${PORT}`);
});
