import mongoose from "mongoose";

const interviewQuestionSchema =
  new mongoose.Schema(
    {
      question: String,
      difficulty: String,
      category: String,
    },
    {
      timestamps: true,
    }
  );

export default mongoose.model(
  "InterviewQuestion",
  interviewQuestionSchema
);