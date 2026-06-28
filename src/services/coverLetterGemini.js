import { GoogleGenerativeAI }
  from "@google/generative-ai";

const genAI =
  new GoogleGenerativeAI(
    import.meta.env
      .VITE_GEMINI_API_KEY
  );

export const generateCoverLetter =
  async (coverData) => {
    const model =
      genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

    const prompt = `
You are an expert career coach.

Write a professional cover letter.

Applicant Name:
${coverData.name}

Email:
${coverData.email}

Phone:
${coverData.phone}

Applying for:
${coverData.role}

Company:
${coverData.company}

Skills:
${coverData.skills}

Experience:
${coverData.experience}

Reason:
${coverData.reason}

Generate a professional cover letter addressed to the hiring manager.

Return only the cover letter text.
`;

    const result =
      await model.generateContent(
        prompt
      );

    return (
      await result.response.text()
    );
  };