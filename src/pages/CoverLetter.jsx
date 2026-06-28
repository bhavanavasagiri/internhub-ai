import { useState } from "react";
import CoverLetterForm from "../components/CoverLetterForm";
import CoverLetterPreview from "../components/CoverLetterPreview";
import { generateCoverLetter } from "../services/coverLetterGemini";

export default function CoverLetter() {
  const [loading, setLoading] =
    useState(false);

  const [coverData, setCoverData] =
    useState({
      name: "",
      email: "",
      phone: "",
      role: "",
      company: "",
      skills: "",
      experience: "",
      reason: "",
      letter: "",
    });

  const handleGenerate = async () => {
    try {
      setLoading(true);

      const letter =
        await generateCoverLetter(
          coverData
        );

      setCoverData({
        ...coverData,
        letter,
      });
    } catch (error) {
      console.log(error);
      alert(
        "Failed to generate cover letter."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white pt-32 px-6 lg:px-12 relative overflow-hidden">

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[180px]" />

      <div className="absolute right-0 top-20 w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[180px]" />

      <h1 className="text-5xl font-bold mb-12">
        AI Cover Letter Generator
      </h1>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">

        <CoverLetterForm
          coverData={coverData}
          setCoverData={setCoverData}
          handleGenerate={handleGenerate}
          loading={loading}
        />

        <CoverLetterPreview
          coverData={coverData}
        />

      </div>

      {loading && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-10 text-center">

            <div className="w-16 h-16 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

            <h2 className="text-2xl font-bold mt-6">
              Generating Cover Letter...
            </h2>

            <p className="text-gray-400 mt-2">
              InternHub is writing your cover letter.
            </p>

          </div>
        </div>
      )}
    </div>
  );
}