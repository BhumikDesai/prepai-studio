import express from "express";
import protect from "../middleware/authmiddleware";
import {
  getProfile,
  updateProfile
} from "../controllers/usercontroller";

const router = express.Router();

router.get("/profile", protect, getProfile);

export default router;
router.put(
  "/profile",
  protect,
  updateProfile
);