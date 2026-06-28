export default function CoverLetterPreview({
    coverData,
  }) {
    const downloadLetter = () => {
      const printContents =
        document.getElementById(
          "cover-letter-preview"
        ).innerHTML;
  
      const win =
        window.open(
          "",
          "",
          "width=900,height=650"
        );
  
      win.document.write(`
        <html>
        <head>
          <title>Cover Letter</title>
          <style>
            body{
              font-family:Arial;
              padding:40px;
              line-height:1.8;
            }
          </style>
        </head>
  
        <body>
          ${printContents}
        </body>
        </html>
      `);
  
      win.document.close();
  
      setTimeout(() => {
        win.print();
      }, 500);
    };
  
    return (
      <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-6">
  
        <h2 className="text-2xl font-semibold mb-6">
          Cover Letter Preview
        </h2>
  
        <div
          id="cover-letter-preview"
          className="bg-white rounded-2xl text-black p-10 min-h-[900px]"
        >
          <div className="whitespace-pre-wrap">
            {coverData.letter ||
              "Your generated cover letter will appear here."}
          </div>
        </div>
  
        <button
          onClick={downloadLetter}
          className="mt-6 w-full py-4 rounded-2xl bg-violet-600 hover:bg-violet-700"
        >
          Download Cover Letter
        </button>
      </div>
    );
  }