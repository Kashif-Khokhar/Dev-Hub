import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import ProjectsOverview from './pages/ProjectsOverview'
import Team from './pages/Team'
import Settings from './pages/Settings'
import { ProjectProvider } from './context/ProjectContext'

function App() {
  return (
    <ProjectProvider>
      <Router>
        <div className="flex min-h-screen bg-[#0f172a]">
          {/* Fixed Sidebar */}
          <Sidebar />
          
          {/* Main Content Area */}
          <main className="flex-1 ml-20 md:ml-64 transition-all duration-300">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/projects" element={<ProjectsOverview />} />
              <Route path="/team" element={<Team />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Background Decorative Elements */}
          <div className="fixed top-0 right-0 -z-10 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="fixed bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none"></div>
        </div>
      </Router>
    </ProjectProvider>
  )
}

export default App
