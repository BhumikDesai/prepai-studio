import genAI from "../config/gemini";

const generateQuestions = async (
  resumeText: string
) => {
  const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash-lite",
});
  const prompt = `
Generate 10 interview questions based on this resume.

Return JSON array.

Resume:
${resumeText}
`;

  const result =
    await model.generateContent(prompt);

  return result.response.text();
};

export default generateQuestions;