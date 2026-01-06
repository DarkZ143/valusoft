/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
    Menu,
    X,
    ChevronDown,
    PhoneCall,
    Code,
    Layout,
    Database,
    Monitor,
    Palette,
    Search,
    Briefcase,
    FolderKanban,
} from "lucide-react";

const services = [
    { name: "App Development", icon: Code },
    { name: "Website Development", icon: Layout },
    { name: "CRM Development", icon: Database },
    { name: "CSM Development", icon: Database },
    { name: "Desktop Development", icon: Monitor },
    { name: "Graphic Design", icon: Palette },
    { name: "SEO", icon: Search },
];

const projects = [
    { name: "Client Projects", icon: Briefcase },
    { name: "Our Company Projects", icon: FolderKanban },
];

export default function Navbar() {
    const router = useRouter();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [projectsOpen, setProjectsOpen] = useState(false);

    const servicesRef = useRef<HTMLLIElement>(null);
    const projectsRef = useRef<HTMLLIElement>(null);

    // Close dropdowns on outside click
    useEffect(() => {
        const handler = (e: { target: any }) => {
            if (servicesRef.current && !servicesRef.current.contains(e.target)) {
                setServicesOpen(false);
            }
            if (projectsRef.current && !projectsRef.current.contains(e.target)) {
                setProjectsOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <>
            {/* NAVBAR */}
            <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <Image src="/icon.png" alt="ValuSoft Logo" width={32} height={32} onClick={() => router.push("/")} />
                        <span className="text-xl font-semibold text-gray-900">
                            ValuSoft
                        </span>
                    </div>

                    {/* DESKTOP MENU (Hidden on mobile/tab) */}
                    <ul className="hidden lg:flex items-center gap-10 font-medium text-gray-700">
                        {/* Home */}
                        <li className="relative cursor-pointer" onClick={() => router.push("/")}>
                            <motion.span
                                whileHover="hover"
                                className="inline-block"
                            >
                                Home
                                <motion.span
                                    initial={{ width: 0 }}
                                    variants={{ hover: { width: "100%" } }}
                                    className="absolute left-0 -bottom-1 h-0.5 bg-blue-600"
                                />
                            </motion.span>
                        </li>

                        {/* SERVICES (DESKTOP) */}
                        <li ref={servicesRef} className="relative">
                            <button
                                onClick={() => {
                                    setServicesOpen(!servicesOpen);
                                    setProjectsOpen(false);
                                }}
                                className="flex items-center gap-1 hover:text-blue-600"
                            >
                                Services <ChevronDown size={16} />
                            </button>

                            <AnimatePresence>
                                {servicesOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 12 }}
                                        className="absolute left-0 top-full mt-3 w-80 rounded-2xl bg-white shadow-2xl p-4 border border-gray-100"
                                    >
                                        {services.map((s) => (
                                            <div
                                                key={s.name}
                                                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors"
                                            >
                                                <s.icon
                                                    size={18}
                                                    className="text-blue-600"
                                                />
                                                {s.name}
                                            </div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </li>

                        {/* PROJECTS (DESKTOP) */}
                        <li ref={projectsRef} className="relative">
                            <button
                                onClick={() => {
                                    setProjectsOpen(!projectsOpen);
                                    setServicesOpen(false);
                                }}
                                className="flex items-center gap-1 hover:text-blue-600"
                            >
                                Projects <ChevronDown size={16} />
                            </button>

                            <AnimatePresence>
                                {projectsOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 12 }}
                                        className="absolute left-0 top-full mt-3 w-64 rounded-2xl bg-white shadow-2xl p-4 border border-gray-100"
                                    >
                                        {projects.map((p) => (
                                            <div
                                                key={p.name}
                                                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors"
                                            >
                                                <p.icon
                                                    size={18}
                                                    className="text-blue-600"
                                                />
                                                {p.name}
                                            </div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </li>

                        {/* About */}
                        <li className="relative cursor-pointer" onClick={() => router.push("/about-us")}>
                            <motion.span
                                whileHover="hover"
                                className="inline-block"
                            >
                                About Us
                                <motion.span
                                    initial={{ width: 0 }}
                                    variants={{ hover: { width: "100%" } }}
                                    className="absolute left-0 -bottom-1 h-0.5 bg-blue-600"
                                />
                            </motion.span>
                        </li>

                        {/* CTA */}
                        <button className="flex items-center gap-2 px-6 py-2 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg hover:scale-105 transition" onClick={() => router.push("/contact")}>
                            <PhoneCall size={16} />
                            Contact Us
                        </button>
                    </ul>

                    {/* MOBILE TOGGLE BUTTON */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden text-gray-700"
                    >
                        {mobileOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* --- NEW ADDITION: MOBILE MENU --- */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
                        >
                            <div className="flex flex-col p-6 space-y-4">
                                <a href="/" className="font-medium text-lg text-gray-800">Home</a>

                                {/* Mobile Services Dropdown */}
                                <div>
                                    <button
                                        onClick={() => setServicesOpen(!servicesOpen)}
                                        className="flex items-center justify-between w-full font-medium text-lg text-gray-800"
                                    >
                                        Services <ChevronDown size={16} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {servicesOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden ml-2 border-l-2 border-gray-100 pl-4 mt-2 space-y-3"
                                            >
                                                {services.map((s) => (
                                                    <div key={s.name} className="flex items-center gap-3 text-gray-600 py-1">
                                                        <s.icon size={16} className="text-blue-500" />
                                                        {s.name}
                                                    </div>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Mobile Projects Dropdown */}
                                <div>
                                    <button
                                        onClick={() => setProjectsOpen(!projectsOpen)}
                                        className="flex items-center justify-between w-full font-medium text-lg text-gray-800"
                                    >
                                        Projects <ChevronDown size={16} className={`transition-transform ${projectsOpen ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {projectsOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden ml-2 border-l-2 border-gray-100 pl-4 mt-2 space-y-3"
                                            >
                                                {projects.map((p) => (
                                                    <div key={p.name} className="flex items-center gap-3 text-gray-600 py-1">
                                                        <p.icon size={16} className="text-blue-500" />
                                                        {p.name}
                                                    </div>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                <a href="/about-us" className="font-medium text-lg text-gray-800">About Us</a>

                                <button className="w-full mt-4 flex justify-center items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white" onClick={() => router.push("/contatct")}>
                                    <PhoneCall size={18} />
                                    Contact Us
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </>
    );
}