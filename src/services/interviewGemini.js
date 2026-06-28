import { GoogleGenerativeAI }
from "@google/generative-ai";

const genAI =
  new GoogleGenerativeAI(
    import.meta.env
      .VITE_GEMINI_API_KEY
  );

export const generateQuestions =
  async (data) => {
    const model =
      genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

    const prompt = `
Generate exactly 6 interview questions.

2 Beginner
2 Intermediate
2 Advanced

Role:
${data.role}

Company:
${data.company}

Experience:
${data.experience}

Return JSON:

[
{
"level":"Beginner",
"question":"..."
}
]
`;

    const result =
      await model.generateContent(
        prompt
      );

    const text =
      await result.response.text();

    return JSON.parse(
      text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim()
    );
  };

export const analyzeAnswers =
  async (
    questions,
    answers
  ) => {
    const model =
      genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

    const prompt = `
You are a senior interviewer.

Questions:
${JSON.stringify(
  questions
)}

Answers:
${JSON.stringify(
  answers
)}

Return JSON:

{
"score":0,
"strengths":"",
"weaknesses":"",
"skills":"",
"projects":"",
"resources":""
}
`;

    const result =
      await model.generateContent(
        prompt
      );

    const text =
      await result.response.text();

    return JSON.parse(
      text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim()
    );
  };