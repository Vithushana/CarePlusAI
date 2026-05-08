import mongoose from "mongoose";

const residentSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    age: {
      type: Number,
      required: true,
      min: 50
    },
    roomNumber: {
      type: String,
      required: true
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      default: "Other"
    },
    chronicCondition: {
      type: String,
      default: "None"
    },
    mobilityScore: {
      type: Number,
      min: 1,
      max: 10,
      default: 5
    },
    medicationMissedCount: {
      type: Number,
      default: 0
    },
    sleepHours: {
      type: Number,
      default: 7
    },
    fallHistory: {
      type: Number,
      enum: [0, 1],
      default: 0
    },
    moodScore: {
      type: Number,
      min: 1,
      max: 10,
      default: 5
    },
    appetiteScore: {
      type: Number,
      min: 1,
      max: 10,
      default: 5
    },
    heartRate: {
      type: Number,
      default: 80
    },
    systolicBp: {
      type: Number,
      default: 120
    },
    painLevel: {
      type: Number,
      min: 0,
      max: 10,
      default: 0
    },
    emergencyContact: {
      name: String,
      phone: String,
      relationship: String
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

const Resident = mongoose.model("Resident", residentSchema);

export default Resident;
