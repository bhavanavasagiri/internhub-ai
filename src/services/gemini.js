import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

export const generateResume = async (resumeData) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `
  You are an expert resume writer.
  
  Create an ATS-friendly resume.
  
  User Information:
  
  Name: ${resumeData.name}
  Email: ${resumeData.email}
  Phone: ${resumeData.phone}
  LinkedIn: ${resumeData.linkedin}
  GitHub: ${resumeData.github}
  
  College: ${resumeData.college}
  Degree: ${resumeData.degree}
  CGPA: ${resumeData.cgpa}
  
  Skills:
  ${resumeData.skills}
  
  Projects:
  ${resumeData.projects}
  
  Experience:
  ${resumeData.experience}
  
  Improve the content professionally.
  
  IMPORTANT:
  Return ONLY raw JSON.
  Do not wrap the response in markdown.
  Do not add code blocks.
  
  Return this structure exactly:
  
  {
    "summary": "",
    "education": "",
    "skills": "",
    "projects": "",
    "experience": ""
  }
  `;

  const result = await model.generateContent(prompt);

  const response = await result.response.text();
  
  console.log("Gemini Response:", response);
  
  try {
    const cleanedResponse = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
  
    return JSON.parse(cleanedResponse);
  } catch (error) {
    console.error("JSON Parse Error:", error);
    throw error;
  }
};