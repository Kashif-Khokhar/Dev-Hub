import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Menu, Zap } from 'lucide-react'
import Sidebar from './components/Sidebar'
import MobileSidebar from './components/MobileSidebar'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import ProjectsOverview from './pages/ProjectsOverview'
import Team from './pages/Team'
import Settings from './pages/Settings'
import { ProjectProvider } from './context/ProjectContext'

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <ProjectProvider>
      <Router>
        <div className="flex min-h-screen bg-[#0f172a]">
          {/* Desktop Sidebar */}
          <Sidebar />

          {/* Mobile Sidebar */}
          <MobileSidebar 
            isOpen={isMobileMenuOpen} 
            onClose={() => setIsMobileMenuOpen(false)} 
          />
          
          <div className="flex-1 flex flex-col min-w-0">
            {/* Mobile Top Bar */}
            <header className="lg:hidden flex items-center justify-between p-4 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-40">
              <div className="flex items-center gap-2">
                <div className="bg-indigo-500/20 p-1.5 rounded-lg border border-indigo-500/30">
                  <Zap className="w-5 h-5 text-indigo-400" />
                </div>
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                  DevHub
                </span>
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 bg-slate-900/50 rounded-lg border border-white/5 text-slate-400"
              >
                <Menu className="w-6 h-6" />
              </button>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 transition-all duration-300 lg:ml-64">
              <div className="max-w-[1600px] mx-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/projects" element={<ProjectsOverview />} />
                  <Route path="/team" element={<Team />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>
            </main>
          </div>

          {/* Background Decorative Elements */}
          <div className="fixed top-0 right-0 -z-10 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="fixed bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none"></div>
        </div>
      </Router>
    </ProjectProvider>
  )
}

export default App
