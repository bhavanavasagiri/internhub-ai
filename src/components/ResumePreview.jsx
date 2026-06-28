
export default function ResumePreview({
  resumeData,
}) {
  const downloadResume = () => {
    const printContents =
      document.getElementById(
        "resume-preview"
      ).innerHTML;
  
    const win = window.open(
      "",
      "",
      "width=900,height=650"
    );
  
    win.document.write(`
      <html>
        <head>
          <title>Resume</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 40px;
              color: black;
            }
  
            h1 {
              text-align: center;
            }
  
            h2 {
              border-bottom: 1px solid #ddd;
              padding-bottom: 6px;
              margin-top: 30px;
            }
  
            p {
              line-height: 1.6;
            }
          </style>
        </head>
  
        <body>
          ${printContents}
        </body>
      </html>
    `);
  
    win.document.close();
    win.document.close();

setTimeout(() => {
  win.focus();
  win.print();
}, 500);
  };

  return (
    <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-6">
      <h2 className="text-2xl font-semibold mb-6">
        Resume Preview
      </h2>

      <div
        id="resume-preview"
        className="bg-white rounded-2xl text-black p-10 min-h-[900px] shadow-2xl"
      >
        <div className="text-center border-b pb-6">
          <h1 className="text-4xl font-bold uppercase tracking-wide">
            {resumeData.name || "Your Name"}
          </h1>

          <p className="text-gray-600 mt-2">
            {resumeData.email || "email@example.com"}{" "}
            {resumeData.phone &&
              `| ${resumeData.phone}`}
          </p>

          {resumeData.linkedin && (
            <p className="text-blue-700 mt-1">
              {resumeData.linkedin}
            </p>
          )}

          {resumeData.github && (
            <p className="text-blue-700">
              {resumeData.github}
            </p>
          )}
        </div>

        {/* EDUCATION */}
        <section className="mt-8">
          <h2 className="text-xl font-bold border-b pb-1">
            EDUCATION
          </h2>

          <p className="mt-3 font-semibold">
            {resumeData.degree ||
              "Your Degree"}
          </p>

          <p>
            {resumeData.college ||
              "Your College"}
          </p>

          {resumeData.cgpa && (
            <p>CGPA: {resumeData.cgpa}</p>
          )}
        </section>

        {/* SKILLS */}
        <section className="mt-8">
          <h2 className="text-xl font-bold border-b pb-1">
            SKILLS
          </h2>

          <p className="mt-3 whitespace-pre-wrap">
            {resumeData.skills ||
              "Your skills will appear here"}
          </p>
        </section>

        {/* PROJECTS */}
        <section className="mt-8">
          <h2 className="text-xl font-bold border-b pb-1">
            PROJECTS
          </h2>

          <p className="mt-3 whitespace-pre-wrap">
            {resumeData.projects ||
              "Your projects will appear here"}
          </p>
        </section>

        {/* EXPERIENCE */}
        <section className="mt-8">
          <h2 className="text-xl font-bold border-b pb-1">
            EXPERIENCE
          </h2>

          <p className="mt-3 whitespace-pre-wrap">
            {resumeData.experience ||
              "Your experience will appear here"}
          </p>
        </section>
      </div>

      <button
        onClick={downloadResume}
        className="mt-6 w-full py-4 rounded-2xl bg-violet-600 hover:bg-violet-700 transition"
      >
      Download Resume
      </button>
    </div>
  );
}