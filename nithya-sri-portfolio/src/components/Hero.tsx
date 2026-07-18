import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Linkedin, Github, Mail, Code2, FileDown, Terminal, Sparkles } from 'lucide-react';

export function Hero() {
  const roles = [
    'Information Technology Student',
    'Java Developer',
    'Artificial Intelligence Enthusiast',
    'Web Developer',
    'Software Engineering Student',
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleType = () => {
      const fullText = roles[roleIndex];
      
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100); // stable normal speed

        if (currentText === fullText) {
          // Pause at peak
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(40); // faster delete

        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  const scrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#projects');
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const downloadMockResume = () => {
    // Generate a beautiful, styled print layout or download prompt
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Nithya Sri - Resume</title>
          <style>
            body { font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; max-width: 800px; margin: 0 auto; line-height: 1.6; }
            h1 { font-size: 32px; font-weight: bold; margin-bottom: 5px; color: #0f172a; }
            .subtitle { font-size: 16px; color: #10b981; font-weight: 600; margin-bottom: 25px; }
            .section-title { font-size: 18px; font-weight: bold; text-transform: uppercase; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; margin-top: 30px; margin-bottom: 15px; color: #0f172a; }
            ul { padding-left: 20px; }
            li { margin-bottom: 10px; }
            .meta { display: flex; justify-content: space-between; font-weight: 500; font-size: 14px; color: #475569; margin-bottom: 15px; }
            .project-title { font-weight: bold; color: #0f172a; }
          </style>
        </head>
        <body>
          <h1>Nithya Sri</h1>
          <div class="subtitle">Information Technology | Software Engineer</div>
          <p>Email: nithyasrinithyasri104@gmail.com | Karur, Tamil Nadu, India</p>

          <div class="section-title">Education</div>
          <div class="meta">
            <div><strong>B.Tech Information Technology</strong> - V.S.B Engineering College</div>
            <div>2023 - Present (CGPA: 7.99)</div>
          </div>

          <div class="section-title">Technical Skills</div>
          <p><strong>Languages:</strong> Java, Python, HTML5, CSS3, JavaScript, SQL</p>
          <p><strong>Frameworks & Tools:</strong> Spring Boot, GitHub, Git, Salesforce, UiPath</p>
          <p><strong>Domains:</strong> Web Development, Artificial Intelligence, Cybersecurity, Generative AI</p>

          <div class="section-title">Academic Projects</div>
          <ul>
            <li><span class="project-title">AgroConnect (HTML, CSS, Java):</span> Farmer-to-Customer platform establishing fair trade prices and middlemen elimination.</li>
            <li><span class="project-title">SafeCampus (HTML, CSS, JavaScript):</span> Disaster monitoring orchestration dashboard providing multi-zone real-time emergencies warnings.</li>
            <li><span class="project-title">Digital Banking Fraud Detection (Java, Spring Boot, MySQL):</span> Spring Boot transactions risk assessment controller executing velocity and geographical validations.</li>
          </ul>

          <div class="section-title">Certifications</div>
          <ul>
            <li>Java Programming & Programming in Java (NPTEL)</li>
            <li>Introduction to Cybersecurity (Cisco)</li>
            <li>UiPath Developer Professional</li>
            <li>Generative AI Fluency (Google Cloud)</li>
            <li>Salesforce</li>
          </ul>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 pt-20"
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[45vw] h-[45vw] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 flex flex-col items-center">
        {/* Sparkle Tag */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider"
        >
          <Sparkles className="h-3.5 w-3.5 animate-pulse" /> Welcome to my digital space
        </motion.div>

        {/* Name and greeting */}
        <div className="space-y-4">
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl font-medium"
          >
            Hello, I'm
          </motion.h3>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-5xl md:text-7xl font-extrabold font-display tracking-tight text-white"
          >
            Nithya Sri
          </motion.h1>

          {/* Typing dynamic role */}
          <div className="h-8 md:h-10 flex items-center justify-center">
            <h2 className="text-xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 font-display">
              {currentText}
              <span className="inline-block w-[3px] h-6 md:h-8 bg-emerald-400 ml-1 animate-pulse" />
            </h2>
          </div>
        </div>

        {/* Bio summary paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-2xl text-sm md:text-base text-slate-400 leading-relaxed font-sans"
        >
          Passionate Information Technology student interested in Java,
          Artificial Intelligence, Web Development, and Software Engineering.
          I enjoy creating innovative applications that solve real-world problems.
        </motion.p>

        {/* Quick action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4 pt-4"
        >
          <a
            href="#projects"
            onClick={scrollToProjects}
            className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 hover:scale-[1.02] active:scale-[0.98] text-slate-950 font-bold px-7 py-3.5 rounded-xl text-sm transition-all shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-1.5"
          >
            View Projects <ArrowDown className="h-4 w-4" />
          </a>

          <button
            onClick={downloadMockResume}
            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 px-7 py-3.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 group"
          >
            <FileDown className="h-4 w-4 text-emerald-400 group-hover:translate-y-0.5 transition-transform" /> 
            Download Resume
          </button>
        </motion.div>

        {/* Social connections bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex items-center gap-5 pt-8"
        >
          <a
            href="https://www.linkedin.com/in/nithya-sri-r-787625315/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-900/60 border border-slate-900 hover:border-emerald-500/30 text-slate-400 hover:text-emerald-400 rounded-xl transition-all hover:scale-110"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="https://github.com/nithyasri-2006"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-900/60 border border-slate-900 hover:border-emerald-500/30 text-slate-400 hover:text-white rounded-xl transition-all hover:scale-110"
            aria-label="GitHub Profile"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://leetcode.com/u/nithya_sri10/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-900/60 border border-slate-900 hover:border-emerald-500/30 text-slate-400 hover:text-emerald-400 rounded-xl transition-all hover:scale-110"
            aria-label="Coding Platforms Profile"
          >
            <Code2 className="h-5 w-5" />
          </a>
          <a
            href="mailto:nithyasrinithyasri104@gmail.com"
            className="p-3 bg-slate-900/60 border border-slate-900 hover:border-emerald-500/30 text-slate-400 hover:text-emerald-400 rounded-xl transition-all hover:scale-110"
            aria-label="Send Email"
          >
            <Mail className="h-5 w-5" />
          </a>
        </motion.div>
      </div>

      {/* Slide hint at bottom */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-500">
        <span className="text-[10px] uppercase tracking-widest font-mono">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-1.5 h-1.5 bg-emerald-400 rounded-full"
        />
      </div>
    </section>
  );
}
