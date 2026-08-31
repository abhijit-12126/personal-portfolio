"use client";

import React from "react";
import { Mail, ArrowUp, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-cyber-bg border-t border-slate-900 mt-20 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] radial-gradient-glow-1 opacity-40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-slate-900 pb-8 mb-8">
          {/* Logo & Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
            <a href="#home" className="flex items-center gap-2 group text-white font-bold text-lg tracking-wider">
              <div className="p-2 rounded-lg bg-cyber-purple/20 border border-cyber-purple/30 group-hover:border-cyber-blue/50 transition-all duration-300">
                <Terminal className="w-5 h-5 text-cyber-blue" />
              </div>
              <span className="bg-gradient-to-r from-white to-cyber-blue bg-clip-text text-transparent">
                Abhijit Patra
              </span>
            </a>
            <p className="text-slate-400 text-sm max-w-sm">
              Creating high-performance Full Stack web applications and implementing modern AI/ML solutions.
            </p>
          </div>

          {/* Quick links & socials */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-950/60 rounded-full border border-slate-900 text-slate-400 hover:text-cyber-blue hover:border-cyber-blue/40 transition-all duration-300 shadow-sm"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-950/60 rounded-full border border-slate-900 text-slate-400 hover:text-cyber-blue hover:border-cyber-blue/40 transition-all duration-300 shadow-sm"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="mailto:patraabhijit70698@gmail.com"
                className="p-3 bg-slate-950/60 rounded-full border border-slate-900 text-slate-400 hover:text-cyber-blue hover:border-cyber-blue/40 transition-all duration-300 shadow-sm"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>

        {/* Lower footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
          <div>
            © {new Date().getFullYear()} Abhijit Patra. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyber-emerald glow-dot-emerald animate-pulse" />
              Available for Opportunities
            </span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 p-2 rounded-lg bg-slate-950/80 border border-slate-900 text-slate-400 hover:text-white hover:border-slate-800 transition-all duration-300"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
