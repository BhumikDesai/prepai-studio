import express from "express";
import upload from "../middleware/uploadmiddlewae";
import { getLatestAnalysis, uploadResume } from "../controllers/resumecontroller";
import protect from "../middleware/authmiddleware";

const router = express.Router();

router.post(
  "/upload",
  protect,
  upload.single("resume"),
  uploadResume
);
router.get(
  "/latest",
  getLatestAnalysis
);

export default router;