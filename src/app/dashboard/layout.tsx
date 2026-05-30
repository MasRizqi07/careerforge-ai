import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const signOut = async () => {
    'use server'
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-neutral-800 bg-neutral-950 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-neutral-800">
          <Link href="/dashboard" className="font-semibold text-lg flex items-center space-x-2">
            <div className="w-6 h-6 rounded bg-white flex items-center justify-center">
               <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <span>CareerForge</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="block px-4 py-2 rounded-lg bg-neutral-900 text-white text-sm font-medium transition-colors">
            New Analysis
          </Link>
          <Link href="/dashboard/history" className="block px-4 py-2 rounded-lg text-neutral-400 hover:bg-neutral-900 hover:text-white text-sm font-medium transition-colors">
            History
          </Link>
        </nav>

        <div className="p-4 border-t border-neutral-800">
          <div className="flex items-center justify-between px-2 mb-4">
            <div className="text-xs text-neutral-400 truncate pr-2">
              {user.email}
            </div>
          </div>
          <form action={signOut}>
            <Button variant="outline" className="w-full border-neutral-800 text-neutral-300 hover:bg-neutral-900 hover:text-white h-9 text-xs">
              Sign Out
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 border-b border-neutral-800 flex items-center px-8">
           <h2 className="text-sm font-medium text-neutral-400">Dashboard</h2>
        </header>
        <div className="flex-1 p-8 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
