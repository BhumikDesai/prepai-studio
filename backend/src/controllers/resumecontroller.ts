import { Request, Response } from "express";
import cloudinary from "../config/cloudinary";
import extractResumeText from "../services/resumeparser";
import calculateATSScore from "../services/atsscore";
import analyzeResume from "../services/geminiservices";
import ResumeAnalysis from "../models/resumeanalysis";

export const uploadResume = async (
  req: Request,
  res: Response
) => {
  try {
    if (!(req as any).file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const fileBase64 =
      `data:${(req as any).file.mimetype};base64,` +
      (req as any).file.buffer.toString("base64");

    const result = await cloudinary.uploader.upload(
      fileBase64,
      {
        resource_type: "raw",
        folder: "prepai-resumes",
      }
    );

    const extractedText =
      await extractResumeText(
        (req as any).file.buffer
      );

    const atsResult =
      calculateATSScore(
        extractedText
      );

    const aiResponse =
      await analyzeResume(
        extractedText
      );

    await ResumeAnalysis.create({
      resumeUrl: result.secure_url,
      extractedText,
      atsScore: atsResult.atsScore,
      aiAnalysis: aiResponse,
    });

    console.log("ATS Result:", atsResult);
    console.log("AI Response:", aiResponse);

    res.status(200).json({
      message: "Resume uploaded successfully",
      resumeUrl: result.secure_url,
      atsScore: atsResult.atsScore,
      aiAnalysis: aiResponse,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Upload failed",
      error,
    });
  }
};

export const getLatestAnalysis = async (
  req: Request,
  res: Response
) => {
  try {
    const analysis =
      await ResumeAnalysis.findOne()
        .sort({ createdAt: -1 });

    if (!analysis) {
      return res.status(404).json({
        message: "No analysis found",
      });
    }

    res.status(200).json(analysis);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error fetching analysis",
    });
  }
};