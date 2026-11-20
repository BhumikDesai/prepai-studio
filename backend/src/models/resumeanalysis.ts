import mongoose from "mongoose";

const resumeAnalysisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    resumeUrl: String,
    extractedText: String,
    atsScore: Number,
    aiAnalysis: Object,
  },
  { timestamps: true }
);

export default mongoose.model(
  "ResumeAnalysis",
  resumeAnalysisSchema
);