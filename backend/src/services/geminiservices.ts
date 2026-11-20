import genAI from "../config/gemini";

const analyzeResume = async (
  resumeText: string
) => {
 const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash-lite",
});
  const prompt = `
Analyze this resume.

Return ONLY valid JSON:

{
  "strengths": [],
  "weaknesses": [],
  "suggestions": [],
  "interviewQuestions": []
}

Resume:
${resumeText}
`;

  const result =
    await model.generateContent(prompt);

  const text = result.response.text();

const cleaned = text
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

return JSON.parse(cleaned);
};

export default analyzeResume;