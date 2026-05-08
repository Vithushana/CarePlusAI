import express from "express";
import Resident from "../models/Resident.js";
import Prediction from "../models/Prediction.js";
import CarePlan from "../models/CarePlan.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

const generateCarePlan = (resident, latestPrediction) => {
  const riskLevel = latestPrediction?.riskLevel || "Medium";

  const goals = [
    "Maintain resident safety and comfort.",
    "Reduce preventable health and mobility risks.",
    "Support daily care activities with consistent monitoring."
  ];

  const dailyTasks = [
    "Record morning and evening wellbeing notes.",
    "Check appetite, mood, sleep quality, and pain level.",
    "Ensure personal hygiene and room safety."
  ];

  const medicationPlan = [
    "Confirm each scheduled medication after administration.",
    "Record missed or delayed medication immediately.",
    "Inform nurse or caregiver lead if repeated medication misses occur."
  ];

  const nutritionPlan = [
    "Monitor meal intake during breakfast, lunch, and dinner.",
    "Encourage hydration throughout the day.",
    "Report low appetite or skipped meals to the nurse."
  ];

  const mobilityPlan = [
    "Encourage safe movement within comfort level.",
    "Keep walking areas clear from obstacles.",
    "Use caregiver assistance when required."
  ];

  if (resident.chronicCondition?.toLowerCase().includes("diabetes")) {
    dailyTasks.push("Monitor signs related to diabetes and record unusual symptoms.");
    nutritionPlan.push("Provide diabetes-friendly meals and reduce high-sugar food items.");
  }

  if (resident.mobilityScore <= 3 || resident.fallHistory === 1) {
    goals.push("Minimize fall risk through assisted movement.");
    dailyTasks.push("Check room and bathroom area for fall hazards.");
    mobilityPlan.push("Provide assisted walking support.");
    mobilityPlan.push("Avoid unsupervised movement during high-risk times.");
  }

  if (resident.medicationMissedCount >= 2) {
    medicationPlan.push("Set additional medication reminders for caregiver follow-up.");
    medicationPlan.push("Review medication adherence daily.");
  }

  if (resident.sleepHours < 5) {
    goals.push("Improve sleep routine and rest quality.");
    dailyTasks.push("Record sleep quality and night-time discomfort.");
  }

  if (resident.moodScore <= 3) {
    goals.push("Support emotional wellbeing.");
    dailyTasks.push("Spend additional time checking resident mood and comfort.");
  }

  if (resident.appetiteScore <= 3) {
    nutritionPlan.push("Offer small frequent meals and monitor nutrition intake.");
    nutritionPlan.push("Escalate persistent low appetite to the nurse.");
  }

  if (resident.painLevel >= 7) {
    goals.push("Reduce pain impact on daily living.");
    dailyTasks.push("Escalate high pain level to nurse or medical reviewer.");
    mobilityPlan.push("Avoid unnecessary movement until pain is reviewed.");
  }

  let reviewFrequency = "Weekly";

  if (riskLevel === "High") {
    reviewFrequency = "Daily";
    goals.push("Provide urgent review for high-risk condition.");
    dailyTasks.push("Perform additional caregiver check-ins during the day.");
  } else if (riskLevel === "Medium") {
    reviewFrequency = "Every 3 days";
  }

  return {
    goals,
    dailyTasks,
    medicationPlan,
    nutritionPlan,
    mobilityPlan,
    reviewFrequency
  };
};

router.post("/generate/:residentId", protect, async (req, res) => {
  try {
    const resident = await Resident.findById(req.params.residentId);

    if (!resident) {
      return res.status(404).json({ message: "Resident not found." });
    }

    const latestPrediction = await Prediction.findOne({ resident: resident._id })
      .sort({ createdAt: -1 });

    const planData = generateCarePlan(resident, latestPrediction);

    const carePlan = await CarePlan.findOneAndUpdate(
      { resident: resident._id },
      {
        resident: resident._id,
        ...planData
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    res.status(201).json(carePlan);
  } catch (error) {
    res.status(500).json({
      message: "Care plan generation failed.",
      error: error.message
    });
  }
});

router.get("/resident/:residentId", protect, async (req, res) => {
  try {
    const carePlan = await CarePlan.findOne({ resident: req.params.residentId })
      .sort({ createdAt: -1 });

    res.json(carePlan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
