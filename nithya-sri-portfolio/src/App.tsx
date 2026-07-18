/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-300 font-sans overflow-x-hidden antialiased">
      {/* Sleek top navigation header */}
      <Navbar />

      <main className="relative">
        {/* Hero Landing layout */}
        <Hero />

        {/* Details & Biography tabbed layout */}
        <About />

        {/* Custom filtered interactive skill toolbox */}
        <Skills />

        {/* Custom categories project showcase with full simulators */}
        <Projects />

        {/* Academic coursework & GPA details */}
        <Education />

        {/* Validated certification grid */}
        <Certifications />

        {/* Fully validated customer/interviewer communication center */}
        <Contact />
      </main>

      {/* Styled copyright footer */}
      <Footer />

      {/* Scroll to Top floating anchor */}
      <BackToTop />
    </div>
  );
}

