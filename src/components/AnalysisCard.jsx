export default function AnalysisCard({
    analysis,
  }) {
    return (
      <div className="mt-10 bg-slate-900 border border-slate-700 rounded-3xl p-8">
  
        <h2 className="text-3xl font-bold">
          Interview Analysis
        </h2>
  
        <p className="mt-6">
          Score:
          {" "}
          {analysis.score}/100
        </p>
  
        <p className="mt-4">
          Strengths:
        </p>
  
        <p>
          {analysis.strengths}
        </p>
  
        <p className="mt-4">
          Weaknesses:
        </p>
  
        <p>
          {analysis.weaknesses}
        </p>
  
        <p className="mt-4">
          Recommended Skills:
        </p>
  
        <p>
          {analysis.skills}
        </p>
  
        <p className="mt-4">
          Suggested Projects:
        </p>
  
        <p>
          {analysis.projects}
        </p>
  
        <p className="mt-4">
          Resources:
        </p>
  
        <p>
          {analysis.resources}
        </p>
      </div>
    );
  }