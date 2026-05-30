export default function DashboardPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Optimize Your Resume</h1>
        <p className="text-neutral-400 mt-2">Upload your resume and a target job description to get AI-driven ATS optimization.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="border border-neutral-800 bg-neutral-950 rounded-2xl p-6">
          <h3 className="font-medium text-lg mb-4">1. Upload Resume (PDF)</h3>
          <div className="border-2 border-dashed border-neutral-800 rounded-xl h-48 flex items-center justify-center text-neutral-500 bg-black/50 hover:bg-neutral-900/50 transition-colors cursor-pointer">
            Drag & drop your PDF here
          </div>
        </div>
        
        <div className="border border-neutral-800 bg-neutral-950 rounded-2xl p-6 flex flex-col">
          <h3 className="font-medium text-lg mb-4">2. Job Description</h3>
          <textarea 
            className="w-full flex-1 bg-black border border-neutral-800 rounded-xl p-4 text-sm text-neutral-300 focus:outline-none focus:ring-1 focus:ring-white resize-none"
            placeholder="Paste the job description here..."
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button className="bg-white text-black px-6 py-3 rounded-lg font-medium text-sm hover:bg-neutral-200 transition-colors">
          Analyze Match
        </button>
      </div>
    </div>
  )
}
