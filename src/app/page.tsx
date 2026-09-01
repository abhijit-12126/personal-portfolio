"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Mail,
  Brain,
  Code2,
  Database,
  Briefcase,
  GraduationCap,
  Award,
  ChevronRight,
  MapPin,
  ExternalLink,
  Cpu,
  X,
  Eye,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero3D from "@/components/Hero3D";
import ProjectCard from "@/components/ProjectCard";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ContactForm from "@/components/ContactForm";
import Saturn3D from "@/components/Saturn3D";
import GlobalBackground3D from "@/components/GlobalBackground3D";
import AcademicTimeline from "@/components/AcademicTimeline";
import HeroRoleBadge from "@/components/HeroRoleBadge";

// SKILLS DATA
const SKILLS_CATEGORIES = [
  {
    title: "AI / Machine Learning",
    icon: <Brain className="w-5 h-5 text-cyber-purple" />,
    skills: [
      { name: "Machine Learning", level: "90%" },
      { name: "TensorFlow", level: "85%" },
      { name: "Python", level: "95%" },
      { name: "Pandas", level: "82%" },
      { name: "NumPy", level: "80%" },
      { name: "Keras", level: "72%" },
      { name: "Computer Vision", level: "75%" },
      { name: "Natural Language Processing", level: "78%" },
      { name: "Generative AI", level: "80%" },
    ],
  },
  {
    title: "Frontend Engineering",
    icon: <Code2 className="w-5 h-5 text-cyber-blue" />,
    skills: [
      { name: "React.js", level: "90%" },
      { name: "Next.js", level: "88%" },
      { name: "TypeScript", level: "85%" },
      { name: "JavaScript", level: "92%" },
    ],
  },
  {
    title: "Backend & Databases",
    icon: <Database className="w-5 h-5 text-cyber-pink" />,
    skills: [
      { name: "Node.js", level: "85%" },
      { name: "MongoDB", level: "80%" },
      { name: "MySQL", level: "85%" },
      { name: "Java", level: "80%" },
    ],
  },
  {
    title: "Developer Tools",
    icon: <Cpu className="w-5 h-5 text-cyber-emerald" />,
    skills: [
      { name: "Git & GitHub", level: "90%" },
    ],
  },
];

// PROJECTS DATA
const PROJECTS = [
  {
    title: "AI Medical Assistant",
    description:
      "An intelligent, conversational healthcare assistant utilizing Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG). It provides symptom checks, medical knowledge querying, and custom dietary and wellness recommendations with strict reference grounding.",
    tags: ["Python", "Next.js", "MongoDB", "RAG", "LLM APIs"],
    githubUrl: "https://github.com",
    liveUrl: "https://github.com",
    iconType: "medical" as const,
    gradient: "from-cyber-blue to-cyber-purple",
  },
  {
    title: "Tomato Leaf Disease Detection",
    description:
      "A deep learning computer vision system trained on convolutional neural networks (CNNs) using TensorFlow/Keras to identify 10 distinct tomato leaf diseases. Achieves 97.4% validation accuracy and outputs customized biochemical treatment remedies.",
    tags: ["Python", "TensorFlow", "CNN", "React", "Node.js"],
    githubUrl: "https://github.com",
    liveUrl: "https://github.com",
    iconType: "tomato" as const,
    gradient: "from-cyber-emerald to-cyber-blue",
  },
  {
    title: "Food Recommendation System",
    description:
      "A hybrid recommendation engine utilizing collaborative filtering and content-based filtering algorithms. Suggests personalized cooking recipes and dietary profiles by processing user preferences, allergen matrices, and nutritional properties.",
    tags: ["Python", "Machine Learning", "Scikit-Learn", "TypeScript", "MySQL"],
    githubUrl: "https://github.com",
    liveUrl: "https://github.com",
    iconType: "food" as const,
    gradient: "from-cyber-pink to-cyber-purple",
  },
];

// CERTIFICATIONS
const CERTIFICATIONS = [
  {
    name: "Deep Dive into Java",
    issuer: "Oracle Academy",
    date: "2025",
    id: "ORACLE-JAVA-2025",
    image: "/certificates/oracle-java.jpg",
  },
  {
    name: "AI & Machine Learning",
    issuer: "Central Tool Room & Training Centre (CTTC)",
    date: "2025",
    id: "CTTC-AIML-2025",
    image: "/certificates/cttc.png",
  },
  {
    name: "Core Java",
    issuer: "Central Tool Room & Training Centre (CTTC)",
    date: "2024",
    id: "CTTC-JAVA-2024",
    image: "/certificates/java.png",
  },
];

function getSkillLogo(name: string) {
  const normalized = name.toLowerCase().trim();
  switch (normalized) {
    case "python":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.95 2C6.46 2 6.53 4.38 6.53 4.38l.06 2.45h5.36V7.6H7.13C4.85 7.6 3 9.27 3 11.83c0 2.55 1.63 4.14 3.91 4.14h2.23V13.8c0-2.45 2.02-4.4 4.51-4.4h5.27s2.08-.06 2.08-5.32c0-5.26-2.14-5.28-2.14-5.28L11.95 2z" fill="#3776AB"/>
          <path d="M12.05 22c5.49 0 5.42-2.38 5.42-2.38l-.06-2.45H12.1v-.77h4.82C19.15 16.4 21 14.73 21 12.17c0-2.55-1.63-4.14-3.91-4.14h-2.23v2.17c0 2.45-2.02 4.4-4.51 4.4H5.08S3 14.66 3 19.92c0 5.26 2.14 5.28 2.14 5.28l6.91-.2z" fill="#FFD43B"/>
          <circle cx="9" cy="5.5" r="0.75" fill="#fff"/>
          <circle cx="15" cy="18.5" r="0.75" fill="#fff"/>
        </svg>
      );
    case "machine learning":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="5" r="2.5" fill="#7c3aed" />
          <circle cx="5" cy="12" r="2.5" fill="#7c3aed" />
          <circle cx="19" cy="12" r="2.5" fill="#7c3aed" />
          <circle cx="12" cy="19" r="2.5" fill="#7c3aed" />
          <line x1="12" y1="7.5" x2="12" y2="16.5" />
          <line x1="7.5" y1="12" x2="16.5" y2="12" />
          <line x1="6.8" y1="10.2" x2="10.2" y2="6.8" />
          <line x1="13.8" y1="6.8" x2="17.2" y2="10.2" />
          <line x1="6.8" y1="13.8" x2="10.2" y2="17.2" />
          <line x1="13.8" y1="17.2" x2="17.2" y2="13.8" />
        </svg>
      );
    case "tensorflow":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7.8v10.4L12 24l10-5.8V7.8L12 2zm-1.5 17.5V11h3v8.5h-3zm0-10.5V6h3v3h-3z" fill="#FF6F00"/>
        </svg>
      );
    case "pandas":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" fill="#150458"/>
        </svg>
      );
    case "numpy":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 18.2L5 15.8V8.2l7 4.1v7.9zm0-9.2L5 6.9l7-3.9 7 3.9-7 4.2zm7 5L12 19v-7.9l7-4.1v8.2z" fill="#013243"/>
        </svg>
      );
    case "keras":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="4" fill="#D00000"/>
          <path d="M7 6h3v5.2l4.8-5.2h3.7l-5.6 5.8 6.1 6.2h-3.7L10 11.9V18H7V6z" fill="#FFF"/>
        </svg>
      );
    case "computer vision":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
          <path d="M3 3h3v3M21 3h-3v3M3 21h3v-3M21 21h-3v-3" />
        </svg>
      );
    case "natural language processing":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#db2777" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "generative ai":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.3-6.3l-.7.7M6.7 17.3l-.7.7m12.6 0l-.7-.7M6.7 6.7l-.7-.7M10 8.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0z" />
          <path d="M12 8l1.5 2.5L16 12l-2.5 1.5L12 16l-1.5-2.5L8 12l2.5-1.5z" fill="#a78bfa" />
        </svg>
      );
    case "react.js":
    case "react":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="2" fill="#00d8ff"/>
          <ellipse rx="11" ry="4.2" cx="12" cy="12" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(30 12 12)"/>
          <ellipse rx="11" ry="4.2" cx="12" cy="12" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(90 12 12)"/>
          <ellipse rx="11" ry="4.2" cx="12" cy="12" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(150 12 12)"/>
        </svg>
      );
    case "next.js":
      return (
        <svg className="w-4 h-4 shrink-0 bg-black rounded-full p-0.5" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M64 0C28.66 0 0 28.66 0 64s28.66 64 64 64 64-28.66 64-64S99.34 0 64 0zm31.74 97.43L50.04 42.12v43.2H41.4V34.56h8.64l40.32 49.32V34.56h8.64v62.87h-3.26z" fill="#fff"/>
        </svg>
      );
    case "typescript":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" fill="#3178c6" rx="3"/>
          <text x="5" y="16" fill="white" fontSize="10" fontFamily="sans-serif" fontWeight="bold">TS</text>
        </svg>
      );
    case "javascript":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" fill="#f7df1e" rx="3"/>
          <text x="5" y="16" fill="#000" fontSize="10" fontFamily="sans-serif" fontWeight="bold">JS</text>
        </svg>
      );
    case "node.js":
    case "node":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#68a063" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" />
          <polyline points="12 22 12 12 22 8.5" />
          <polyline points="12 12 2 8.5" />
        </svg>
      );
    case "mongodb":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2s-5 4-5 9.5S12 22 12 22s5-4.5 5-10.5S12 2 12 2z" fill="#47A248"/>
          <path d="M12 2v20c0 0 3-4.5 3-10.5S12 2 12 2z" fill="#3F3F3F"/>
        </svg>
      );
    case "mysql":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#00758f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3"/>
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>
        </svg>
      );
    case "java":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#f89820" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
      );
    case "git & github":
    case "git":
    case "github":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      );
    default:
      return (
        <svg className="w-4 h-4 shrink-0 text-cyber-blue/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      );
  }
}

export default function Home() {
  const [activeCert, setActiveCert] = useState<typeof CERTIFICATIONS[0] | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <>
      <Navbar />
      <GlobalBackground3D />

      {/* Grid pattern backdrop across layout */}
      <div className="fixed inset-0 cyber-grid opacity-[0.07] pointer-events-none -z-20" />
      
      {/* Blurred colored background ambient orbs */}
      <div className="fixed top-1/4 left-1/4 w-[500px] h-[500px] radial-gradient-glow-1 opacity-20 pointer-events-none -z-25" />
      <div className="fixed bottom-1/4 right-1/4 w-[600px] h-[600px] radial-gradient-glow-2 opacity-15 pointer-events-none -z-25" />

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
      >
        <Hero3D />

        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-8 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-xs font-semibold font-mono tracking-wider text-cyber-blue mb-6 shadow-sm shadow-cyber-purple-glow"
            >
              <span className="w-2 h-2 rounded-full bg-cyber-blue glow-dot-blue animate-pulse" />
              AI/ML & FULL STACK DEVELOPER
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-none"
            >
              Hi, I’m{" "}
              <span className="bg-gradient-to-r from-white via-cyber-blue to-cyber-purple bg-clip-text text-transparent text-glow-purple">
                Abhijit Patra
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-400 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mb-10"
            >
              I build robust, intelligent applications at the intersection of{" "}
              <span className="text-white font-semibold">Artificial Intelligence</span> and{" "}
              <span className="text-white font-semibold">Modern Web Technologies</span>. Specializing in Deep Learning model training and full stack systems architecture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 py-3.5 px-8 rounded-full bg-gradient-to-r from-cyber-purple to-cyber-blue text-white font-bold tracking-wide hover:shadow-[0_0_25px_rgba(124,58,237,0.4)] transition-all duration-300 transform hover:-translate-y-0.5"
              >
                View Projects
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center py-3.5 px-8 rounded-full bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-bold tracking-wide transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Contact Me
              </a>
              <a
                href="/Abhijit_Patra_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-full border border-dashed border-slate-800 hover:border-cyber-blue text-xs font-semibold font-mono text-slate-400 hover:text-cyber-blue transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                RESUME.PDF
              </a>
            </motion.div>
          </div>

          {/* Hero Image column */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{
              type: "spring",
              stiffness: 70,
              damping: 15,
              delay: 0.1
            }}
            className="lg:col-span-4 flex flex-col justify-center items-center lg:items-end"
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-full lg:max-w-[340px] aspect-square rounded-full p-[3px] bg-gradient-to-tr from-cyber-purple via-cyber-blue to-cyber-pink shadow-[0_0_40px_rgba(124,58,237,0.3)] hover:shadow-[0_0_50px_rgba(6,182,212,0.5)] transition-all duration-500 group">
              {/* Outer rotating/glowing background effect */}
              <div className="absolute inset-[-4px] rounded-full bg-gradient-to-tr from-cyber-purple via-cyber-blue to-cyber-pink opacity-50 blur-md group-hover:opacity-75 transition-opacity duration-500 animate-pulse-slow -z-10" />
              
              {/* Image Container with overflow hidden */}
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-950 border border-slate-900">
                <Image
                  src="/profile.png"
                  alt="Abhijit Patra"
                  width={340}
                  height={340}
                  className="w-full h-full object-cover object-[center_35%] scale-110 group-hover:scale-115 transition-transform duration-500"
                  priority
                />
              </div>
            </div>

            {/* Dynamic Typewriter Role Badge under Photo */}
            <HeroRoleBadge />
          </motion.div>
        </div>

        {/* Scroll helper */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 font-mono text-[10px] tracking-widest pointer-events-none">
          <span>SCROLL</span>
          <div className="w-5 h-9 rounded-full border-2 border-slate-800 flex justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-1 h-2 rounded-full bg-cyber-blue"
            />
          </div>
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className="py-24 relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Saturn 3D Animation block */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center relative w-full">
            <div className="absolute -top-10 -left-10 w-72 h-72 radial-gradient-glow-1 opacity-20 pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-72 h-72 radial-gradient-glow-2 opacity-15 pointer-events-none" />
            <Saturn3D />
          </div>

          {/* Text block */}
          <div className="lg:col-span-7 order-2 lg:order-1 space-y-6">
            <div className="flex items-center gap-2 text-cyber-blue font-mono text-xs tracking-widest font-semibold uppercase">
              <span>01 // About Me</span>
              <div className="w-12 h-[1px] bg-cyber-blue/30" />
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              About Me
            </h2>
            <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
              AI/ML & Full Stack Developer
            </h3>
            
            <p className="text-slate-300 leading-relaxed text-base">
              I’m <span className="text-white font-semibold">Abhijit Patra</span>, a Computer Science Engineer specializing in <span className="text-cyber-blue font-semibold">Artificial Intelligence</span>. I build <span className="text-white font-semibold">AI-powered and full-stack applications</span> using Python, Machine Learning, React.js, FastAPI, Flask, SQL, and MongoDB. I enjoy turning real-world problems into scalable, user-friendly solutions.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 font-mono text-xs">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-900/60 shadow-sm shadow-cyber-purple-glow">
                <div className="text-cyber-purple font-bold text-lg mb-1">100%</div>
                <div className="text-slate-500 uppercase tracking-wider font-semibold">Commitment</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-900/60 shadow-sm shadow-cyber-blue-glow">
                <div className="text-cyber-blue font-bold text-lg mb-1">AI-Ready</div>
                <div className="text-slate-500 uppercase tracking-wider font-semibold">Architecture</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 relative max-w-7xl mx-auto px-6 md:px-12 my-12 overflow-hidden">
        <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
          <div className="flex items-center gap-2 text-cyber-purple font-mono text-xs tracking-widest font-semibold uppercase mb-3">
            <div className="w-6 h-[1px] bg-cyber-purple/30" />
            <span>02 // Technologies</span>
            <div className="w-6 h-[1px] bg-cyber-purple/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My Skills
          </h2>
          <p className="text-slate-400 text-sm mt-3">
            Proficiencies across core programming, deep learning, web platforms, and collaborative tools.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {SKILLS_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="p-7 rounded-[28px] bg-[#0c1020]/90 border border-slate-800/80 shadow-[0_12px_40px_rgba(0,0,0,0.5)] flex flex-col gap-6 relative group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  {cat.icon}
                </div>
                <h3 className="font-bold text-white text-base tracking-wide">
                  {cat.title}
                </h3>
              </div>

              {/* Progress items */}
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 font-semibold flex items-center gap-2">
                        {getSkillLogo(skill.name)}
                        {skill.name}
                      </span>
                      <span className="text-slate-500 font-mono">{skill.level}</span>
                    </div>
                    {/* Progress Track */}
                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: false }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        style={{ transformOrigin: "left", width: skill.level }}
                        className="h-full bg-gradient-to-r from-cyber-purple to-cyber-blue rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
          <div className="flex items-center gap-2 text-cyber-blue font-mono text-xs tracking-widest font-semibold uppercase mb-3">
            <div className="w-6 h-[1px] bg-cyber-blue/30" />
            <span>03 // Portfolio Showcase</span>
            <div className="w-6 h-[1px] bg-cyber-blue/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Recent Projects
          </h2>
          <p className="text-slate-400 text-sm mt-3">
            Demonstrated work implementing deep learning classifiers, NLP query agents, and hybrid algorithms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((proj) => (
            <ProjectCard key={proj.title} {...proj} />
          ))}
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
          <div className="flex items-center gap-2 text-cyber-purple font-mono text-xs tracking-widest font-semibold uppercase mb-3">
            <div className="w-6 h-[1px] bg-cyber-purple/30" />
            <span>04 // Industry Internship</span>
            <div className="w-6 h-[1px] bg-cyber-purple/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience
          </h2>
          <p className="text-slate-400 text-sm mt-3">
            Practical application of software architectures and machine learning systems in product environments.
          </p>
        </div>

        <ExperienceTimeline />
      </section>

      {/* ACADEMIC BACKGROUND SECTION */}
      <section id="education" className="py-24 relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
          <div className="flex items-center gap-2 text-cyber-blue font-mono text-xs tracking-widest font-semibold uppercase mb-3">
            <div className="w-6 h-[1px] bg-cyber-blue/30" />
            <span>05 // Education</span>
            <div className="w-6 h-[1px] bg-cyber-blue/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Academic <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">Background</span>
          </h2>
          <div className="w-24 h-[3px] bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full mt-4" />
        </div>

        <AcademicTimeline />
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section id="certifications" className="py-24 relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
          <div className="flex items-center gap-2 text-cyber-pink font-mono text-xs tracking-widest font-semibold uppercase mb-3">
            <div className="w-6 h-[1px] bg-cyber-pink/30" />
            <span>06 // Credentials Verified</span>
            <div className="w-6 h-[1px] bg-cyber-pink/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-2.5 justify-center">
            <Award className="w-8 h-8 text-cyber-pink" />
            Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.name}
              onClick={() => setActiveCert(cert)}
              className="group cursor-pointer rounded-2xl glass-card border border-slate-900/50 hover:border-cyber-pink/30 hover:shadow-[0_0_20px_rgba(236,72,153,0.15)] transition-all duration-300 overflow-hidden flex flex-col h-full"
            >
              {/* Image Preview Container */}
              <div className="relative aspect-[4/3] bg-slate-950 flex items-center justify-center overflow-hidden border-b border-slate-900/50">
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={cert.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  // Fallback interactive digital certificate layout
                  <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 flex flex-col justify-between relative group-hover:scale-102 transition-transform duration-500">
                    <div className="absolute inset-0 bg-cyber-pink/5 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]" />
                    <div className="flex justify-between items-start z-10">
                      <Award className="w-8 h-8 text-cyber-pink/60" />
                      <span className="text-[8px] font-mono text-slate-600 border border-slate-800/80 px-1.5 py-0.5 rounded">VERIFIED</span>
                    </div>
                    <div className="space-y-1.5 z-10">
                      <div className="text-[10px] font-mono text-cyber-blue/80 uppercase tracking-widest leading-none">{cert.issuer}</div>
                      <div className="text-xs font-bold text-white leading-tight line-clamp-2">{cert.name}</div>
                    </div>
                    <div className="flex justify-between items-center text-[8px] font-mono text-slate-500 z-10">
                      <span>{cert.date}</span>
                      <span>ID: {cert.id}</span>
                    </div>
                  </div>
                )}
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="px-4 py-2 rounded-full bg-cyber-pink/20 border border-cyber-pink/30 text-white text-xs font-semibold font-mono tracking-wider shadow-lg flex items-center gap-1.5">
                    <Eye className="w-4 h-4" /> VIEW CERTIFICATE
                  </div>
                </div>
              </div>

              {/* Info section */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-white text-base group-hover:text-cyber-pink transition-colors duration-300 line-clamp-1">
                    {cert.name}
                  </h4>
                  <div className="text-xs text-slate-400 mt-1 font-medium line-clamp-1">
                    {cert.issuer}
                  </div>
                </div>
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-900/50">
                  <span className="text-xs text-cyber-pink font-semibold">{cert.date}</span>
                  <span className="font-mono text-[9px] text-slate-500 bg-slate-950 border border-slate-900 px-2 py-0.5 rounded">
                    ID: {cert.id}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATION LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-slate-950 border border-slate-900 rounded-3xl overflow-hidden shadow-2xl cursor-default"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800/80 transition-colors shadow-lg"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Main Content */}
              <div className="flex flex-col md:flex-row min-h-[400px]">
                {/* Image Section */}
                <div className="flex-1 bg-slate-950/40 p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-900">
                  {activeCert.image ? (
                    <img
                      src={activeCert.image}
                      alt={activeCert.name}
                      className="max-h-[60vh] object-contain rounded-lg border border-slate-900/80 shadow-md"
                    />
                  ) : (
                    // Larger placeholder inside modal
                    <div className="w-full aspect-[4/3] max-w-md bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 rounded-xl p-8 flex flex-col justify-between border border-slate-800/50 shadow-inner relative">
                      <div className="absolute inset-0 bg-cyber-pink/5 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:20px_20px] rounded-xl" />
                      <div className="flex justify-between items-start z-10">
                        <Award className="w-12 h-12 text-cyber-pink" />
                        <span className="text-[10px] font-mono text-slate-500 border border-slate-800 px-2 py-1 rounded">SECURE VERIFIED</span>
                      </div>
                      <div className="space-y-3 z-10 my-8">
                        <div className="text-xs font-mono text-cyber-blue uppercase tracking-widest">{activeCert.issuer}</div>
                        <div className="text-xl font-bold text-white">{activeCert.name}</div>
                        <div className="text-sm text-slate-400">This is to certify the successful completion of training requirements.</div>
                      </div>
                      <div className="flex justify-between items-center text-xs font-mono text-slate-500 z-10 pt-4 border-t border-slate-900/60">
                        <span>Date: {activeCert.date}</span>
                        <span>Verification ID: {activeCert.id}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Details Section */}
                <div className="w-full md:w-80 p-6 md:p-8 flex flex-col justify-between bg-slate-950/80">
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-mono text-cyber-pink bg-cyber-pink/10 border border-cyber-pink/20 px-2 py-1 rounded-full uppercase tracking-wider font-semibold">
                        Credentials Verified
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white leading-snug">{activeCert.name}</h3>
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-slate-400">ISSUER</div>
                      <div className="text-sm text-white font-medium">{activeCert.issuer}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-slate-400">DATE ISSUED</div>
                      <div className="text-sm text-white font-medium">{activeCert.date}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-slate-400">CREDENTIAL ID</div>
                      <div className="text-sm font-mono text-slate-300 break-all">{activeCert.id}</div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-900">
                    <button
                      onClick={() => setActiveCert(null)}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold font-mono tracking-wider border border-slate-800 hover:border-slate-700 transition-colors"
                    >
                      CLOSE VIEW
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Info block */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-cyber-blue font-mono text-xs tracking-widest font-semibold uppercase">
              <span>07 // Get In Touch</span>
              <div className="w-12 h-[1px] bg-cyber-blue/30" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Let’s collaborate on something great.
            </h2>

            <p className="text-slate-400 leading-relaxed text-sm">
              I’m always open to talking about software engineering opportunities, AI integration consulting, or just discussing ML architectures. Feel free to shoot me a message!
            </p>

            <div className="space-y-4 pt-4">
              <a
                href="mailto:patraabhijit70698@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/80 border border-slate-900 hover:border-cyber-blue/30 group transition-all duration-300"
              >
                <div className="p-2.5 rounded-lg bg-cyber-blue/10 border border-cyber-blue/20 group-hover:bg-cyber-blue/20 transition-colors">
                  <Mail className="w-5 h-5 text-cyber-blue" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-mono">EMAIL ME DIRECTLY</div>
                  <div className="text-sm font-bold text-white font-sans mt-0.5">
                    patraabhijit70698@gmail.com
                  </div>
                </div>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/80 border border-slate-900 hover:border-cyber-purple/30 group transition-all duration-300"
              >
                <div className="p-2.5 rounded-lg bg-cyber-purple/10 border border-cyber-purple/20 group-hover:bg-cyber-purple/20 transition-colors">
                  <LinkedinIcon className="w-5 h-5 text-cyber-purple" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-mono">LINKEDIN PROFILE</div>
                  <div className="text-sm font-bold text-white font-sans mt-0.5">
                    linkedin.com/in/abhijit-patra
                  </div>
                </div>
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/80 border border-slate-900 hover:border-slate-800 group transition-all duration-300"
              >
                <div className="p-2.5 rounded-lg bg-slate-800/20 border border-slate-800/40 group-hover:bg-slate-800/40 transition-colors">
                  <GithubIcon className="w-5 h-5 text-slate-300" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-mono">GITHUB PROFILE</div>
                  <div className="text-sm font-bold text-white font-sans mt-0.5">
                    github.com/abhijit-patra
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Form block */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
