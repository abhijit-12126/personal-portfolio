"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active link detection
      const scrollPosition = window.scrollY + 100;
      const sections = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.href.substring(1));
        if (el) {
          return {
            id: item.href.substring(1),
            offset: el.offsetTop,
            height: el.offsetHeight,
          };
        }
        return null;
      }).filter(Boolean);

      const active = sections.find(
        (sec) =>
          sec &&
          scrollPosition >= sec.offset &&
          scrollPosition < sec.offset + sec.height
      );

      if (active) {
        setActiveSection(active.id);
      } else if (window.scrollY < 100) {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-4 glass-navbar shadow-lg shadow-cyber-purple-glow"
            : "py-6 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 group text-white font-bold text-lg tracking-wider"
          >
            <div className="p-2 rounded-lg bg-cyber-purple/20 border border-cyber-purple/30 group-hover:border-cyber-blue/50 transition-all duration-300">
              <Terminal className="w-5 h-5 text-cyber-blue group-hover:text-cyber-purple transition-all duration-300" />
            </div>
            <span className="bg-gradient-to-r from-white via-slate-200 to-cyber-blue bg-clip-text text-transparent group-hover:to-cyber-purple transition-all duration-500">
              AP
            </span>
            <span className="text-xs text-cyber-blue/70 font-mono tracking-normal hidden sm:inline-block">
              .dev
            </span>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={`relative px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-300 ${
                        isActive
                          ? "text-cyber-blue"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="activeNavIndicator"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-purple to-cyber-blue shadow-[0_0_8px_#06b6d4]"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Socials & Call-to-action */}
            <div className="h-4 w-[1px] bg-slate-800" />

            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyber-blue transition-colors p-1"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyber-blue transition-colors p-1"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                className="relative group px-4 py-2 rounded-full border border-cyber-purple/50 bg-cyber-purple/10 text-xs font-semibold tracking-wider hover:border-cyber-blue hover:text-cyber-blue transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10">HIRE ME</span>
                <span className="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-blue opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/40 transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] z-40 md:hidden glass-navbar p-6 shadow-xl border-t border-slate-900"
          >
            <nav className="flex flex-col gap-6">
              <ul className="flex flex-col gap-4">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`block py-2 text-base font-semibold tracking-wide ${
                        activeSection === item.href.substring(1)
                          ? "text-cyber-blue font-bold"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="h-[1px] bg-slate-800" />

              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-cyber-blue p-2 bg-slate-900/60 rounded-full border border-slate-800"
                    aria-label="GitHub"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-cyber-blue p-2 bg-slate-900/60 rounded-full border border-slate-800"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="w-5 h-5" />
                  </a>
                  <a
                    href="mailto:patraabhijit70698@gmail.com"
                    className="text-slate-400 hover:text-cyber-blue p-2 bg-slate-900/60 rounded-full border border-slate-800"
                    aria-label="Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-cyber-purple to-cyber-blue text-white text-xs font-semibold tracking-wider hover:shadow-[0_0_15px_rgba(124,58,237,0.4)] transition-all duration-300"
                >
                  HIRE ME
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
