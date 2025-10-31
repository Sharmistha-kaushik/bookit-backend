import mongoose from "mongoose";

const SlotSchema = new mongoose.Schema({
  date: { type: String, required: true },   // ISO date string like "2025-11-01"
  time: { type: String, required: true },   // e.g. "09:00"
  available: { type: Boolean, default: true }
}, { _id: false });

const ExperienceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  image: String,
  price: { type: Number, required: true },
  slots: [SlotSchema]
});

export default mongoose.model("Experience", ExperienceSchema);