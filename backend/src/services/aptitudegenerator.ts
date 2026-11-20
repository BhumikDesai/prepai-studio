
import genAI from "../config/gemini";

interface AptitudeRequest {
  company: string;
  category: string;
  difficulty: string;
  count: number;
}

const generateAptitudeQuestions = async ({
  company,
  category,
  difficulty,
  count,
}: AptitudeRequest) => {

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash-lite",
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.7,
    },
  });

  const categoryInstructions: Record<string, string> = {
    quant: "Quantitative Aptitude: percentages, profit and loss, ratio, averages, time and work, speed and distance, probability, simple and compound interest.",
    
    aptitude: "General Aptitude: number series, patterns, mathematical reasoning, data interpretation and problem solving.",
    
    logical: "Logical Reasoning: syllogisms, blood relations, coding-decoding, seating arrangements, puzzles, directions and logical deduction.",

    all: "A balanced mixture of Quantitative Aptitude, General Aptitude and Logical Reasoning."
  };

  const selectedCategory =
    categoryInstructions[category] || categoryInstructions.all;

  const prompt = `
You are an expert placement aptitude question generator.

Generate exactly ${count} original multiple-choice aptitude questions.

PRACTICE CONFIGURATION:

Target Company: ${company}
Question Category: ${selectedCategory}
Difficulty Level: ${difficulty}

COMPANY-SPECIFIC INSTRUCTIONS:

Generate questions in a practice style relevant to the selected company's placement preparation.

If the company is Google, emphasize analytical problem solving and reasoning.

If the company is Microsoft, emphasize logical thinking and mathematical reasoning.

If the company is Amazon, emphasize quantitative aptitude and analytical problem solving.

If the company is TCS, include placement-oriented quantitative, verbal and logical aptitude.

If the company is Infosys, include quantitative, logical and analytical reasoning.

If the company is Wipro, include quantitative aptitude and logical reasoning.

If the company is Cognizant, include quantitative, analytical and verbal aptitude.

If the company is Accenture, include numerical, logical and verbal reasoning.

If the company is All Companies, generate general placement aptitude questions.

IMPORTANT:
These are original practice questions inspired by common placement-test patterns.
Do not claim that they are actual or previously asked company examination questions.

QUESTION REQUIREMENTS:

1. Generate exactly ${count} questions.
2. Each question must have exactly four options.
3. Only one option must be correct.
4. correctAnswer must be the zero-based index of the correct option.
5. Provide a clear explanation for every answer.
6. Follow the requested difficulty level.
7. Avoid duplicate questions.
8. Ensure all mathematical calculations and answers are correct.
9. Use the requested category.
10. Return valid JSON only.

REQUIRED JSON FORMAT:

{
  "questions": [
    {
      "id": "1",
      "question": "Question text",
      "options": [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],
      "correctAnswer": 1,
      "explanation": "Detailed explanation of the correct answer.",
      "difficulty": "${difficulty}",
      "category": "quant"
    }
  ]
}

Allowed category values:
quant, aptitude, logical

Return only the JSON object. Do not include Markdown or additional text.
`;

  const result = await model.generateContent(prompt);

  const responseText = result.response.text();

  // Parse Gemini JSON response
  let parsedResponse;

  try {
    parsedResponse = JSON.parse(responseText);
  } catch (error) {
    throw new Error("Gemini returned invalid JSON. Please try again.");
  }

  const questions = parsedResponse.questions;

  if (!Array.isArray(questions) || questions.length !== count) {
    throw new Error("Gemini did not generate the requested number of questions.");
  }

  // Validate generated questions
  const validQuestions = questions.map((q: any, index: number) => {

    if (
      typeof q.question !== "string" ||
      !Array.isArray(q.options) ||
      q.options.length !== 4 ||
      !Number.isInteger(q.correctAnswer) ||
      q.correctAnswer < 0 ||
      q.correctAnswer > 3 ||
      typeof q.explanation !== "string"
    ) {
      throw new Error(`Invalid question format at question ${index + 1}`);
    }

    const allowedCategories = ["quant", "aptitude", "logical"];

    if (!allowedCategories.includes(q.category)) {
      throw new Error(`Invalid category at question ${index + 1}`);
    }

    return {
      id: String(index + 1),
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      difficulty,
      category: q.category,
    };
  });

  return validQuestions;
};

export default generateAptitudeQuestions;
