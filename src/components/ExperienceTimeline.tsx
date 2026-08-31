"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

interface TimelineItemProps {
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
  gradient: string;
  index: number;
}

const EXPERIENCES: TimelineItemProps[] = [
  {
    role: "AI Industry-Oriented Course Trainee",
    company: "Nirmaan, Redington & Microsoft",
    location: "Remote / India",
    duration: "Feb 2026 – Present",
    description: [
      "Participating in an industry-oriented AI training program focused on Artificial Intelligence, Machine Learning, and Generative AI technologies.",
      "Gaining hands-on experience in data analysis, model development, prompt engineering, and real-world AI applications through practical projects and mentorship from industry experts."
    ],
    gradient: "from-cyber-blue to-cyber-purple",
    index: 0,
  },
  {
    role: "AI/ML Intern",
    company: "Central Tool Room & Training Centre (CTTC)",
    location: "India",
    duration: "Jun 2025",
    description: [
      "Worked on data preprocessing and exploratory data analysis (EDA).",
      "Built and evaluated classification models using scikit-learn with feature scaling, cross-validation, and performance metrics such as accuracy, precision, recall, and confusion matrix."
    ],
    gradient: "from-cyber-purple to-cyber-pink",
    index: 1,
  },
  {
    role: "Java Intern",
    company: "Central Tool Room & Training Centre (CTTC)",
    location: "India",
    duration: "September 2024",
    description: [
      "Developed Java-based applications using object-oriented programming principles.",
      "Worked on backend logic, debugging, and writing efficient, modular code while gaining exposure to real-world software development practices."
    ],
    gradient: "from-cyber-pink to-cyber-blue",
    index: 2,
  }
];

function TimelineCard({
  role,
  company,
  location,
  duration,
  description,
  gradient,
  index,
}: TimelineItemProps) {
  const isEven = index % 2 === 0;

  return (
    <div className={`relative flex flex-col md:flex-row items-stretch gap-8 mb-12 last:mb-0`}>
      {/* Left side spacer / Date for larger screens */}
      <div className={`hidden md:flex items-center justify-end w-1/2 text-right ${isEven ? "order-1" : "order-3"}`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -20 : 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-2 font-mono text-xs font-semibold text-cyber-blue bg-slate-950/80 border border-slate-900 px-4 py-2 rounded-full"
        >
          <Calendar className="w-3.5 h-3.5" />
          {duration}
        </motion.div>
      </div>

      {/* Middle vertical line node point */}
      <div className="absolute left-4 md:relative md:left-0 flex flex-col items-center z-10 order-2">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 15, delay: index * 0.1 }}
          className={`w-9 h-9 rounded-full bg-slate-950 border-2 border-slate-900 flex items-center justify-center`}
        >
          <div className={`w-3 h-3 rounded-full bg-gradient-to-tr ${gradient}`} />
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
          {/* Top glow border */}
          <div className={`absolute top-0 inset-x-0 h-[2px] rounded-t-2xl bg-gradient-to-r ${gradient}`} />

          <span className="md:hidden inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-cyber-blue bg-slate-950/80 border border-slate-900 px-2.5 py-1 rounded-full mb-3">
            <Calendar className="w-3 h-3" />
            {duration}
          </span>

          <h4 className="text-lg font-bold text-white group-hover:text-cyber-blue transition-colors duration-300">
            {role}
          </h4>
          
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-400 font-medium mt-1 mb-4">
            <span className="text-slate-200 font-semibold">{company}</span>
            <span className="hidden sm:inline text-slate-700">•</span>
            <span className="flex items-center gap-1 text-xs">
              <MapPin className="w-3 h-3 text-slate-500" />
              {location}
            </span>
          </div>

          <ul className="space-y-2.5 text-slate-400 text-sm">
            {description.map((bullet, bIdx) => (
              <li key={bIdx} className="flex items-start gap-2.5">
                <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-gradient-to-tr ${gradient}`} />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

export default function ExperienceTimeline() {
  return (
    <div className="relative max-w-4xl mx-auto px-4 md:px-0">
      {/* Background timeline connection bar */}
      <div className="absolute left-[34px] md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-slate-900 pointer-events-none -z-10" />

      <div className="flex flex-col">
        {EXPERIENCES.map((exp) => (
          <TimelineCard key={exp.index} {...exp} />
        ))}
      </div>
    </div>
  );
}
