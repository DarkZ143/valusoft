/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
    MessageCircle,
    Bot,
    X,
    MessageSquareText,
    Send,
    User,
    Briefcase,
    Code2,
    Users
} from "lucide-react";

// --- CHAT OPTIONS ---
const chatOptions = [
    { id: "dev", label: "Start a Project", icon: Code2 },
    { id: "hiring", label: "Apply for Job", icon: Users },
    { id: "support", label: "Technical Support", icon: Bot },
    { id: "other", label: "General Inquiry", icon: Briefcase },
];

export default function FloatingSupport() {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [isChatActive, setIsChatActive] = useState(false);

    // Chat State
    const [step, setStep] = useState<"name" | "purpose">("name");
    const [name, setName] = useState("");
    const [messages, setMessages] = useState<{ text: string; sender: "bot" | "user" }[]>([
        { text: "System Online. Initializing ValuSoft Assistant...", sender: "bot" },
        { text: "May I know your name?", sender: "bot" }
    ]);
    const [inputVal, setInputVal] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isChatActive]);

    // Handle "Enter Name"
    const handleNameSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!inputVal.trim()) return;

        // 1. Add User Message
        const userName = inputVal.trim();
        setMessages((prev) => [...prev, { text: userName, sender: "user" }]);
        setName(userName);
        setInputVal("");

        // 2. Add Bot Response (Delayed)
        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                { text: `Welcome, ${userName}. access_level: granted.`, sender: "bot" },
                { text: "Select your primary directive:", sender: "bot" }
            ]);
            setStep("purpose");
        }, 800);
    };

    // Handle "Option Click"
    const handleOptionSelect = (optionLabel: string) => {
        // 1. Add Selection to Chat
        setMessages((prev) => [...prev, { text: `Selected: ${optionLabel}`, sender: "user" }]);

        // 2. Bot Final Response & Redirect
        setTimeout(() => {
            setMessages((prev) => [...prev, { text: "Redirecting to secure form terminal...", sender: "bot" }]);

            // 3. ACTUAL REDIRECT (Wait 1.5s for effect)
            setTimeout(() => {
                // Redirects to /contact with name & purpose in URL for pre-filling
                router.push(`/FormPage?name=${encodeURIComponent(name)}&purpose=${encodeURIComponent(optionLabel)}`);
                // Reset Chat
                setIsOpen(false);
                setIsChatActive(false);
                setStep("name");
                setName("");
                setMessages([{ text: "System Online. Initializing ValuSoft Assistant...", sender: "bot" }, { text: "May I know your name?", sender: "bot" }]);
            }, 1500);
        }, 600);
    };

    // Whatsapp Config
    const whatsappNumber = "1234567890";
    const whatsappMessage = "Hello ValuSoft, I need assistance.";

    return (
        <div className="fixed bottom-6 right-6 z-100 flex flex-col items-end gap-4 font-sans">

            {/* --- MAIN CHAT WINDOW --- */}
            <AnimatePresence>
                {isChatActive && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="w-87.5 md:w-100 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                        style={{ height: "500px" }}
                    >
                        {/* Header */}
                        <div className="bg-gray-800 p-4 border-b border-gray-700 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                <span className="text-white font-mono text-sm font-bold">VS_ASSISTANT_V2</span>
                            </div>
                            <button
                                onClick={() => setIsChatActive(false)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/50 scrollbar-hide">
                            {messages.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: msg.sender === "bot" ? -10 : 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-lg text-sm leading-relaxed ${msg.sender === "user"
                                            ? "bg-blue-600 text-white rounded-br-none"
                                            : "bg-gray-800 text-gray-200 border border-gray-700 rounded-bl-none font-mono"
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </motion.div>
                            ))}

                            {/* Options Grid (Only show when asking for purpose) */}
                            {step === "purpose" && messages.length > 2 && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="grid grid-cols-2 gap-2 mt-2"
                                >
                                    {chatOptions.map((opt) => (
                                        <button
                                            key={opt.id}
                                            onClick={() => handleOptionSelect(opt.label)}
                                            className="flex flex-col items-center justify-center gap-2 p-3 bg-gray-800 border border-gray-700 hover:border-blue-500 hover:bg-gray-750 rounded-xl transition-all group"
                                        >
                                            <opt.icon size={20} className="text-blue-400 group-hover:text-blue-300" />
                                            <span className="text-xs text-gray-300 font-medium">{opt.label}</span>
                                        </button>
                                    ))}
                                </motion.div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area (Only for Name step) */}
                        {step === "name" && (
                            <form onSubmit={handleNameSubmit} className="p-3 bg-gray-800 border-t border-gray-700 flex gap-2">
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Enter your name..."
                                    value={inputVal}
                                    onChange={(e) => setInputVal(e.target.value)}
                                    className="flex-1 bg-gray-900 border border-gray-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                                />
                                <button
                                    type="submit"
                                    className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
                                >
                                    <Send size={18} />
                                </button>
                            </form>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>


            {/* --- EXPANDABLE SPEED DIAL (Hidden if chat is active) --- */}
            <AnimatePresence>
                {isOpen && !isChatActive && (
                    <div className="flex flex-col items-end gap-3">

                        {/* CHATBOT BUTTON */}
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8, x: 20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.8, x: 20 }}
                            transition={{ delay: 0.1 }}
                            onClick={() => {
                                setIsOpen(false);
                                setIsChatActive(true);
                            }}
                            className="group flex items-center gap-3 pl-4 pr-2 py-2 rounded-full bg-white shadow-xl border border-blue-100 hover:scale-105 transition-transform"
                        >
                            <span className="text-sm font-bold text-gray-700 group-hover:text-blue-600 transition-colors">
                                AI Assistant
                            </span>
                            <div className="w-10 h-10 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
                                <Bot size={20} />
                            </div>
                        </motion.button>

                        {/* WHATSAPP BUTTON */}
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8, x: 20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.8, x: 20 }}
                            onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, "_blank")}
                            className="group flex items-center gap-3 pl-4 pr-2 py-2 rounded-full bg-white shadow-xl border border-green-100 hover:scale-105 transition-transform"
                        >
                            <span className="text-sm font-bold text-gray-700 group-hover:text-green-600 transition-colors">
                                WhatsApp
                            </span>
                            <div className="w-10 h-10 rounded-full bg-linear-to-br from-green-400 to-green-600 flex items-center justify-center text-white shadow-lg">
                                <MessageCircle size={20} />
                            </div>
                        </motion.button>

                    </div>
                )}
            </AnimatePresence>

            {/* --- MAIN TOGGLE BUTTON (Hidden if Chat is Active) --- */}
            {!isChatActive && (
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`relative w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 ${isOpen ? "bg-gray-900 rotate-90" : "bg-linear-to-r from-blue-600 to-indigo-600"
                        }`}
                >
                    {!isOpen && (
                        <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-20 animate-ping"></span>
                    )}

                    {isOpen ? <X size={24} /> : <MessageSquareText size={24} />}
                </button>
            )}

        </div>
    );
}