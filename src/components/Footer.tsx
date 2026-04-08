import { TerminalSquare, Mail } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 bg-black/50">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-emerald-500">
          <TerminalSquare className="w-5 h-5" />
          <span className="font-bold text-lg text-white">Arham<span className="text-emerald-500">Ali</span></span>
        </div>
        
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Arham Ali. All rights reserved.
        </p>

        <div className="flex items-center gap-6 text-sm font-medium text-slate-400">
          <a 
            href="https://github.com/Muhammad-Arham-tech" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-emerald-400 hover:-translate-y-0.5 transition-all"
          >
            <FiGithub className="w-4 h-4" /> GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/arham-ali-86038437a" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-emerald-400 hover:-translate-y-0.5 transition-all"
          >
            <FiLinkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a 
            href="mailto:arhamrehmani@gmail.com" 
            className="flex items-center gap-2 hover:text-emerald-400 hover:-translate-y-0.5 transition-all"
          >
            <Mail className="w-4 h-4" /> Email
          </a>
        </div>
      </div>
    </footer>
  );
}
