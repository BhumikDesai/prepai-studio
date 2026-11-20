
import { Request, Response } from "express";
import generateAptitudeQuestions from "../services/aptitudegenerator";

export const generateAptitude = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      company,
      category,
      difficulty,
      count,
    } = req.body;

    // Validate required fields
    if (!company || !category || !difficulty || !count) {
      return res.status(400).json({
        success: false,
        message: "Company, category, difficulty and question count are required.",
      });
    }

    // Validate company
    const allowedCompanies = [
      "All Companies",
      "Google",
      "Microsoft",
      "Amazon",
      "TCS",
      "Infosys",
      "Wipro",
      "Cognizant",
      "Accenture",
    ];

    if (!allowedCompanies.includes(company)) {
      return res.status(400).json({
        success: false,
        message: "Invalid company selected.",
      });
    }

    // Validate category
    const allowedCategories = [
      "all",
      "quant",
      "aptitude",
      "logical",
    ];

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid aptitude category.",
      });
    }

    // Validate difficulty
    const allowedDifficulties = [
      "easy",
      "medium",
      "hard",
    ];

    if (!allowedDifficulties.includes(difficulty)) {
      return res.status(400).json({
        success: false,
        message: "Invalid difficulty level.",
      });
    }

    // Validate question count
    const questionCount = Number(count);

    if (![5, 10, 15].includes(questionCount)) {
      return res.status(400).json({
        success: false,
        message: "Question count must be 5, 10 or 15.",
      });
    }

    // Generate questions using Gemini
    const questions = await generateAptitudeQuestions({
      company,
      category,
      difficulty,
      count: questionCount,
    });

    return res.status(200).json({
      success: true,
      message: "Aptitude questions generated successfully.",
      questions,
    });

  } catch (error: any) {
    console.error("Aptitude generation error:", error);

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Failed to generate aptitude questions.",
    });
  }
};
