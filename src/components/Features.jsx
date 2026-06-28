import {
  FaFileAlt,
  FaChartBar,
  FaQuestionCircle,
  FaPenFancy,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const features = [
  {
    icon: <FaFileAlt />,
    title: "Resume Builder",
    path: "/resume",
    desc: "Create ATS-friendly resumes.",
  },
  {
    icon: <FaChartBar />,
    title: "Analytics Dashboard",
    path: "/analytics",
    desc: "Track your internship progress.",
  },
  {
    icon: <FaQuestionCircle />,
    title: "Interview Questions",
    path: "/interview",
    desc: "Practice with AI questions.",
  },
  {
    icon: <FaPenFancy />,
    title: "Cover Letter Generator",
    path: "/cover-letter",
    desc: "Generate professional cover letters.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-32 px-6 lg:px-10 relative z-10"
    >
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl lg:text-5xl font-bold text-white">
          Powerful features to help
          <br />
          <span className="text-violet-500">
            you stand out
          </span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 mt-20">
        {features.map((feature) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            className="h-full"
          >
            <Link
              to={feature.path}
              className="
                h-[320px]
                bg-slate-900/70
                backdrop-blur-lg
                border border-slate-700
                rounded-3xl
                p-8
                flex
                flex-col
                justify-between
                hover:border-violet-500
                hover:shadow-[0_0_40px_rgba(139,92,246,0.4)]
                transition-all
                duration-500
              "
            >
              <div>
                <div className="text-4xl text-violet-500">
                  {feature.icon}
                </div>

                <h3 className="text-white text-2xl font-semibold mt-6">
                  {feature.title}
                </h3>
              </div>

              <p className="text-gray-400">
                {feature.desc}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}