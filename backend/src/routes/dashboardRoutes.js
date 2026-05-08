import express from "express";
import Resident from "../models/Resident.js";
import Prediction from "../models/Prediction.js";
import Alert from "../models/Alert.js";
import CareNote from "../models/CareNote.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/summary", protect, async (req, res) => {
  try {
    const totalResidents = await Resident.countDocuments();
    const totalCareNotes = await CareNote.countDocuments();
    const openAlerts = await Alert.countDocuments({ status: "Open" });

    const latestPredictions = await Prediction.aggregate([
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: "$resident",
          riskLevel: { $first: "$riskLevel" },
          confidence: { $first: "$confidence" },
          createdAt: { $first: "$createdAt" }
        }
      },
      {
        $group: {
          _id: "$riskLevel",
          count: { $sum: 1 }
        }
      }
    ]);

    const riskCounts = {
      Low: 0,
      Medium: 0,
      High: 0
    };

    latestPredictions.forEach((item) => {
      riskCounts[item._id] = item.count;
    });

    res.json({
      totalResidents,
      totalCareNotes,
      openAlerts,
      riskCounts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
