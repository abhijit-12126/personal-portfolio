"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ROLES = [
  "Data Science Engineer",
  "Full Stack Developer"
];

export default function HeroRoleBadge() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullRole = ROLES[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      // Typing phase
      if (displayText.length < currentFullRole.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentFullRole.slice(0, displayText.length + 1));
        }, 90);
      } else {
        // Finished typing full role - pause before deleting
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      // Deleting phase
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(currentFullRole.slice(0, displayText.length - 1));
        }, 45);
      } else {
        // Finished deleting - switch to next role
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25 }}
      className="mt-5 w-full max-w-[280px] sm:max-w-[320px] md:max-w-[340px] rounded-2xl bg-slate-950/85 border border-slate-800/80 backdrop-blur-md px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:border-cyber-blue/40 transition-all duration-300 group"
    >
      {/* Top Header: Status Indicator & Name */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-900/80">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyber-emerald glow-dot-emerald animate-pulse" />
          <span className="text-xs font-mono font-bold text-white tracking-wider uppercase">
            Abhijit Patra
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold text-cyber-blue px-2 py-0.5 rounded-full bg-cyber-blue/10 border border-cyber-blue/20">
          ONLINE
        </span>
      </div>

      {/* Bottom Section: Typewriter Role with Slashbar Cursor */}
      <div className="flex items-center gap-1.5 font-mono min-h-[26px]">
        <span className="text-cyber-purple font-bold text-xs shrink-0 select-none">
          &gt;
        </span>
        <span className="text-xs sm:text-sm font-bold bg-gradient-to-r from-cyber-blue via-teal-300 to-cyber-purple bg-clip-text text-transparent tracking-wide truncate">
          {displayText}
        </span>
        <span className="inline-block text-cyber-blue font-mono font-bold animate-pulse text-sm select-none shadow-[0_0_8px_rgba(6,182,212,0.6)]">
          /
        </span>
      </div>
    </motion.div>
  );
}
