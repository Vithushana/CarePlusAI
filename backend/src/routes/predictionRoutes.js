import express from "express";
import axios from "axios";
import Resident from "../models/Resident.js";
import Prediction from "../models/Prediction.js";
import Alert from "../models/Alert.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

const buildRecommendation = (riskLevel) => {
  if (riskLevel === "High") {
    return "Immediate caregiver review recommended. Check medication, mobility support, pain level, and vital signs.";
  }

  if (riskLevel === "Medium") {
    return "Monitor resident closely and update care plan if symptoms continue.";
  }

  return "Resident appears stable. Continue routine care plan.";
};

const buildRiskReasons = (resident, input, riskLevel) => {
  const reasons = [];

  if (input.age >= 80) {
    reasons.push("Age is above 80, which increases care dependency risk.");
  } else if (input.age >= 70) {
    reasons.push("Age is above 70, so regular monitoring is recommended.");
  }

  if (input.mobility_score <= 3) {
    reasons.push("Mobility score is low, increasing fall and movement-related risk.");
  } else if (input.mobility_score <= 6) {
    reasons.push("Mobility score is moderate, so walking support may be required.");
  }

  if (input.medication_missed_count >= 4) {
    reasons.push("Medication missed count is high, which may affect health stability.");
  } else if (input.medication_missed_count >= 2) {
    reasons.push("Some medication doses were missed, so adherence should be monitored.");
  }

  if (input.sleep_hours < 5) {
    reasons.push("Sleep duration is below 5 hours, which can affect recovery and alertness.");
  }

  if (input.fall_history === 1) {
    reasons.push("Previous fall history is available, increasing future fall risk.");
  }

  if (input.mood_score <= 3) {
    reasons.push("Mood score is low, showing possible emotional or mental wellbeing concerns.");
  }

  if (input.appetite_score <= 3) {
    reasons.push("Appetite score is low, which may indicate nutrition or health concerns.");
  }

  if (input.heart_rate > 100) {
    reasons.push("Heart rate is higher than normal, so vital signs should be reviewed.");
  }

  if (input.systolic_bp > 150) {
    reasons.push("Systolic blood pressure is high, requiring closer health monitoring.");
  }

  if (input.pain_level >= 7) {
    reasons.push("Pain level is high, which may reduce mobility and overall comfort.");
  } else if (input.pain_level >= 4) {
    reasons.push("Pain level is moderate, so follow-up care may be needed.");
  }

  if (reasons.length === 0 && riskLevel === "Low") {
    reasons.push("Current health indicators are stable and no major risk factor was detected.");
  }

  if (reasons.length === 0) {
    reasons.push("The model identified a combined pattern of moderate risk factors.");
  }

  return reasons;
};

router.post("/:residentId", protect, async (req, res) => {
  try {
    const resident = await Resident.findById(req.params.residentId);

    if (!resident) {
      return res.status(404).json({ message: "Resident not found." });
    }

    const input = {
      age: resident.age,
      mobility_score: resident.mobilityScore,
      medication_missed_count: resident.medicationMissedCount,
      sleep_hours: resident.sleepHours,
      fall_history: resident.fallHistory,
      mood_score: resident.moodScore,
      appetite_score: resident.appetiteScore,
      heart_rate: resident.heartRate,
      systolic_bp: resident.systolicBp,
      pain_level: resident.painLevel
    };

    const mlUrl = `${process.env.ML_SERVICE_URL}/predict-risk`;
    const mlResponse = await axios.post(mlUrl, input);

    const riskLevel = mlResponse.data.risk_level;
    const confidence = mlResponse.data.confidence;
    const recommendation = buildRecommendation(riskLevel);
    const reasons = buildRiskReasons(resident, input, riskLevel);

    const prediction = await Prediction.create({
      resident: resident._id,
      riskLevel,
      confidence,
      recommendation,
      reasons,
      inputSnapshot: input
    });

    if (riskLevel === "High") {
      await Alert.create({
        resident: resident._id,
        title: "High Risk Resident Detected",
        message: `${resident.fullName} has been predicted as high risk. Immediate review recommended.`,
        severity: "High"
      });
    }

    res.status(201).json(prediction);
  } catch (error) {
    res.status(500).json({
      message: "Prediction failed.",
      error: error.message
    });
  }
});

router.get("/resident/:residentId", protect, async (req, res) => {
  try {
    const predictions = await Prediction.find({ resident: req.params.residentId })
      .sort({ createdAt: -1 });

    res.json(predictions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/alerts/all", protect, async (req, res) => {
  try {
    const alerts = await Alert.find()
      .populate("resident", "fullName roomNumber")
      .sort({ createdAt: -1 });

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/alerts/:alertId/resolve", protect, async (req, res) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.alertId,
      { status: "Resolved" },
      { new: true }
    );

    res.json(alert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
