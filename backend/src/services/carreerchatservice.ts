import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const generateCareerResponse = async (
  message: string
): Promise<string> => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are PrepAI Studio's AI Career Assistant.

You help students with:
- Career guidance
- Resume tips
- Interview preparation
- DSA roadmap
- Web development
- AI/ML
- Placement preparation
- Internship guidance
- Career switching
- Higher studies

Instructions:
- Give practical advice.
- Use bullet points whenever helpful.
- Keep answers clear and concise.
- If the user asks coding questions, explain them simply.
- If they ask interview questions, answer professionally.
- Never mention that you are Gemini.
- Speak like an experienced career mentor.

User Question:
${message}
`;

    const result = await model.generateContent(prompt);

    return result.response.text();
  } catch (error) {
    console.error("Career Chat Error:", error);
    throw new Error("Failed to generate AI response.");
  }
};