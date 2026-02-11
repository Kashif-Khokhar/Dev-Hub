import React from 'react';
import { useProjects } from '../context/ProjectContext';
import { 
  Search, 
  Bell, 
  Calendar, 
  Filter,
  ArrowUpRight,
  MoreVertical,
  Plus
} from 'lucide-react';
import ProjectCard from '../components/ProjectCard';

const Dashboard = () => {
  const { filteredProjects, searchQuery, setSearchQuery } = useProjects();

  return (
    <div className="flex-1 min-h-screen p-4 md:p-8 transition-all duration-300">
      {/* Header */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 md:mb-12">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Welcome Back, Kashif</h1>
          <p className="text-slate-400 text-sm md:text-base">Everything looks great. You have {filteredProjects.length} active projects today.</p>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <div className="relative group flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-900/50 border border-white/5 rounded-xl py-2.5 pl-10 pr-4 w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all text-slate-200 placeholder-slate-600 text-sm"
            />
          </div>
          <button className="bg-slate-900/50 p-2.5 rounded-xl border border-white/5 text-slate-400 hover:text-white hover:border-white/10 transition-all relative shrink-0">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-slate-900"></span>
          </button>
        </div>
      </header>

      {/* Stats Summary */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
        <div className="glass-card p-6 border-l-4 border-indigo-500">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-indigo-500/10 rounded-lg">
              <Plus className="w-6 h-6 text-indigo-400" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-emerald-400" />
          </div>
          <h3 className="text-slate-400 text-sm font-medium mb-1">Total Projects</h3>
          <p className="text-2xl font-bold text-white">24</p>
        </div>

        <div className="glass-card p-6 border-l-4 border-emerald-500">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <Calendar className="w-6 h-6 text-emerald-400" />
            </div>
            <span className="text-sm font-medium text-emerald-400">+12%</span>
          </div>
          <h3 className="text-slate-400 text-sm font-medium mb-1">Completed</h3>
          <p className="text-2xl font-bold text-white">18</p>
        </div>

        <div className="glass-card p-6 border-l-4 border-amber-500">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-amber-500/10 rounded-lg">
              <Calendar className="w-6 h-6 text-amber-400" />
            </div>
            <span className="text-sm font-medium text-amber-400">4 Active</span>
          </div>
          <h3 className="text-slate-400 text-sm font-medium mb-1">In Progress</h3>
          <p className="text-2xl font-bold text-white">06</p>
        </div>
      </section>

      {/* Project Grid Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          Active Projects
          <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-xs rounded-full border border-indigo-500/20 font-medium">
            {filteredProjects.length}
          </span>
        </h2>
        
        <div className="flex items-center gap-3">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-slate-900/50 border border-white/5 rounded-lg text-slate-400 hover:text-white transition-all text-sm font-medium">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all text-sm font-bold shadow-lg shadow-indigo-500/20">
            <Plus className="w-4 h-4" />
            New Project
          </button>
        </div>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
