import mongoose from "mongoose";

const carePlanSchema = new mongoose.Schema(
  {
    resident: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resident",
      required: true
    },
    goals: [String],
    dailyTasks: [String],
    medicationPlan: [String],
    nutritionPlan: [String],
    mobilityPlan: [String],
    reviewFrequency: {
      type: String,
      default: "Weekly"
    }
  },
  { timestamps: true }
);

const CarePlan = mongoose.model("CarePlan", carePlanSchema);

export default CarePlan;
