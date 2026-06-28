export const saveAnalytics =
  (analysis) => {
    localStorage.setItem(
      "interviewAnalysis",
      JSON.stringify(
        analysis
      )
    );
  };