export default function InterviewForm({
    formData,
    setFormData,
    handleGenerate,
    loading,
  }) {
    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]:
          e.target.value,
      });
    };
  
    return (
      <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6">
  
        <input
          name="role"
          placeholder="Frontend Developer"
          value={formData.role}
          onChange={handleChange}
          className="w-full p-3 bg-slate-800 rounded-xl mb-4"
        />
  
        <input
          name="company"
          placeholder="Google"
          value={formData.company}
          onChange={handleChange}
          className="w-full p-3 bg-slate-800 rounded-xl mb-4"
        />
  
        <input
          name="experience"
          placeholder="Fresher"
          value={formData.experience}
          onChange={handleChange}
          className="w-full p-3 bg-slate-800 rounded-xl mb-6"
        />
  
  <button
  onClick={handleGenerate}
  disabled={loading}
  className="
    w-full py-4 rounded-2xl
    bg-gradient-to-r
    from-violet-600
    to-cyan-500
    disabled:opacity-60
    flex justify-center items-center gap-3
  "
>
  {loading ? (
    <>
      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      Generating Questions...
    </>
  ) : (
    "Generate Questions"
  )}
</button>
      </div>
    );
  }