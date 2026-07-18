import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Target, Compass, Heart, Award } from 'lucide-react';

export function About() {
  const [activeTab, setActiveTab] = useState<'profile' | 'mission' | 'values'>('profile');

  const tabs = [
    { id: 'profile', label: 'My Story', icon: User },
    { id: 'mission', label: 'My Mission', icon: Target },
    { id: 'values', label: 'Core Values', icon: Heart },
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section title */}
        <div className="text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            Get To Know Me
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white">
            About Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 mx-auto rounded-full" />
        </div>

        {/* Bento Grid Concept */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Tab switcher & details card (Covers 7 columns) */}
          <div className="md:col-span-7 bg-slate-900/40 border border-slate-900 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-6">
            
            {/* Tabs List */}
            <div className="flex flex-wrap gap-2 pb-4 border-b border-slate-900">
              {tabs.map((tab) => {
                const IconComp = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                      isActive
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                    }`}
                  >
                    <IconComp className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Contents */}
            <div className="flex-1 py-2 text-sm leading-relaxed text-slate-300">
              {activeTab === 'profile' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 font-sans"
                >
                  <p>
                    I am an enthusiastic **Information Technology** student passionate about constructing intelligent software architectures, building responsive modern web applications, and resolving real-world issues.
                  </p>
                  <p>
                    My tech journey involves exploring robust backends with **Java** & **Spring Boot**, designing interfaces, and incorporating cutting-edge models like **Generative AI** or designing solutions on cloud environments like **Salesforce**.
                  </p>
                  <p>
                    I constant seek out opportunities to participate in hackathons, solve engineering puzzles, and master emerging technologies.
                  </p>
                </motion.div>
              )}

              {activeTab === 'mission' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <p className="font-semibold text-emerald-400 font-display">
                    "Bridging human ingenuity and automated systems."
                  </p>
                  <p>
                    My primary aspiration is to excel as a **Software Engineer** where I can play a key role in developing products that deliver high social impact and robust technical reliability.
                  </p>
                  <p>
                    I focus heavily on clean code structures, security guardrails, and user accessibility. Whether engineering digital farmer marketplaces or monitoring school emergencies, my code is written to protect and serve.
                  </p>
                </motion.div>
              )}

              {activeTab === 'values' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
                >
                  <div className="space-y-1.5 p-3.5 bg-slate-950/40 rounded-xl border border-slate-900">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Compass className="h-3.5 w-3.5 text-emerald-400" /> Continuous Growth
                    </span>
                    <p className="text-xs text-slate-400">Commitment to constant skill building and tech exploration.</p>
                  </div>
                  <div className="space-y-1.5 p-3.5 bg-slate-950/40 rounded-xl border border-slate-900">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 text-teal-400" /> High Integrity
                    </span>
                    <p className="text-xs text-slate-400">Constructing secure, stable, transparent computational products.</p>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-900 text-xs text-slate-500 font-mono">
              Based in Tamil Nadu, India • open to collaborative research & dev roles
            </div>
          </div>

          {/* Right Column: Visual Callouts (Covers 5 columns) */}
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Quick stats panel */}
            <div className="bg-gradient-to-br from-emerald-950/30 to-teal-950/20 border border-emerald-500/10 rounded-2xl p-6 text-center space-y-4 flex flex-col items-center justify-center h-full min-h-[180px]">
              <span className="text-xs uppercase tracking-widest text-emerald-400 font-mono font-semibold">Current Academic Score</span>
              <div className="space-y-1">
                <span className="text-5xl font-extrabold font-display text-white">7.99</span>
                <span className="text-emerald-400 font-semibold text-xs block">CGPA (IT Engineering)</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[200px]">
                Undergoing rigorous curriculum at V.S.B Engineering College
              </p>
            </div>

            {/* Quote of technical interest */}
            <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6 space-y-3">
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Interest Highlights</span>
              <div className="flex flex-wrap gap-1.5">
                {['Java Development', 'Generative AI', 'Full Stack', 'Salesforce', 'Cybersecurity'].map((topic) => (
                  <span
                    key={topic}
                    className="text-xs bg-slate-950 text-slate-400 border border-slate-900 px-2.5 py-1 rounded-full"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
