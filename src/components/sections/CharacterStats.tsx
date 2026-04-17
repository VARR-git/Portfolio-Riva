"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, Sword, Zap, Shield, Target, Sparkles } from "lucide-react";

interface StatNodeProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  position: { top?: string; bottom?: string; left?: string; right?: string };
  pointerPath: string; // SVG path for the line
  alignment: "left" | "right";
}

const StatNode: React.FC<StatNodeProps> = ({ label, value, icon, position, pointerPath, alignment }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="absolute z-10"
      style={{ ...position }}
    >
      <div className={`flex flex-col ${alignment === "right" ? "items-end" : "items-start"}`}>
        <div className="bg-zinc-900/90 border border-zinc-700/50 p-3 rounded-lg backdrop-blur-xl shadow-[0_0_25px_rgba(0,0,0,0.8)] group hover:border-cyan-500/50 transition-all duration-300">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-cyan-400 group-hover:scale-110 transition-transform">{icon}</span>
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">{label}</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-black text-white leading-none tracking-tighter group-hover:text-cyan-400 transition-colors">{value}</span>
            <div className="w-20 h-1 bg-zinc-800 rounded-full overflow-hidden mb-1.5 border border-zinc-700/30">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${(value / 99) * 100}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
              />
            </div>
          </div>
        </div>
        
        {/* Pointer Line (SVG) */}
        <svg 
          className={`h-16 w-32 -mt-1`} 
          viewBox="0 0 128 64" 
          fill="none"
          style={{ transform: alignment === "right" ? "scaleX(-1)" : "none" }}
        >
          <motion.path
            d={pointerPath}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 2"
            className="text-cyan-500/30 group-hover:text-cyan-400/60 transition-colors duration-300"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
          <motion.circle
            cx="124"
            cy="60"
            r="3"
            className="fill-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          />
        </svg>
      </div>
    </motion.div>
  );
};

export default function CharacterStats() {
  const stats = [
    {
      label: "Intelligence",
      value: 85,
      icon: <Brain size={16} />,
      position: { top: "5%", left: "10%" },
      alignment: "left" as const,
      pointerPath: "M 10 10 L 80 10 L 120 50" // Points to head
    },
    {
      label: "Strength",
      value: 70,
      icon: <Sword size={16} />,
      position: { top: "15%", right: "10%" },
      alignment: "right" as const,
      pointerPath: "M 118 10 L 68 10 L 10 50" // Points to shoulder
    },
    {
        label: "Endurance",
        value: 92,
        icon: <Shield size={16} />,
        position: { top: "40%", left: "5%" },
        alignment: "left" as const,
        pointerPath: "M 10 10 L 80 10 L 124 35" // Points to chest
    },
    {
      label: "Agility",
      value: 78,
      icon: <Zap size={16} />,
      position: { bottom: "15%", right: "8%" },
      alignment: "right" as const,
      pointerPath: "M 118 10 L 50 10 L 10 40" // Points to legs
    },
    {
      label: "Skill",
      value: 88,
      icon: <Target size={16} />,
      position: { top: "50%", right: "5%" },
      alignment: "right" as const,
      pointerPath: "M 118 10 L 70 10 L 10 25" // Points to hands
    },
    {
        label: "Luck",
        value: 65,
        icon: <Sparkles size={16} />,
        position: { bottom: "10%", left: "10%" },
        alignment: "left" as const,
        pointerPath: "M 10 10 L 60 10 L 124 30" // Points to feet/general aura
    }
  ];

  const skills = [
    "Next.js", "React", "TypeScript", "Tailwind CSS", 
    "Framer Motion", "Node.js", "PostgreSQL", "Docker",
    "Prisma", "Redux", "GraphQL", "Python"
  ];

  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden py-20 flex flex-col items-center justify-center scanline-effect">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(circle, #444 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }} 
      />
      
      {/* Animated HUD Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
          <div className="w-[600px] h-[600px] border border-cyan-500/5 rounded-full animate-pulse" />
          <div className="absolute w-[800px] h-[800px] border border-cyan-500/5 rounded-full animate-[spin_120s_linear_infinite]" />
          <div className="absolute w-[1000px] h-[1000px] border-t border-b border-cyan-500/10 rounded-full animate-[spin_90s_linear_infinite_reverse]" />
      </div>

      <div className="container relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center justify-center gap-24">
        
        {/* Top Section (Character Area) */}
        <div className="relative w-full max-w-[600px] aspect-[3/4] flex items-center justify-center">
          {/* Character Container */}
          <div className="relative w-full h-full flex items-center justify-center group">
            {/* The "Glow" behind the character */}
            <div className="absolute inset-0 bg-cyan-500/5 blur-[120px] rounded-full scale-90 group-hover:scale-110 transition-transform duration-1000" />
            
            {/* Character Image Area */}
            <div className="relative w-full h-full z-10 flex items-center justify-center overflow-visible">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="relative h-full w-[90%] border-x border-cyan-500/10 bg-zinc-900/10 backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]"
              >
                 {/* This is where the user will put their image */}
                 <div className="w-full h-full relative flex items-end justify-center overflow-hidden rounded-lg">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                      alt="Character Profile" 
                      className="w-full h-full object-cover grayscale brightness-[0.7] group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 ease-in-out opacity-80"
                    />
                    
                    {/* Shadow Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
                    
                    {/* UI Borders on image */}
                    <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-cyan-500/40" />
                    <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-cyan-500/40" />
                    <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-cyan-500/40" />
                    <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-cyan-500/40" />
                 </div>
              </motion.div>
            </div>

            {/* Stat Nodes - Repositioned for larger container */}
            {stats.map((stat, i) => (
              <StatNode key={i} {...stat} />
            ))}
          </div>
        </div>

        {/* Bottom Section (Bio & Skills) */}
        <div className="w-full max-w-2xl z-10 flex flex-col items-center text-center">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-16 w-full"
            >
                {/* Profile Header */}
                <div className="space-y-4">
                    <div className="flex items-center justify-center gap-4 mb-4">
                        <span className="h-[1px] w-12 bg-cyan-500/50" />
                        <span className="text-cyan-500 text-xs font-black uppercase tracking-[0.5em]">System Analysis Complete</span>
                        <span className="h-[1px] w-12 bg-cyan-500/50" />
                    </div>
                    <h2 className="text-7xl md:text-8xl font-black uppercase tracking-tighter leading-none italic">
                        RIVA <span className="text-transparent stroke-text">DEV</span>
                    </h2>
                    <div className="flex items-center justify-center gap-6 pt-4">
                        <div className="flex flex-col items-center">
                            <span className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Experience</span>
                            <div className="bg-cyan-500/10 border border-cyan-500/30 px-4 py-1 text-xs font-bold text-cyan-400 uppercase tracking-widest">
                                LVL 24
                            </div>
                        </div>
                        <div className="w-[1px] h-10 bg-zinc-800" />
                        <div className="flex flex-col items-center">
                            <span className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Class</span>
                            <div className="text-white text-xs font-bold uppercase tracking-widest">
                                Fullstack Architect
                            </div>
                        </div>
                    </div>
                </div>

                {/* Skills Grid */}
                <div className="space-y-8">
                    <h3 className="text-zinc-400 text-[10px] font-bold uppercase tracking-[0.4em] flex items-center justify-center gap-4">
                        <div className="w-2 h-2 bg-cyan-500 rotate-45 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                        Inventory & Skills
                        <div className="w-2 h-2 bg-cyan-500 rotate-45 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                    </h3>
                    <div className="flex flex-wrap justify-center gap-3">
                        {skills.map((skill, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.05 }}
                                className="group flex items-center gap-3 px-4 py-2 bg-zinc-900/40 border border-zinc-800/80 rounded-sm hover:border-cyan-500/50 hover:bg-zinc-800/40 transition-all cursor-default"
                            >
                                <div className="w-1.5 h-1.5 bg-zinc-700 group-hover:bg-cyan-500 transition-colors rotate-45" />
                                <span className="text-xs font-medium text-zinc-400 group-hover:text-white transition-colors uppercase tracking-widest">{skill}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Bio & Actions */}
                <div className="pt-8 flex flex-col items-center gap-8 border-t border-zinc-900">
                    <p className="text-zinc-400 text-base leading-relaxed max-w-xl italic">
                        "Evolving through lines of code, mastering the stack, and building digital realms one commit at a time. Specializing in high-performance web architecture and immersive UI experiences."
                    </p>
                    <div className="flex gap-6 w-full max-w-md pt-4">
                        <a href="https://github.com/VARR-git" className="flex-1 relative group overflow-hidden px-8 py-5 bg-zinc-900 border border-zinc-700 text-xs uppercase tracking-[0.3em] font-black text-white transition-all hover:border-cyan-500 shadow-2xl">
                            <div className="absolute inset-0 bg-cyan-500 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                            <span className="relative z-10 group-hover:text-black transition-colors duration-300">Initiate Contact</span>
                        </a>
                        <button className="px-8 py-5 border border-zinc-800 hover:border-zinc-500 transition-colors group">
                            <Zap size={20} className="text-zinc-600 group-hover:text-cyan-500 transition-colors" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
