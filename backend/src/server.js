import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import careerRoutes from "./routes/careerRoutes.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "career-gps-backend" });
});

app.use("/api", careerRoutes);

connectDB(process.env.MONGODB_URI).finally(() => {
  app.listen(PORT, () => {
    console.log(`Career GPS backend running on port ${PORT}`);
  });
});
