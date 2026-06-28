import { generateResume } from "../services/gemini";
import { useState } from "react";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";

export default function ResumeBuilder() {
  const [loading, setLoading] =
    useState(false);

  const [resumeData, setResumeData] =
    useState({
      name: "",
      email: "",
      phone: "",
      linkedin: "",
      github: "",
      college: "",
      degree: "",
      cgpa: "",
      skills: "",
      projects: "",
      experience: "",
      summary: "",
    });

  const handleGenerateResume =
    async () => {
      try {
        setLoading(true);

        const aiResume =
          await generateResume(
            resumeData
          );

        setResumeData({
          ...resumeData,
          summary:
            aiResume.summary || "",
          skills:
            aiResume.skills || "",
          projects:
            aiResume.projects || "",
          experience:
            aiResume.experience || "",
        });
      } catch (error) {
        console.log(error);
        alert(
          "Failed to generate resume."
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="min-h-screen bg-[#020617] text-white pt-32 px-6 lg:px-12 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[180px]" />

      <div className="absolute right-0 top-20 w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[180px]" />

      <h1 className="text-4xl lg:text-5xl font-bold mb-12 relative z-10">
        AI Resume Builder
      </h1>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 relative z-10">
        <ResumeForm
          resumeData={resumeData}
          setResumeData={setResumeData}
          handleGenerateResume={
            handleGenerateResume
          }
          loading={loading}
        />

        <ResumePreview
          resumeData={resumeData}
        />
      </div>

      {loading && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-10 text-center">
            <div className="w-16 h-16 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

            <h2 className="text-2xl font-bold mt-6">
              Generating Resume...
            </h2>

            <p className="text-gray-400 mt-2">
              InternHub is creating your
              professional resume.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}