import mongoose, { Schema, Document } from "mongoose";

export interface IResume extends Document {
  userId: string;
  resumeUrl: string;
  extractedText: string;
  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

const ResumeSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    resumeUrl: String,

    extractedText: String,

    atsScore: Number,

    strengths: [String],

    weaknesses: [String],

    suggestions: [String],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IResume>(
  "Resume",
  ResumeSchema
);