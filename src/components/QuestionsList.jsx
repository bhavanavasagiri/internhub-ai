export default function QuestionsList({
    questions,
    answers,
    setAnswers,
    handleAnalyze,
    loading,
  }) {
    return (
      <div className="mt-10 space-y-6">
  
        {questions.map(
          (q, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-6"
            >
              <h2 className="font-semibold text-xl">
                {q.level}
              </h2>
  
              <p className="mt-3">
                {q.question}
              </p>
  
              <textarea
                rows="5"
                placeholder="Type your answer..."
                value={
                  answers[index] || ""
                }
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    [index]:
                      e.target.value,
                  })
                }
                className="w-full mt-4 p-3 bg-slate-800 rounded-xl"
              />
            </div>
          )
        )}
  
  <button
  onClick={handleAnalyze}
  disabled={loading}
  className="
    w-full py-4 rounded-2xl
    bg-violet-600
    disabled:opacity-60
    flex justify-center items-center gap-3
  "
>
  {loading ? (
    <>
      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      Analyzing Answers...
    </>
  ) : (
    "Analyze Answers"
  )}
</button>
      </div>
    );
  }