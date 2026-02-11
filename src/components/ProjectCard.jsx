import { 
  MoreVertical, 
  ExternalLink, 
  Code2, 
  Clock,
  CheckCircle2,
  Circle
} from 'lucide-react';
import { useProjects } from '../context/ProjectContext';

const ProjectCard = ({ project }) => {
  const { updateProjectProgress } = useProjects();
  const { title, status, priority, progress, techStack, lastUpdated } = project;

  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      case 'medium': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'low': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      default: return <Circle className="w-4 h-4 text-indigo-400 animate-pulse" />;
    }
  };

  return (
    <div className="glass-card p-5 md:p-6 flex flex-col h-full group transition-all duration-300">
      <div className="flex justify-between items-start mb-4 md:mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors">
            <Code2 className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getPriorityColor(priority)}`}>
              {priority} Priority
            </span>
          </div>
        </div>
        <button className="text-slate-500 hover:text-white transition-colors p-1">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1">
        <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors flex items-center gap-2">
          {title}
          <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
        </h3>
        
        <div className="flex items-center gap-2 mb-4 md:mb-6">
          {getStatusIcon(status)}
          <span className="text-sm font-medium text-slate-400">{status}</span>
        </div>

        {/* Progress Bar */}
        <div className="mb-4 md:mb-6">
          <div className="flex justify-between text-sm mb-2">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 text-xs md:text-sm">Progress</span>
              <div className="flex gap-1">
                <button 
                  onClick={() => updateProjectProgress(project.id, progress - 5)}
                  className="w-5 h-5 flex items-center justify-center bg-white/5 border border-white/10 rounded hover:bg-white/10 text-slate-400 text-xs"
                >
                  -
                </button>
                <button 
                  onClick={() => updateProjectProgress(project.id, progress + 5)}
                  className="w-5 h-5 flex items-center justify-center bg-white/5 border border-white/10 rounded hover:bg-white/10 text-slate-400 text-xs"
                >
                  +
                </button>
              </div>
            </div>
            <span className="font-bold text-indigo-400 text-xs md:text-sm">{progress}%</span>
          </div>
          <div className="h-1.5 md:h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
            <div 
              className="h-full bg-gradient-to-r from-indigo-600 to-purple-500 rounded-full transition-all duration-500 ease-out relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 md:gap-2">
          {techStack.map((tech, index) => (
            <span 
              key={index}
              className="px-2 py-0.5 md:px-2.5 md:py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] md:text-xs font-medium text-slate-300 group-hover:border-indigo-500/30 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-white/5 flex items-center justify-between text-xs md:text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 md:w-4 md:h-4" />
          <span>Updated {lastUpdated}</span>
        </div>
        <button className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
