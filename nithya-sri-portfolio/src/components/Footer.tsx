export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-900/40 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <h4 className="text-sm font-bold text-white font-display">Nithya Sri</h4>
          <p className="text-[11px] text-slate-500 mt-0.5">Information Technology Engineering Student</p>
        </div>
        
        <div className="space-y-1 sm:text-right">
          <p className="text-xs text-slate-400">
            &copy; {currentYear} Nithya Sri. All rights reserved.
          </p>
          <p className="text-[10px] text-slate-600">
            Designed with ❤️ using React, Tailwind CSS & Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
