import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-3xl"></div>
      
      <div className="z-10 text-center max-w-3xl px-6 space-y-8">
        <div className="inline-flex items-center space-x-2 bg-neutral-900 border border-neutral-800 rounded-full px-3 py-1 text-xs font-medium text-neutral-300">
           <span className="w-2 h-2 rounded-full bg-green-500"></span>
           <span>CareerForge AI is now live</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500">
          Optimize your resume.<br />Beat the ATS.
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto">
          Stop guessing what hiring managers want. Upload your resume and the job description, and get surgical AI feedback to guarantee your interview.
        </p>

        <div className="flex items-center justify-center space-x-4 pt-4">
          <Link href="/login">
            <Button className="bg-white text-black hover:bg-neutral-200 px-8 h-12 text-base font-medium rounded-lg">
              Start for free
            </Button>
          </Link>
          <a href="#how-it-works" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors px-6 py-3">
            How it works
          </a>
        </div>
      </div>
    </div>
  )
}
