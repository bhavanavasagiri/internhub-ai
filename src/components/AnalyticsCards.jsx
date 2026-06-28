export default function AnalyticsCards({
    analysis,
  }) {
    return (
      <div className="grid md:grid-cols-3 gap-6">
  
        <div className="bg-slate-900 p-6 rounded-3xl">
          <h2>Interview Score</h2>
          <p className="text-4xl mt-4">
            {analysis.score || 0}
          </p>
        </div>
  
        <div className="bg-slate-900 p-6 rounded-3xl">
          <h2>Skills To Improve</h2>
          <p className="mt-4">
            {analysis.skills ||
              "No data"}
          </p>
        </div>
  
        <div className="bg-slate-900 p-6 rounded-3xl">
          <h2>Projects</h2>
          <p className="mt-4">
            {analysis.projects ||
              "No data"}
          </p>
        </div>
      </div>
    );
  }