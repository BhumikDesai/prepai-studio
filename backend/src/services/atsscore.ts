const calculateATSScore = (
  resumeText: string
) => {
  let score = 0;

  const text = resumeText.toLowerCase();

  const keywords = [
    "react",
    "node",
    "mongodb",
    "express",
    "javascript",
    "typescript",
    "jwt",
    "github",
  ];

  let matchedKeywords = 0;

  keywords.forEach((keyword) => {
    if (text.includes(keyword)) {
      matchedKeywords++;
    }
  });

  score += matchedKeywords * 5;

  if (text.includes("education")) score += 10;

  if (text.includes("project")) score += 15;

  if (text.includes("skill")) score += 15;

  if (text.includes("experience")) score += 15;

  if (score > 100) score = 100;

  return {
    atsScore: score,
    matchedKeywords,
  };
};

export default calculateATSScore;