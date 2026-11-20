import express from "express";
import {
  generateQuestions,
} from "../controllers/interviewcontroller";

const router = express.Router();

router.post(
  "/generate",
  generateQuestions
);

export default router;