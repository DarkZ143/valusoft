/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Globe,
  Zap,
  ShieldCheck,
  Terminal,
  Code2,
  Database
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

// --- COMPONENTS ---

// 1. Animated Background Blob
const BackgroundGradient = () => (
  <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px] animate-pulse" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 blur-[120px] animate-pulse delay-1000" />
    {/* Grid Pattern */}
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
    <div className="absolute inset-0 bg-grid-slate-900/[0.04] mask-[linear-gradient(to_bottom,transparent,black)]" />
  </div>
);

// 2. Typing Terminal Component (Live Action)
const CodeTerminal = () => {
  const [text, setText] = useState("");
  const fullText = `> Initializing ValuSoft Core...
> Loading modules: [Next.js, React, Electron]
> Optimizing for ultra-low latency...
> Status: SYSTEM READY.
> Deploying scalable architecture...`;

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-lg mx-auto bg-[#1e1e1e] rounded-xl shadow-2xl overflow-hidden border border-gray-700 font-mono text-sm">
      <div className="bg-[#2d2d2d] px-4 py-2 flex gap-2 items-center border-b border-gray-700">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-2 text-gray-400 text-xs">valusoft-server — zsh</span>
      </div>
      <div className="p-6 text-green-400 min-h-50">
        <pre className="whitespace-pre-wrap">{text}<span className="animate-pulse">_</span></pre>
      </div>
    </div>
  );
};

// 3. Feature Card
const FeatureCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="group relative p-8 bg-white/40 backdrop-blur-md border border-white/50 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
  >
    <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="relative z-10">
      <div className="w-12 h-12 bg-linear-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-110 transition-transform">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{desc}</p>
    </div>
  </motion.div>
);

export default function Home() {


  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 overflow-x-hidden selection:bg-blue-200">

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
        <BackgroundGradient />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              V 2.0 System Online
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-6">
              Engineering <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600">
                Digital Velocity.
              </span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              We don&apos;t just write code; we architect scalable digital ecosystems.
              From high-frequency trading algorithms to immersive web experiences,
              ValuSoft defines the edge of possibility.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 rounded-full bg-gray-900 text-white font-semibold hover:bg-gray-800 transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group">
                Start Project
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </button>
              <button className="px-8 py-4 rounded-full bg-white text-gray-900 border border-gray-200 font-semibold hover:bg-gray-50 transition shadow-sm hover:shadow-md">
                View Architecture
              </button>
            </div>
          </motion.div>

          {/* Right: Live Terminal Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Decorative background blur behind terminal */}
            <div className="absolute -inset-4 bg-linear-to-r from-blue-500 to-purple-600 rounded-xl opacity-30 blur-2xl" />
            <CodeTerminal />
          </motion.div>
        </div>
      </section>

      {/* --- TECH SCROLLER (MARQUEE) --- */}
      <section className="py-10 border-y border-gray-200 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
            Powered by Next-Gen Technologies
          </p>
        </div>

        {/* Marquee Container with Fading Edges */}
        <div
          className="group flex overflow-hidden p-2"
          // This mask creates the fading effect on left and right
          style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
        >
          {/* Loop 1 */}
          <div className="flex shrink-0 gap-16 pr-16 animate-marquee group-hover:[animation-play-state:paused]">
            {[
              "React Native",
              "Electron.js",
              "Next.js 15",
              "TypeScript",
              "Tailwind CSS",
              "Firebase",
              "Node.js",
              "GraphQL",
              "AWS Lambda",
              "Docker",
            ].map((tech, i) => (
              <span
                key={i}
                className="text-2xl font-bold text-gray-300 hover:text-blue-600 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Loop 2 (Duplicate for seamless effect) */}
          <div className="flex shrink-0 gap-16 pr-16 animate-marquee group-hover:[animation-play-state:paused]" aria-hidden="true">
            {[
              "React Native",
              "Electron.js",
              "Next.js 15",
              "TypeScript",
              "Tailwind CSS",
              "Firebase",
              "Node.js",
              "GraphQL",
              "AWS Lambda",
              "Docker",
            ].map((tech, i) => (
              <span
                key={i}
                className="text-2xl font-bold text-gray-300 hover:text-blue-600 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- BENTO GRID SERVICES --- */}
      <section className="py-32 relative bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Core Capabilities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our engineering philosophy revolves around modularity, speed, and security.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              delay={0}
              icon={Globe}
              title="Global Web Systems"
              desc="Developing high-availability web platforms using Next.js and Edge Computing for sub-millisecond load times."
            />
            <FeatureCard
              delay={0.1}
              icon={Code2}
              title="Cross-Platform Desktop"
              desc="Engineered using Electron.js to deliver native-like performance on Windows, macOS, and Linux from a single codebase."
            />
            <FeatureCard
              delay={0.2}
              icon={Zap}
              title="High-Perf Algorithms"
              desc="Optimized logic layers ensuring your application handles complex data processing without UI thread blocking."
            />
            <FeatureCard
              delay={0.3}
              icon={Database}
              title="Scalable Database Arch"
              desc="Implementing sharding and replication strategies with SQL/NoSQL solutions for infinite horizontal scaling."
            />
            <FeatureCard
              delay={0.4}
              icon={ShieldCheck}
              title="Enterprise Security"
              desc="Banking-grade encryption protocols and automated penetration testing integration for data integrity."
            />
            <FeatureCard
              delay={0.5}
              icon={Cpu}
              title="IoT & Hardware Links"
              desc="Bridging the gap between software and physical hardware through optimized serial communication protocols."
            />
          </div>
        </div>
      </section>

      {/* --- LIVE ACTION CTA SECTION --- */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gray-900 clip-path-slant" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
              Ready to compile your vision?
            </h2>
            <p className="text-blue-200 text-xl mb-12 max-w-2xl mx-auto">
              Stop dealing with legacy code. Upgrade to a modern, scalable technical stack designed for the future.
            </p>

            <button className="px-10 py-5 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-2xl text-lg font-bold shadow-2xl hover:shadow-blue-500/50 hover:scale-105 transition-all">
              Initialize Collaboration
            </button>
          </motion.div>
        </div>
      </section>

    </main>
  );
}