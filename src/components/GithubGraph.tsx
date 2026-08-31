"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GitBranch, Flame, Award } from "lucide-react";

export default function GithubGraph() {
  const [hoveredCell, setHoveredCell] = useState<{ count: number; date: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Generate mock dates for the past 12 weeks (84 days) for a premium responsive fit,
  // or a full grid. A 24-week grid fits perfectly on modern viewports.
  const weeks = 26;
  const daysPerWeek = 7;
  
  const contributionGrid = React.useMemo(() => {
    const grid = [];
    const now = mounted ? new Date() : new Date("2026-01-01T00:00:00Z");
    // Start from the Sunday of weeks ago
    const startDate = new Date(now);
    startDate.setDate(now.getDate() - (weeks * daysPerWeek));

    for (let w = 0; w < weeks; w++) {
      const weekData = [];
      for (let d = 0; d < daysPerWeek; d++) {
        const currentDate = new Date(startDate);
        currentDate.setDate(startDate.getDate() + (w * daysPerWeek + d));
        
        // Random contribution levels (0 to 4)
        // Add more weight to higher counts for active github users
        let level = 0;
        let count = 0;
        
        if (mounted) {
          const rand = Math.random();
          if (rand > 0.85) {
            level = 4;
            count = Math.floor(Math.random() * 6) + 7;
          } else if (rand > 0.6) {
            level = 3;
            count = Math.floor(Math.random() * 4) + 4;
          } else if (rand > 0.35) {
            level = 2;
            count = Math.floor(Math.random() * 3) + 1;
          } else if (rand > 0.15) {
            level = 1;
            count = 1;
          }
        }
        
        weekData.push({
          level,
          count,
          date: mounted
            ? currentDate.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : "",
        });
      }
      grid.push(weekData);
    }
    return grid;
  }, [mounted, weeks]);

  // Color mapping based on contribution level (Tailwind v4 class names)
  const getCellColor = (level: number) => {
    switch (level) {
      case 0:
        return "bg-slate-900/60 border border-slate-950/40";
      case 1:
        return "bg-emerald-950 border border-emerald-900/30";
      case 2:
        return "bg-emerald-800/80 border border-emerald-700/30";
      case 3:
        return "bg-emerald-600/90 border border-emerald-500/20";
      case 4:
        return "bg-emerald-400 border border-emerald-300/10 shadow-[0_0_8px_rgba(52,211,153,0.3)]";
      default:
        return "bg-slate-900/60";
    }
  };

  return (
    <div className="rounded-2xl glass-card p-6 md:p-8">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white mb-2 flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-cyber-emerald" />
            Open Source Activity
          </h3>
          <p className="text-slate-400 text-sm">
            Mocked contributions calendar representing daily version control interactions.
          </p>
        </div>

        {/* Stats Summary cards */}
        <div className="flex flex-wrap gap-4 w-full lg:w-auto">
          <div className="flex-1 lg:flex-initial flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-900 min-w-[140px]">
            <Award className="w-5 h-5 text-cyber-blue" />
            <div>
              <div className="text-xs text-slate-500 font-mono">CONTRIBUTIONS</div>
              <div className="text-base font-bold text-white font-mono">1,482 Year</div>
            </div>
          </div>
          <div className="flex-1 lg:flex-initial flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-900 min-w-[140px]">
            <Flame className="w-5 h-5 text-cyber-pink" />
            <div>
              <div className="text-xs text-slate-500 font-mono">STREAK</div>
              <div className="text-base font-bold text-white font-mono">42 Days</div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid container with custom scroll bar for overflow */}
      <div className="relative w-full overflow-x-auto pb-4">
        {/* Tooltip display */}
        <div className="h-6 mb-2 text-xs font-mono text-center lg:text-left text-slate-400">
          {hoveredCell ? (
            <span className="inline-block px-3 py-1 rounded bg-slate-950 border border-slate-900 text-cyber-emerald">
              <strong>{hoveredCell.count}</strong> contributions on {hoveredCell.date}
            </span>
          ) : (
            <span className="text-slate-500">Hover over the blocks to see contributions</span>
          )}
        </div>

        {/* The Grid layout */}
        <div className="flex gap-[4px] min-w-[500px] justify-center lg:justify-start">
          {contributionGrid.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-[4px]">
              {week.map((day, dIdx) => (
                <motion.div
                  key={dIdx}
                  className={`w-[12px] h-[12px] rounded-[2px] cursor-crosshair transition-colors duration-200 ${getCellColor(
                    day.level
                  )}`}
                  onMouseEnter={() => setHoveredCell({ count: day.count, date: day.date })}
                  onMouseLeave={() => setHoveredCell(null)}
                  whileHover={{ scale: 1.3, zIndex: 10 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: (wIdx * 7 + dIdx) * 0.0015,
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-end items-center gap-2 mt-4 text-xs font-mono text-slate-500 pr-2">
          <span>Less</span>
          <div className="w-[10px] h-[10px] rounded-[2px] bg-slate-900" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-950" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-800" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-600" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-400 shadow-[0_0_4px_rgba(52,211,153,0.3)]" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
