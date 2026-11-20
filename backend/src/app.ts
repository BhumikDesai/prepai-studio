import express from "express";
import cors from "cors";
import authRoutes from "./routes/authroutes";
import userRoutes from "./routes/userroutes";
import resumeRoutes from "./routes/resumeroutes";
import aptitudeRoute from "./routes/aptituderoute";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/aptitude", aptitudeRoute);

app.get("/", (req, res) => {
  res.send("PrepAI Backend Running 🚀");
});



export default app; 