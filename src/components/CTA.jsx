export default function CTA() {
    return (
      <section className="py-24 px-10 relative z-10">
        <div className="bg-gradient-to-r from-violet-900/50 to-slate-900 border border-slate-700 rounded-3xl p-16 flex justify-between items-center">
  
          <div>
            <h2 className="text-5xl text-white font-bold">
              Ready to land your next internship?
            </h2>
  
            <p className="text-gray-400 mt-4">
              Start free in seconds. No credit card.
            </p>
          </div>
  
          <button
  onClick={() =>
    document
      .getElementById("features")
      ?.scrollIntoView({
        behavior: "smooth",
      })
  }
  className="px-10 py-5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:scale-105 transition"
>
  Get Started
</button>
        </div>
      </section>
    );
  }