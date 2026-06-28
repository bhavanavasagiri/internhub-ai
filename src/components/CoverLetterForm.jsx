export default function CoverLetterForm({
    coverData,
    setCoverData,
    handleGenerate,
    loading,
  }) {
    const handleChange = (e) => {
      setCoverData({
        ...coverData,
        [e.target.name]:
          e.target.value,
      });
    };
  
    return (
      <div className="space-y-6">
  
        <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-6">
  
          <h2 className="text-2xl font-semibold mb-6">
            Applicant Details
          </h2>
  
          <input
            name="name"
            placeholder="Full Name"
            value={coverData.name}
            onChange={handleChange}
            className="w-full bg-slate-800 rounded-xl p-3 mb-4"
          />
  
          <input
            name="email"
            placeholder="Email"
            value={coverData.email}
            onChange={handleChange}
            className="w-full bg-slate-800 rounded-xl p-3 mb-4"
          />
  
          <input
            name="phone"
            placeholder="Phone"
            value={coverData.phone}
            onChange={handleChange}
            className="w-full bg-slate-800 rounded-xl p-3 mb-4"
          />
  
          <input
            name="role"
            placeholder="Job Role"
            value={coverData.role}
            onChange={handleChange}
            className="w-full bg-slate-800 rounded-xl p-3 mb-4"
          />
  
          <input
            name="company"
            placeholder="Company Name"
            value={coverData.company}
            onChange={handleChange}
            className="w-full bg-slate-800 rounded-xl p-3 mb-4"
          />
  
          <textarea
            rows="4"
            name="skills"
            placeholder="Skills"
            value={coverData.skills}
            onChange={handleChange}
            className="w-full bg-slate-800 rounded-xl p-3 mb-4"
          />
  
          <textarea
            rows="4"
            name="experience"
            placeholder="Experience"
            value={coverData.experience}
            onChange={handleChange}
            className="w-full bg-slate-800 rounded-xl p-3 mb-4"
          />
  
          <textarea
            rows="5"
            name="reason"
            placeholder="Why do you want this internship?"
            value={coverData.reason}
            onChange={handleChange}
            className="w-full bg-slate-800 rounded-xl p-3"
          />
  
        </div>
  
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 text-lg font-semibold"
        >
          {loading
            ? "Generating..."
            : "Generate Cover Letter"}
        </button>
      </div>
    );
  }