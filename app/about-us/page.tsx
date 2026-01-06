"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
    ChevronDown,
    ChevronUp,
    MapPin,
    ArrowRight,
    Zap,
    Code2,
    Coffee,
    Globe
} from "lucide-react";
import Image from "next/image";

// --- DATA ---
const founders = [
    {
        name: "Rahul Bhardwaj",
        role: "Co-Founder & Software Engineer",
        desc: "Visionary architect driving the core technical strategy and innovation at ValuSoft.",
        // Replace with real image path e.g., "/team/rahul.jpg"
        image: "/hirdynash.webp"
    },
    {
        name: "Hirdyansh Singh",
        role: "Co-Founder & Software Engineer",
        desc: "Leading engineering execution and scaling reliable software ecosystems.",
        image: "/hirdynash.webp"
    },
];

const teamMembers = [
    { name: "Rachit Rathore", role: "Front End Developer" },
    { name: "Sashank Awasthi", role: "Backend Developer" },
    { name: "Moon Ray", role: "Graphic Designer" },
    { name: "Aman Srivastava", role: "AI/ML Engineer" },
    { name: "Kashish Singh", role: "Finance Manager" },
    { name: "Vishal Singh", role: "Full Stack Developer" },
    { name: "Hassan Zafar", role: "Flutter Developer" },
    { name: "Ansal Bhardwaj", role: "Relationship Manager" },
    { name: "Rahul Kumar", role: "Game Developer" },
    { name: "Abhijit Bhargav", role: "System Architect" },
    { name: "Anisha Yadav", role: "Front End Developer" },
    { name: "Vishal Gupta", role: "Software Engineer" },
];

const cultureImages = [
    { title: "Collaborative Spaces", color: "bg-blue-100" },
    { title: "High-End Workstations", color: "bg-indigo-100" },
    { title: "Gaming & Leisure", color: "bg-purple-100" },
];

export default function AboutUs() {
    const [isTeamExpanded, setIsTeamExpanded] = useState(false);

    return (
        <main className="min-h-screen bg-gray-50 overflow-x-hidden">

            {/* --- HERO SECTION --- */}
            <section className="relative pt-32 pb-20 px-6 overflow-hidden bg-gray-900 text-white">
                {/* Abstract Background */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-600/30 blur-[100px] rounded-full mix-blend-screen" />
                    <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-indigo-600/30 blur-[100px] rounded-full mix-blend-screen" />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-semibold mb-6 backdrop-blur-md">
                            <Globe size={14} /> Global Tech Leaders
                        </div>
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
                            We Are <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-400">ValuSoft.</span>
                        </h1>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                            A collective of engineers, architects, and designers tailored to build the next generation of digital infrastructure. We don&apos;t just write code; we define the future.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* --- FOUNDERS SECTION --- */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Leadership Core</h2>
                    <p className="text-gray-500">The visionaries behind the code.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {founders.map((founder, index) => (
                        <motion.div
                            key={founder.name}
                            initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="group relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2"
                        >
                            <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-blue-600 to-indigo-600 rounded-t-3xl" />
                            <div className="flex flex-col md:flex-row items-center gap-6">
                                <div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0">
                                    <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-indigo-500 rounded-full blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
                                    <Image
                                        src={founder.image}
                                        alt={founder.name}
                                        className="relative w-full h-full rounded-full object-cover border-4 border-white shadow-md"
                                        fill
                                    />
                                </div>
                                <div className="text-center md:text-left">
                                    <h3 className="text-2xl font-bold text-gray-900">{founder.name}</h3>
                                    <p className="text-blue-600 font-medium mb-3">{founder.role}</p>
                                    <p className="text-gray-500 text-sm leading-relaxed">{founder.desc}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* --- EXPANDABLE TEAM SECTION --- */}
            <section className="py-16 px-6 bg-white border-y border-gray-100">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900">The Engineering Squad</h2>
                        <p className="text-gray-500 mt-2">Powered by passion, driven by logic.</p>
                    </div>

                    {/* Always visible Top 4 (Preview) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                        {teamMembers.slice(0, 4).map((member, i) => (
                            <TeamCard key={i} member={member} />
                        ))}
                    </div>

                    {/* Expandable Rest */}
                    <AnimatePresence>
                        {isTeamExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6">
                                    {teamMembers.slice(4).map((member, i) => (
                                        <TeamCard key={i + 4} member={member} />
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Toggle Button */}
                    <div className="mt-10 flex justify-center">
                        <button
                            onClick={() => setIsTeamExpanded(!isTeamExpanded)}
                            className="flex items-center gap-2 px-8 py-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold transition-all group"
                        >
                            {isTeamExpanded ? "Collapse Team" : "Meet the Whole Team"}
                            {isTeamExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                    </div>
                </div>
            </section>

            {/* --- WORK ENVIRONMENT --- */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-2 text-blue-600 font-bold mb-4">
                            <Zap size={20} />
                            <span>Our Culture</span>
                        </div>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6">
                            Innovation Lives Here.
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">
                            We believe that great software is born in great environments.
                            At ValuSoft, we foster a flexible, high-energy atmosphere where creativity meets logic.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-700">
                                <div className="p-2 bg-green-100 text-green-600 rounded-lg"><Code2 size={18} /></div>
                                <span>Latest Tech Stack Access</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-700">
                                <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><Coffee size={18} /></div>
                                <span>Flexible Work Hours & Hybrid Model</span>
                            </li>
                        </ul>
                    </motion.div>

                    {/* Right: Abstract Gallery (Placeholders) */}
                    <div className="grid grid-cols-2 gap-4">
                        {cultureImages.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className={`${idx === 0 ? "col-span-2 aspect-video" : "aspect-square"} rounded-2xl ${item.color} flex flex-col items-center justify-center p-4 text-center hover:scale-[1.02] transition-transform cursor-default shadow-sm border border-black/5`}
                            >
                                {/* You can replace these divs with <Image /> tags */}
                                <span className="font-bold text-gray-800/50 text-xl">{item.title}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- LOCATION CTA --- */}
            <section className="bg-linear-to-r from-blue-900 to-indigo-900 py-20 px-6 text-center relative overflow-hidden">
                {/* Background Grid */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[40px_40px]"></div>

                <div className="relative z-10 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Come Visit Our HQ
                    </h2>
                    <p className="text-blue-100 text-lg mb-8">
                        Want to see the magic in person? We are located in the heart of Lucknow.
                        Let&apos;s discuss your next big project over coffee.
                    </p>

                    <Link href="/contact">
                        <button className="px-8 py-4 bg-white text-blue-900 font-bold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2 mx-auto">
                            <MapPin size={20} />
                            Get Directions & Contact Us
                            <ArrowRight size={20} />
                        </button>
                    </Link>
                </div>
            </section>

        </main>
    );
}

// Helper Component for Team Cards
function TeamCard({ member }: { member: { name: string; role: string } }) {
    // Generate a consistent avatar based on name
    const avatarUrl = `https://api.dicebear.com/7.x/initials/svg?seed=${member.name}&backgroundColor=e2e8f0&textColor=1e293b`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-lg transition-all text-center group"
        >
            <div className="w-20 h-20 mb-4 rounded-full overflow-hidden border-2 border-white shadow-sm group-hover:scale-110 transition-transform">
                <Image src="/hirdyansh.webp" alt={member.name} className="w-full h-full object-cover" fill />
            </div>
            <h4 className="font-bold text-gray-900 text-lg">{member.name}</h4>
            <p className="text-sm text-blue-600 font-medium">{member.role}</p>
        </motion.div>
    );
}