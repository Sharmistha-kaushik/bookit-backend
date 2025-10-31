import express from "express";
import Experience from "../models/Experience.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    // Remove old experiences (optional)
    await Experience.deleteMany({});

    const now = new Date();
    const addDaysISO = (d) => {
      const dt = new Date(now);
      dt.setDate(now.getDate() + d);
      return dt.toISOString().slice(0, 10);
    };

    const samples = [
      {
        title: "Sunset River Cruise",
        description: "Relaxing cruise with snacks and live music.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1",
        price: 999,
        slots: [
          { date: addDaysISO(2), time: "17:00", available: true },
          { date: addDaysISO(3), time: "18:00", available: true },
          { date: addDaysISO(4), time: "16:00", available: true }
        ]
      },
      {
        title: "Hilltop Trek & Picnic",
        description: "Easy-moderate trek with a picnic at the summit.",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1",
        price: 1499,
        slots: [
          { date: addDaysISO(5), time: "07:00", available: true },
          { date: addDaysISO(6), time: "07:00", available: true }
        ]
      },
      {
        title: "City Food Walk",
        description: "Taste local street foods with a guide.",
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1",
        price: 799,
        slots: [
          { date: addDaysISO(2), time: "11:00", available: true },
          { date: addDaysISO(3), time: "11:00", available: true }
        ]
      }
    ];

    const created = await Experience.insertMany(samples);
    res.json({ ok: true, createdCount: created.length, created });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Seed failed" });
  }
});

export default router;