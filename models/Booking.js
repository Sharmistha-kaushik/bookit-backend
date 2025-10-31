import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  experienceId: { type: mongoose.Schema.Types.ObjectId, ref: "Experience", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  slot: {
    date: { type: String, required: true },
    time: { type: String, required: true }
  },
  promoCode: String,
  finalPrice: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Booking", BookingSchema);