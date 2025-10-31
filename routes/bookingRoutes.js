import express from "express";
import Booking from "../models/Booking.js";
import Experience from "../models/Experience.js";
import mongoose from "mongoose";

const router = express.Router();

// POST promo validate (simple lookup)
router.post("/promo/validate", (req, res) => {
  const { promoCode } = req.body;
  const codes = {
    SAVE10: { type: "percent", value: 10 },
    FLAT100: { type: "flat", value: 100 }
  };
  const found = codes[promoCode];
  if (found) res.json({ valid: true, discount: found });
  else res.json({ valid: false });
});

// POST create booking
router.post("/", async (req, res) => {
  try {
    const { experienceId, name, email, slot, promoCode } = req.body;

    // basic validation
    if (!experienceId || !name || !email || !slot || !slot.date || !slot.time) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // ensure experience id is valid object id
    if (!mongoose.Types.ObjectId.isValid(experienceId)) {
      return res.status(400).json({ error: "Invalid experienceId" });
    }

    // Prevent double booking: check existing booking for same experience + slot
    const existing = await Booking.findOne({
      experienceId,
      "slot.date": slot.date,
      "slot.time": slot.time
    });
    if (existing) {
      return res.status(409).json({ error: "Slot already booked" });
    }

    // fetch experience to get price and verify slot exists and is available
    const exp = await Experience.findById(experienceId);
    if (!exp) return res.status(404).json({ error: "Experience not found" });

    const foundSlot = exp.slots.find(s => s.date === slot.date && s.time === slot.time);
    if (!foundSlot) {
      return res.status(400).json({ error: "Slot not found" });
    }
    if (!foundSlot.available) {
      return res.status(409).json({ error: "Slot already booked / not available" });
    }

    // calculate final price and apply promo
    let finalPrice = exp.price;
    if (promoCode === "SAVE10") finalPrice = Math.round(finalPrice * 0.9);
    if (promoCode === "FLAT100") finalPrice = Math.max(0, finalPrice - 100);

    // create booking
    const booking = new Booking({
      experienceId,
      name,
      email,
      slot,
      promoCode,
      finalPrice
    });
    await booking.save();

    // mark the slot unavailable atomically
    await Experience.updateOne(
      { _id: experienceId, "slots.date": slot.date, "slots.time": slot.time, "slots.available": true },
      { $set: { "slots.$.available": false } }
    );

    res.status(201).json({ message: "Booking successful", bookingId: booking._id, booking });
  } catch (err) {
    console.error("Booking error:", err);
    res.status(500).json({ error: "Booking failed" });
  }
});

export default router;