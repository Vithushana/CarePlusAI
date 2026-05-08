import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

import authRoutes from "./src/routes/authRoutes.js";
import residentRoutes from "./src/routes/residentRoutes.js";
import careNoteRoutes from "./src/routes/careNoteRoutes.js";
import predictionRoutes from "./src/routes/predictionRoutes.js";
import dashboardRoutes from "./src/routes/dashboardRoutes.js";
import carePlanRoutes from "./src/routes/carePlanRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "CarePulse AI Backend is running",
    status: "OK"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/residents", residentRoutes);
app.use("/api/care-notes", careNoteRoutes);
app.use("/api/predictions", predictionRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/care-plans", carePlanRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
