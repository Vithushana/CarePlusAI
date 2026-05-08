import express from "express";
import CareNote from "../models/CareNote.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const careNote = await CareNote.create({
      ...req.body,
      createdBy: req.user._id
    });

    res.status(201).json(careNote);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/resident/:residentId", protect, async (req, res) => {
  try {
    const notes = await CareNote.find({ resident: req.params.residentId })
      .populate("createdBy", "name role")
      .sort({ createdAt: -1 });

    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
