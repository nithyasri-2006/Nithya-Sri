import { CERTIFICATIONS } from '../data';
import { Award, ShieldCheck, Milestone } from 'lucide-react';
import { motion } from 'motion/react';

export function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section title */}
        <div className="text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            Verified Credentials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white">
            Certifications
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 mx-auto rounded-full" />
        </div>

        {/* Certifications grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert) => (
            <motion.div
              whileHover={{ y: -3 }}
              key={cert.name}
              className="bg-slate-900/30 hover:bg-slate-900/60 border border-slate-900 hover:border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Header ribbon */}
                <div className="flex justify-between items-start">
                  <div className="p-2 bg-slate-950 border border-slate-800 rounded-lg text-emerald-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">
                    ID: {cert.year}-{cert.name.substring(0, 3).toUpperCase()}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-bold text-white text-sm font-display tracking-tight leading-snug">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">{cert.issuer}</p>
                </div>
              </div>

              {/* Tag indicator */}
              <div className="pt-3 border-t border-slate-900 flex justify-between items-center text-xs">
                <span className="text-slate-500 font-mono">Completed {cert.year}</span>
                <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Active
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
