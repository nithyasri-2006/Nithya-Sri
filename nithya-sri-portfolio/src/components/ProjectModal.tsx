import { Project } from '../types';
import { motion } from 'motion/react';
import { X, ExternalLink, Cpu, Layout, Server, Database } from 'lucide-react';
import { AgroConnectSimulator, SafeCampusSimulator, FraudDetectionSimulator } from './ProjectSimulators';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm">
      {/* Modal backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 15 }}
        className="relative w-full max-w-4xl bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col z-10"
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-800 bg-slate-900/40">
          <div>
            <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-mono font-bold bg-emerald-400/10 px-2 py-0.5 rounded">
              Interactive Case Study
            </span>
            <h3 className="text-xl font-bold font-display text-white mt-1">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Project Details & Tech Stack */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider font-display">
                  Project Overview
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {project.longDescription}
                </p>
              </div>

              {/* Technologies list */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider font-display">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-slate-800/60 text-slate-300 border border-slate-700/60 px-2.5 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Architecture/System Design Info */}
              <div className="bg-slate-900/35 border border-slate-800/70 rounded-xl p-4 space-y-3">
                <h5 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
                  <Cpu className="h-4 w-4 text-emerald-400" /> System Architecture
                </h5>
                <div className="space-y-2 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <Layout className="h-3.5 w-3.5 text-slate-500" />
                    <span>Responsive Frontend (HTML5, Tailwind/CSS)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Server className="h-3.5 w-3.5 text-slate-500" />
                    <span>
                      {project.category === 'security'
                        ? 'Spring Boot Backend Microservice APIs'
                        : 'Java Servlet / JDBC Business Controller'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Database className="h-3.5 w-3.5 text-slate-500" />
                    <span>
                      {project.category === 'security'
                        ? 'MySQL Structured Database & Audits'
                        : 'Structured Local / Transient Data Tracing'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Simulator! */}
            <div className="lg:col-span-7">
              <div className="mb-2 flex items-center justify-between">
                <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider font-display">
                  Interactive Simulator
                </h4>
                <span className="text-[10px] text-slate-500 flex items-center gap-1">
                  <span>●</span> Live Client Demo
                </span>
              </div>

              {project.demoType === 'agroconnect' && <AgroConnectSimulator />}
              {project.demoType === 'safecampus' && <SafeCampusSimulator />}
              {project.demoType === 'frauddetection' && <FraudDetectionSimulator />}
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-800 bg-slate-900/40">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
          >
            Close Explorer
          </button>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-xs font-medium bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors flex items-center gap-1.5"
          >
            <span>Mock Code Repository</span> <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
