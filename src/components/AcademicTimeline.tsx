"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

interface AcademicItemProps {
  degree: string;
  field?: string;
  institution: string;
  location: string;
  duration: string;
  grade: string;
  gradient: string;
  index: number;
}

const ACADEMICS: AcademicItemProps[] = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science / Engineering",
    institution: "GIFT Autonomous (Gandhi Institute for Technology)",
    location: "Bhubaneswar, Odisha",
    duration: "4TH YEAR (CONTINUING)",
    grade: "CGPA: 8.5",
    gradient: "from-cyber-blue to-cyber-purple",
    index: 0,
  },
  {
    degree: "Higher Secondary Education (Class 12th - Science)",
    institution: "Rural Institute of Higher Studies (RIHS)",
    location: "Bhograi, Odisha",
    duration: "COMPLETED IN 2023",
    grade: "Percentage: 58%",
    gradient: "from-cyber-purple to-cyber-pink",
    index: 1,
  },
  {
    degree: "Secondary Education (Class 10th)",
    institution: "S.B.N Bajitpur",
    location: "Bhograi, Odisha",
    duration: "COMPLETED IN 2021",
    grade: "Percentage: 80%",
    gradient: "from-cyber-pink to-cyber-blue",
    index: 2,
  }
];

function AcademicCard({
  degree,
  field,
  institution,
  location,
  duration,
  grade,
  gradient,
  index,
}: AcademicItemProps) {
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex flex-col md:flex-row items-stretch gap-8 mb-12 last:mb-0">
      {/* Left side duration/year pill for large screens */}
      <div className={`hidden md:flex items-center justify-end w-1/2 text-right ${isEven ? "order-1" : "order-3"}`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -20 : 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-2 font-mono text-xs font-semibold text-cyber-blue bg-slate-950/80 border border-slate-900 px-4 py-2 rounded-full shadow-sm"
        >
          <Calendar className="w-3.5 h-3.5" />
          {duration}
        </motion.div>
      </div>

      {/* Center circle timeline node */}
      <div className="absolute left-4 md:relative md:left-0 flex flex-col items-center z-10 order-2">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 15, delay: index * 0.1 }}
          className="w-9 h-9 rounded-full bg-slate-950 border-2 border-slate-900 flex items-center justify-center shadow-lg"
        >
          <div className={`w-3.5 h-3.5 rounded-full bg-gradient-to-tr ${gradient}`} />
        </motion.div>
        <div className="w-[2px] h-full flex-grow bg-slate-900" />
      </div>

      {/* Right side content card */}
      <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? "order-3" : "order-1"}`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? 30 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="relative group p-6 rounded-2xl glass-card glass-card-hover"
        >
          {/* Accent border top */}
          <div className={`absolute top-0 inset-x-0 h-[2px] rounded-t-2xl bg-gradient-to-r ${gradient}`} />

          {/* Duration tag for mobile screens */}
          <span className="md:hidden inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-cyber-blue bg-slate-950/80 border border-slate-900 px-2.5 py-1 rounded-full mb-3">
            <Calendar className="w-3.5 h-3.5" />
            {duration}
          </span>

          {/* Academic Degree Title */}
          <h4 className="text-lg font-bold text-white group-hover:text-cyber-blue transition-colors duration-300">
            {degree}
          </h4>

          {/* Field of study if exists */}
          {field && (
            <p className="text-sm font-semibold text-cyber-blue/80 font-mono mt-1">
              {field}
            </p>
          )}

          {/* Institution details */}
          <div className="text-sm text-slate-300 font-semibold mt-2.5">
            {institution}
          </div>

          {/* Location details with map pin */}
          <div className="flex items-center gap-1 text-slate-400 text-xs mt-1 mb-5">
            <MapPin className="w-3.5 h-3.5 text-red-500" />
            <span>{location}</span>
          </div>

          {/* Grade pill badge */}
          <div className="inline-flex items-center bg-cyber-blue/10 border border-cyber-blue/30 px-3 py-1 rounded-full text-cyber-blue font-mono font-bold text-xs shadow-inner shadow-cyber-blue-glow">
            {grade}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function AcademicTimeline() {
  return (
    <div className="relative max-w-4xl mx-auto px-4 md:px-0">
      {/* Background timeline connection bar */}
      <div className="absolute left-[34px] md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-slate-900 pointer-events-none -z-10" />

      <div className="flex flex-col">
        {ACADEMICS.map((acad) => (
          <AcademicCard key={acad.index} {...acad} />
        ))}
      </div>
    </div>
  );
}
