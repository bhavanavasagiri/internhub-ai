import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center relative z-10">

      {/* Glow effects */}
      <div className="absolute w-[700px] h-[700px] bg-violet-600/20 rounded-full blur-[180px]"></div>

      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[180px]"></div>

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-slate-900 border border-slate-700 rounded-full px-5 py-2 mb-6 text-gray-300"
      >
        AI-powered internship workspace
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-7xl font-bold text-white leading-tight"
      >
        Land your dream
        <br />
        <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
          internship, faster.
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1,
          delay: 0.5,
        }}
        className="text-gray-400 text-xl max-w-3xl mt-8"
      >
        Track applications, build standout resumes,
        generate tailored cover letters, and prep for
        interviews—all in one beautifully designed AI workspace.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 0.8,
        }}
        className="mt-10"
      >
       <button
  onClick={() =>
    document
      .getElementById("features")
      ?.scrollIntoView({
        behavior: "smooth",
      })
  }
  className="px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:scale-105 transition"
>
  Start Free
</button>
      </motion.div>
    </section>
  );
}