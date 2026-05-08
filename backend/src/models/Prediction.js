import mongoose from "mongoose";

const predictionSchema = new mongoose.Schema(
  {
    resident: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resident",
      required: true
    },
    riskLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true
    },
    confidence: {
      type: Number,
      default: 0
    },
    recommendation: {
      type: String
    },
    reasons: {
      type: [String],
      default: []
    },
    inputSnapshot: {
      type: Object
    }
  },
  { timestamps: true }
);

const Prediction = mongoose.model("Prediction", predictionSchema);

export default Prediction;
