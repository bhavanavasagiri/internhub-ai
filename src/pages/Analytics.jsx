import AnalyticsCards from "../components/AnalyticsCards";
import SkillsChart from "../components/SkillsChart";

export default function Analytics() {
  const analysis =
    JSON.parse(
      localStorage.getItem(
        "interviewAnalysis"
      )
    ) || {};

  return (
    <div className="min-h-screen bg-[#020617] text-white pt-32 px-6">

      <h1 className="text-5xl font-bold mb-12">
        Analytics Dashboard
      </h1>

      <AnalyticsCards
        analysis={analysis}
      />

      <SkillsChart
        analysis={analysis}
      />
    </div>
  );
}