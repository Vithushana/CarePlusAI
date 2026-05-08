import mongoose from "mongoose";

const careNoteSchema = new mongoose.Schema(
  {
    resident: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resident",
      required: true
    },
    note: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: ["General", "Medication", "Mood", "Food", "Mobility", "Incident"],
      default: "General"
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

const CareNote = mongoose.model("CareNote", careNoteSchema);

export default CareNote;
