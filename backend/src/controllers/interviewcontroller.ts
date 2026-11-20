import { Request, Response } from "express";
import generateInterviewQuestions from "../services/interviewservice";

export const generateQuestions = async (
  req: Request,
  res: Response
) => {
  try {
    const { role } = req.body;

    const questions =
      await generateInterviewQuestions(role);

    res.status(200).json(questions);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to generate questions",
    });
  }
};