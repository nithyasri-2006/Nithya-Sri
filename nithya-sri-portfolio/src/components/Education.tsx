import { GraduationCap, MapPin, Calendar, CheckCircle } from 'lucide-react';

export function Education() {
  const courses = [
    'Data Structures & Algorithms',
    'Object Oriented Programming in Java',
    'Database Management Systems (SQL)',
    'Computer Networks',
    'Software Engineering Methodologies',
    'Introduction to Artificial Intelligence',
  ];

  return (
    <section id="education" className="py-24 bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section title */}
        <div className="text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            My Qualification
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white">
            Education
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 mx-auto rounded-full" />
        </div>

        {/* Timeline-style Education Card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative border-l border-slate-900 pl-6 sm:pl-8 space-y-8">
            
            {/* Timeline node icon */}
            <div className="absolute -left-3.5 top-1.5 p-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full">
              <GraduationCap className="h-5 w-5" />
            </div>

            {/* Education Block */}
            <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-6 sm:p-8 space-y-5 hover:border-slate-800 transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold font-display text-white">
                    B.Tech Information Technology
                  </h3>
                  <p className="text-sm text-slate-400 font-medium">
                    V.S.B Engineering College
                  </p>
                </div>
                
                {/* Score Tag */}
                <div className="self-start sm:self-center px-3.5 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-mono font-bold text-xs">
                  CGPA: 7.99
                </div>
              </div>

              {/* Meta details */}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-600" /> Karur, Tamil Nadu, India
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-slate-600" /> 2023 - Present
                </span>
              </div>

              {/* Major Achievements/Completed courses */}
              <div className="space-y-3 pt-4 border-t border-slate-900">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Core Completed Coursework
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {courses.map((course) => (
                    <div key={course} className="flex items-center gap-2 text-xs text-slate-400">
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-500/60 shrink-0" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
