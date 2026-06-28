export default function ResumeForm({
  resumeData,
  setResumeData,
  handleGenerateResume,
  loading,
}) {
  const handleChange = (e) => {
    setResumeData({
      ...resumeData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-6">
        <h2 className="text-2xl font-semibold mb-6">
          Personal Information
        </h2>

        <input
          name="name"
          value={resumeData.name}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full bg-slate-800 rounded-xl p-3 mb-4"
        />

        <input
          name="email"
          value={resumeData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full bg-slate-800 rounded-xl p-3 mb-4"
        />

        <input
          name="phone"
          value={resumeData.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full bg-slate-800 rounded-xl p-3 mb-4"
        />

        <input
          name="linkedin"
          value={resumeData.linkedin}
          onChange={handleChange}
          placeholder="LinkedIn"
          className="w-full bg-slate-800 rounded-xl p-3 mb-4"
        />

        <input
          name="github"
          value={resumeData.github}
          onChange={handleChange}
          placeholder="GitHub"
          className="w-full bg-slate-800 rounded-xl p-3"
        />
      </div>

      <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-6">
        <h2 className="text-2xl font-semibold mb-4">
          Education
        </h2>

        <input
          name="college"
          value={resumeData.college}
          onChange={handleChange}
          placeholder="College Name"
          className="w-full bg-slate-800 rounded-xl p-3 mb-4"
        />

        <input
          name="degree"
          value={resumeData.degree}
          onChange={handleChange}
          placeholder="Degree"
          className="w-full bg-slate-800 rounded-xl p-3 mb-4"
        />

        <input
          name="cgpa"
          value={resumeData.cgpa}
          onChange={handleChange}
          placeholder="CGPA"
          className="w-full bg-slate-800 rounded-xl p-3"
        />
      </div>

      <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-6">
        <h2 className="text-2xl font-semibold mb-4">
          Skills
        </h2>

        <textarea
          name="skills"
          value={resumeData.skills}
          onChange={handleChange}
          rows="4"
          placeholder="React, JavaScript, Tailwind..."
          className="w-full bg-slate-800 rounded-xl p-3"
        />
      </div>

      <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-6">
        <h2 className="text-2xl font-semibold mb-4">
          Projects
        </h2>

        <textarea
          name="projects"
          value={resumeData.projects}
          onChange={handleChange}
          rows="5"
          placeholder="Describe your projects..."
          className="w-full bg-slate-800 rounded-xl p-3"
        />
      </div>

      <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-6">
        <h2 className="text-2xl font-semibold mb-4">
          Experience
        </h2>

        <textarea
          name="experience"
          value={resumeData.experience}
          onChange={handleChange}
          rows="5"
          placeholder="Internships or work experience..."
          className="w-full bg-slate-800 rounded-xl p-3"
        />
      </div>

      <button
  onClick={handleGenerateResume}
  disabled={loading}
  className="
    w-full py-4 rounded-2xl
    bg-gradient-to-r
    from-violet-600
    to-cyan-500
    text-lg font-semibold
    transition
    disabled:opacity-70
    disabled:cursor-not-allowed
  "
>
  {loading
    ? "Generating..."
    : "Generate Resume with AI"}
</button>
    </div>
  );
}