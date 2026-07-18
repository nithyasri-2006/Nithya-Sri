import { useState } from 'react';
import { SKILLS } from '../data';
import { motion } from 'motion/react';
import { Code, FileCode, Database, GitBranch, Cloud, Terminal, Braces, Sparkles } from 'lucide-react';

export function Skills() {
  const [activeTab, setActiveTab] = useState<'All' | 'Language' | 'Core' | 'Platform'>('All');

  const categories = [
    { id: 'All', label: 'All Tech' },
    { id: 'Language', label: 'Languages' },
    { id: 'Core', label: 'Web & Core' },
    { id: 'Platform', label: 'Platforms' },
  ];

  const filteredSkills = activeTab === 'All' 
    ? SKILLS 
    : SKILLS.filter(s => s.category === activeTab);

  // Helper to render Lucide component based on database name
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="h-5 w-5 text-orange-400" />;
      case 'FileCode':
        return <FileCode className="h-5 w-5 text-blue-400" />;
      case 'Html5':
        return <Braces className="h-5 w-5 text-orange-500" />;
      case 'Css3':
        return <Terminal className="h-5 w-5 text-sky-400" />;
      case 'Braces':
        return <Braces className="h-5 w-5 text-yellow-400" />;
      case 'Database':
        return <Database className="h-5 w-5 text-indigo-400" />;
      case 'GitBranch':
        return <GitBranch className="h-5 w-5 text-slate-400" />;
      case 'Cloud':
        return <Cloud className="h-5 w-5 text-sky-400" />;
      default:
        return <Terminal className="h-5 w-5 text-slate-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section title */}
        <div className="text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            My Toolbox
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white">
            Technical Skills
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 mx-auto rounded-full" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex justify-center gap-1.5 p-1 bg-slate-900/60 border border-slate-900 rounded-xl max-w-md mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as any)}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === cat.id
                  ? 'bg-emerald-500/15 text-emerald-400 font-bold border border-emerald-500/10'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filteredSkills.map((skill) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="group relative bg-slate-900/30 hover:bg-slate-900/60 border border-slate-900 hover:border-emerald-500/20 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between">
                {/* Icon wrapper */}
                <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg group-hover:border-emerald-500/30 transition-colors">
                  {renderIcon(skill.iconName)}
                </div>
                {/* Level badge */}
                <span className="text-[10px] font-mono text-slate-500 group-hover:text-emerald-400 transition-colors">
                  {skill.level}% Proficiency
                </span>
              </div>

              <div>
                <h3 className="font-semibold text-white text-sm font-display">{skill.name}</h3>
                <span className="text-[10px] font-mono text-slate-500">{skill.category}</span>
              </div>

              {/* Progress Slider Bar */}
              <div className="space-y-1">
                <div className="h-1 bg-slate-950 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
