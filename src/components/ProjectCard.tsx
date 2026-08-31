"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Activity, Leaf, Coffee } from "lucide-react";
import { GithubIcon } from "./Icons";

interface ProjectProps {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  iconType: "medical" | "tomato" | "food";
  gradient: string;
}

export default function ProjectCard({
  title,
  description,
  tags,
  githubUrl,
  liveUrl,
  iconType,
  gradient,
}: ProjectProps) {
  // Select icon based on type
  const renderIcon = () => {
    switch (iconType) {
      case "medical":
        return <Activity className="w-8 h-8 text-cyber-blue" />;
      case "tomato":
        return <Leaf className="w-8 h-8 text-cyber-emerald" />;
      case "food":
        return <Coffee className="w-8 h-8 text-cyber-pink" />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col h-full rounded-2xl glass-card overflow-hidden glass-card-hover"
    >
      {/* Decorative gradient header backdrop */}
      <div className={`absolute top-0 inset-x-0 h-2 bg-gradient-to-r ${gradient}`} />

      {/* Visual illustration box instead of image placeholder */}
      <div className="relative h-44 flex items-center justify-center bg-slate-950/80 border-b border-slate-900 overflow-hidden">
        {/* Dynamic backdrop grid */}
        <div className="absolute inset-0 cyber-grid opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
        
        {/* Glowing floating orb */}
        <div className={`absolute w-32 h-32 rounded-full filter blur-3xl opacity-20 group-hover:opacity-45 transition-opacity duration-500 bg-gradient-to-tr ${gradient}`} />

        {/* Dynamic scale/tilt graphic container */}
        <motion.div
          whileHover={{ scale: 1.15, rotate: 5 }}
          className="relative p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 shadow-inner group-hover:border-cyber-purple/20 transition-colors duration-300"
        >
          {renderIcon()}
        </motion.div>
      </div>

      {/* Project content details */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-cyber-blue transition-colors duration-300 mb-2">
          {title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-mono rounded bg-slate-950/60 border border-slate-900 text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-slate-900/60">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-slate-950 hover:bg-slate-900 border border-slate-900 hover:border-slate-800 text-slate-300 hover:text-white text-xs font-semibold font-mono tracking-wider transition-all duration-300"
          >
            <GithubIcon className="w-4 h-4" />
            GITHUB
          </a>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-gradient-to-r from-cyber-purple to-cyber-blue text-white text-xs font-semibold font-mono tracking-wider hover:shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all duration-300"
          >
            <ExternalLink className="w-4 h-4" />
            LIVE DEMO
          </a>
        </div>
      </div>
    </motion.div>
  );
}
