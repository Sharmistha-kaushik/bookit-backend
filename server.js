import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import experienceRoutes from "./routes/experienceRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import seedRoutes from "./routes/seedRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// connect to MongoDB
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error("MONGO_URI not set in .env");
  process.exit(1);
}

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

app.use("/api/seed", seedRoutes);        // call this once after server up to create sample data
app.use("/api/experiences", experienceRoutes);
app.use("/api/bookings", bookingRoutes);

app.get("/", (req, res) => res.send("BookIt Backend Running 🚀"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on port (5000)'));