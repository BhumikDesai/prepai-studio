
import { Router } from "express";
import { generateAptitude } from "../controllers/aptitudecontroller";

const router = Router();

router.post("/generate", generateAptitude);

export default router;
