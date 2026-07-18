import { useState } from 'react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Code, Cpu, ShieldAlert, Sparkles } from 'lucide-react';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'java' | 'web'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'java', label: 'Java & backend' },
    { id: 'web', label: 'Web Applications' },
  ];

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter || (activeFilter === 'java' && p.technologies.includes('Java')));

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'security':
        return <ShieldAlert className="h-4 w-4 text-rose-400" />;
      case 'web':
        return <Code className="h-4 w-4 text-emerald-400" />;
      default:
        return <Cpu className="h-4 w-4 text-indigo-400" />;
    }
  };

  return (
    <section id="projects" className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section title */}
        <div className="text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            My Handiwork
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white">
            Projects
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 mx-auto rounded-full" />
        </div>

        {/* Filter Toolbar */}
        <div className="flex justify-center gap-1.5 p-1 bg-slate-900/60 border border-slate-900 rounded-xl max-w-sm mx-auto">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id as any)}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeFilter === filter.id
                  ? 'bg-emerald-500/15 text-emerald-400 font-bold border border-emerald-500/10'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="group flex flex-col justify-between bg-slate-900/30 hover:bg-slate-900/60 border border-slate-900 hover:border-emerald-500/20 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="space-y-4">
                {/* Card header */}
                <div className="flex justify-between items-center">
                  <div className="p-2 bg-slate-950 border border-slate-800 rounded-lg group-hover:border-emerald-500/20 transition-colors">
                    {getCategoryIcon(project.category)}
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold uppercase bg-emerald-500/10 border border-emerald-500/10 px-2.5 py-0.5 rounded">
                    Simulator Ready
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-display text-white group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Technologies and Action */}
              <div className="mt-6 space-y-4 pt-4 border-t border-slate-900">
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-800/60"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-800/60">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800/80 hover:border-emerald-500/30 font-semibold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 group-hover:text-emerald-400"
                >
                  Interactive Demo <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
