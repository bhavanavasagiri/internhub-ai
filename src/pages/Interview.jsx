import { useState } from "react";
import InterviewForm from "../components/InterviewForm";
import QuestionsList from "../components/QuestionsList";
import AnalysisCard from "../components/AnalysisCard";
import {
  generateQuestions,
  analyzeAnswers,
} from "../services/interviewGemini";

export default function Interview() {
  const [formData, setFormData] =
    useState({
      role: "",
      company: "",
      experience: "",
    });

  const [questions, setQuestions] =
    useState([]);

  const [answers, setAnswers] =
    useState({});

  const [analysis, setAnalysis] =
    useState(null);

  const [
    loadingQuestions,
    setLoadingQuestions,
  ] = useState(false);

  const [
    loadingAnalysis,
    setLoadingAnalysis,
  ] = useState(false);

  const handleGenerate =
    async () => {
      try {
        setLoadingQuestions(true);

        const data =
          await generateQuestions(
            formData
          );

        setQuestions(data);
      } catch (err) {
        console.log(err);
        alert(
          "Failed to generate questions."
        );
      } finally {
        setLoadingQuestions(false);
      }
    };

  const handleAnalyze =
    async () => {
      try {
        setLoadingAnalysis(true);

        const result =
          await analyzeAnswers(
            questions,
            answers
          );

        setAnalysis(result);

        localStorage.setItem(
          "interviewAnalysis",
          JSON.stringify(result)
        );
      } catch (err) {
        console.log(err);
        alert(
          "Failed to analyze answers."
        );
      } finally {
        setLoadingAnalysis(false);
      }
    };

  return (
    <div className="min-h-screen bg-[#020617] text-white pt-32 px-6 lg:px-12">

      <h1 className="text-5xl font-bold mb-12">
        AI Interview Coach
      </h1>

      <InterviewForm
        formData={formData}
        setFormData={setFormData}
        handleGenerate={
          handleGenerate
        }
        loading={
          loadingQuestions
        }
      />

      {questions.length > 0 && (
        <QuestionsList
          questions={questions}
          answers={answers}
          setAnswers={setAnswers}
          handleAnalyze={
            handleAnalyze
          }
          loading={
            loadingAnalysis
          }
        />
      )}

      {analysis && (
        <AnalysisCard
          analysis={analysis}
        />
      )}
    </div>
  );
}