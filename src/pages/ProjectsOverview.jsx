import React from 'react';
import { Briefcase, List, Grid3X3, Plus } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import ProjectCard from '../components/ProjectCard';

const ProjectsOverview = () => {
  const { filteredProjects } = useProjects();

  return (
    <div className="flex-1 min-h-screen p-4 md:p-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 md:mb-12">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Projects</h1>
          <p className="text-slate-400 text-sm md:text-base">Detailed view of all your project lifecycles.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all font-bold shadow-lg shadow-indigo-500/20 text-sm md:text-base">
          <Plus className="w-5 h-5" />
          Create New Project
        </button>
      </header>

      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
        <div className="flex bg-slate-900/50 p-1 rounded-lg border border-white/5 w-fit">
          <button className="p-2 rounded-md bg-indigo-500/10 text-indigo-400 shadow-sm border border-indigo-500/20">
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-md text-slate-500 hover:text-slate-300 transition-colors">
            <List className="w-4 h-4" />
          </button>
        </div>
        <div className="hidden md:block h-6 w-px bg-white/10 mx-2"></div>
        <div className="flex flex-wrap gap-2">
          {['All', 'Development', 'Design', 'Marketing'].map(tab => (
            <button key={tab} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${tab === 'All' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsOverview;
