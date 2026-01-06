/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import Image from "next/image";
import {
    Github,
    Linkedin,
    Twitter,
    Send,
    CheckCircle,
    AlertCircle,
    ArrowRight,
    Cpu,
    ShieldCheck,
    Globe
} from "lucide-react";

// --- DATA ---
const footerLinks = {
    solutions: [
        { name: "Enterprise Architecture", href: "#" },
        { name: "Cloud Migration", href: "#" },
        { name: "SaaS Development", href: "#" },
        { name: "AI Integration", href: "#" },
        { name: "Blockchain Security", href: "#" },
    ],
    company: [
        { name: "About ValuSoft", href: "#" },
        { name: "Leadership", href: "#" },
        { name: "Careers", href: "#", badge: "Hiring" },
        { name: "Press & News", href: "#" },
        { name: "Contact Sales", href: "#" },
    ],
    resources: [
        { name: "Documentation", href: "#" },
        { name: "API Reference", href: "#" },
        { name: "System Status", href: "#" },
        { name: "Case Studies", href: "#" },
    ]
};

const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
];

export default function Footer() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    // --- EMAILJS HANDLER ---
    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus("loading");

        try {
            // REPLACE THESE WITH YOUR ACTUAL EMAILJS KEYS
            // Create account at https://www.emailjs.com/
            await emailjs.send(
                "YOUR_SERVICE_ID",     // e.g., "service_xyz"
                "YOUR_TEMPLATE_ID",    // e.g., "template_abc"
                { user_email: email }, // Object matching your template variables
                "YOUR_PUBLIC_KEY"      // e.g., "user_123456"
            );
            setStatus("success");
            setEmail("");
            setTimeout(() => setStatus("idle"), 3000);
        } catch (error) {
            console.error(error);
            setStatus("error");
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    return (
        <footer className="relative bg-[#0a0a0a] text-gray-300 border-t border-gray-800 overflow-hidden">

            {/* --- TECH BACKGROUND EFFECT --- */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Radial Glow */}
                <div className="absolute -top-[20%] left-[20%] w-[60%] h-[60%] bg-blue-900/10 blur-[120px] rounded-full mix-blend-screen" />
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">

                {/* --- MAIN GRID --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

                    {/* COLUMN 1: BRANDING (4 Cols) */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="flex items-center gap-2">
                            <Image src="/icon.png" alt="ValuSoft Logo" width={32} height={32} />
                            <span className="text-2xl font-bold text-white tracking-tight">ValuSoft</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed max-w-sm">
                            Architecting the digital future with scalable, high-performance software ecosystems. We turn complexity into velocity.
                        </p>

                        {/* System Status Badge */}
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full w-fit">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <span className="text-xs font-mono font-medium text-green-400">System Operational</span>
                        </div>

                        {/* Social Icons */}
                        <div className="flex gap-4 pt-2">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 hover:text-white transition-all duration-300 group"
                                >
                                    <social.icon size={18} className="group-hover:scale-110 transition-transform" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* COLUMN 2: SOLUTIONS (2 Cols) */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                            <Cpu size={16} className="text-blue-500" /> Solutions
                        </h4>
                        <ul className="space-y-4">
                            {footerLinks.solutions.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="group flex items-center gap-2 text-sm hover:text-white transition-colors">
                                        <span className="w-0 group-hover:w-2 h-px bg-blue-500 transition-all duration-300" />
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* COLUMN 3: COMPANY (2 Cols) */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                            <Globe size={16} className="text-indigo-500" /> Company
                        </h4>
                        <ul className="space-y-4">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="group flex items-center gap-2 text-sm hover:text-white transition-colors">
                                        {link.name}
                                        {link.badge && (
                                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-blue-600 text-white rounded-md">
                                                {link.badge}
                                            </span>
                                        )}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* COLUMN 4: NEWSLETTER (4 Cols) */}
                    <div className="lg:col-span-4 bg-gray-900/50 rounded-2xl p-6 border border-gray-800 backdrop-blur-sm">
                        <h4 className="text-white font-semibold mb-2">Subscribe to the Mainframe</h4>
                        <p className="text-sm text-gray-400 mb-6">Get the latest on algorithm updates, security protocols, and tech news.</p>

                        <form onSubmit={handleSubscribe} className="relative">
                            <div className="relative flex items-center">
                                <input
                                    type="email"
                                    placeholder="dev@valusoft.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={status === "loading" || status === "success"}
                                    className="w-full bg-black border border-gray-700 text-white rounded-lg pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-600"
                                    required
                                />
                                <button
                                    type="submit"
                                    disabled={status === "loading" || status === "success"}
                                    className="absolute right-1.5 p-2 bg-blue-600 rounded-md text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    {status === "loading" ? (
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                        >
                                            <Cpu size={16} />
                                        </motion.div>
                                    ) : (
                                        <Send size={16} />
                                    )}
                                </button>
                            </div>

                            {/* Status Messages */}
                            <AnimatePresence>
                                {status === "success" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute top-full mt-2 left-0 flex items-center gap-2 text-green-400 text-sm font-medium"
                                    >
                                        <CheckCircle size={14} /> Subscribed successfully.
                                    </motion.div>
                                )}
                                {status === "error" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute top-full mt-2 left-0 flex items-center gap-2 text-red-400 text-sm font-medium"
                                    >
                                        <AlertCircle size={14} /> Connection failed. Try again.
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </form>
                    </div>
                </div>

                {/* --- BOTTOM BAR --- */}
                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} ValuSoft Inc. All logic reserved.
                    </div>

                    <div className="flex items-center gap-6 text-sm text-gray-500">
                        <a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-1">
                            <ShieldCheck size={14} /> Privacy Policy
                        </a>
                        <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-blue-400 transition-colors">Cookies</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}