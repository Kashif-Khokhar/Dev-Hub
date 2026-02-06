import React, { createContext, useContext, useState, useEffect } from 'react';

const ProjectContext = createContext();

export const projectsData = [
  {
    id: 1,
    title: "University GPA Calculator",
    status: "Completed",
    priority: "High",
    progress: 100,
    tags: ["React", "MongoDB"],
    description: "A comprehensive tool for students to track and calculate their academic performance.",
    techStack: ["React", "JavaScript", "Tailwind CSS"],
    lastUpdated: "2h ago"
  },
  {
    id: 2,
    title: "EcoTrack: Carbon Monitor",
    status: "In Progress",
    priority: "Medium",
    progress: 65,
    tags: ["Node.js", "Express"],
    description: "Real-time monitoring system for tracking carbon footprint and eco-friendly suggestions.",
    techStack: ["Node.js", "Express", "MongoDB"],
    lastUpdated: "5h ago"
  },
  {
    id: 3,
    title: "FinSafe Wallet",
    status: "Planning",
    priority: "Low",
    progress: 15,
    tags: ["React Native", "Firebase"],
    description: "Secure digital wallet for cryptocurrency and fiat currency management.",
    techStack: ["React Native", "Firebase", "TypeScript"],
    lastUpdated: "1d ago"
  }
];

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState(projectsData);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProjects, setFilteredProjects] = useState(projectsData);

  useEffect(() => {
    const filtered = projects.filter(project => 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    setFilteredProjects(filtered);
  }, [searchQuery, projects]);

  const updateProjectProgress = (projectId, newProgress) => {
    setProjects(prev => prev.map(p => 
      p.id === projectId ? { ...p, progress: Math.min(100, Math.max(0, newProgress)) } : p
    ));
  };

  return (
    <ProjectContext.Provider value={{ 
      projects, 
      filteredProjects, 
      searchQuery, 
      setSearchQuery,
      updateProjectProgress
    }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};
