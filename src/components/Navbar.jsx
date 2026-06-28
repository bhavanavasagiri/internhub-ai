import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      {/* Glow */}
      <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-violet-600/30 to-cyan-500/30 blur-3xl"></div>

      <div className="relative bg-slate-900/85 backdrop-blur-xl border border-slate-700/80 rounded-3xl lg:rounded-full px-5 lg:px-8 py-4 flex flex-col lg:flex-row gap-4 lg:gap-0 justify-between items-center shadow-2xl">

        <h1 className="text-2xl font-bold text-white">
          InternHub <span className="text-violet-500">AI</span>
        </h1>

        <div className="hidden md:flex items-center gap-6 text-gray-300 text-sm lg:text-base">

          <a
            href="/resume"
            className="hover:text-violet-400 transition"
          >
            Resume Builder
          </a>

          <a
            href="/cover-letter"
            className="hover:text-violet-400 transition"
          >
            Cover Letter
          </a>

          <a
            href="/analytics"
            className="hover:text-violet-400 transition"
          >
            Analytics
          </a>

        </div>

        <div className="flex items-center gap-4 shrink-0">

        <button
  onClick={() =>
    document
      .getElementById("features")
      ?.scrollIntoView({
        behavior: "smooth",
      })
  }
  className="px-5 lg:px-6 py-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white"
>
  Get Started
</button>
        </div>

      </div>
    </nav>
  );
}