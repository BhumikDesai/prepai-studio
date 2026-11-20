import genAI from "../config/gemini";

const generateInterviewQuestions = async (
  role: string
) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash-lite",
  });

  const prompt = `
Generate 10 interview questions and answers for a ${role}.

Return ONLY valid JSON.

{
  "questions": [
    {
      "question": "",
      "answer": "",
      "difficulty": "easy",
      "category": ""
    }
  ]
}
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

export default generateInterviewQuestions;