"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import {
    User,
    Briefcase,
    Mail,
    MessageSquare,
    Code2,
    Users,
    Bot,
    Zap,
    ShieldAlert
} from "lucide-react";

function ContactForm() {
    const searchParams = useSearchParams();

    // 1. Capture Data from URL
    const defaultName = searchParams.get("name") || "";
    const defaultPurpose = searchParams.get("purpose") || "";

    // 2. Dynamic Configuration Logic
    const formConfig = useMemo(() => {
        const p = defaultPurpose.toLowerCase();

        // SCENARIO 1: HIRING / CAREERS
        if (p.includes("job") || p.includes("hiring") || p.includes("apply") || p.includes("career")) {
            return {
                themeColor: "from-purple-600 to-pink-600",
                icon: Users,
                title: "Join the Elite",
                desc: "Submit your credentials. We are looking for top 1% engineering talent.",
                fields: {
                    input3: { label: "Position / Role", placeholder: "e.g. Senior Full Stack Engineer", icon: Briefcase },
                    input4: { label: "Cover Letter & Portfolio", placeholder: "Paste your GitHub/LinkedIn links and tell us why you fit..." },
                },
                btnText: "Submit Application"
            };
        }

        // SCENARIO 2: TECHNICAL SUPPORT
        if (p.includes("support") || p.includes("help") || p.includes("error")) {
            return {
                themeColor: "from-red-600 to-orange-600",
                icon: ShieldAlert,
                title: "System Diagnostics",
                desc: "Describe the anomaly. Our reliability engineers will analyze the logs.",
                fields: {
                    input3: { label: "System ID / Error Code", placeholder: "e.g. ERR_503 or Project #1290", icon: Bot },
                    input4: { label: "Incident Report", placeholder: "Describe the steps to reproduce the issue..." },
                },
                btnText: "Open Support Ticket"
            };
        }

        // SCENARIO 3: PROJECT / DEVELOPMENT (Default)
        return {
            themeColor: "from-blue-600 to-indigo-600",
            icon: Code2,
            title: "Architect Your Vision",
            desc: "Our engineering team is ready to build your scalable ecosystem.",
            fields: {
                input3: { label: "Project Type", placeholder: "e.g. SaaS Platform, CRM, Mobile App", icon: Zap },
                input4: { label: "Project Requirements", placeholder: "Describe your technical requirements and business goals..." },
            },
            btnText: "Initialize Project"
        };
    }, [defaultPurpose]);

    const IconComponent = formConfig.icon;
    const Field3Icon = formConfig.fields.input3.icon;

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-24 relative overflow-hidden">

            {/* Background Decoration */}
            <div className={`absolute top-0 left-0 w-full h-96 bg-linear-to-b ${formConfig.themeColor} opacity-5 pointer-events-none`} />

            <div className="relative z-10 max-w-xl w-full bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">

                {/* DYNAMIC HEADER */}
                <div className="text-center mb-10">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gray-50 text-gray-800 mb-6 shadow-sm border border-gray-100`}>
                        <IconComponent size={32} />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">
                        {formConfig.title}
                    </h1>
                    <p className="text-gray-500 max-w-sm mx-auto">
                        {formConfig.desc}
                    </p>
                </div>

                <form className="space-y-6">
                    {/* INPUT 1: NAME (Always the same) */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">
                            Identity
                        </label>
                        <div className="relative group">
                            <User className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                            <input
                                type="text"
                                defaultValue={defaultName}
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium text-gray-800"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>

                    {/* INPUT 2: EMAIL (Always the same) */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">
                            Communication Channel
                        </label>
                        <div className="relative group">
                            <Mail className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                            <input
                                type="email"
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium text-gray-800"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>

                    {/* INPUT 3: DYNAMIC (Role / Error Code / Project Type) */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">
                            {formConfig.fields.input3.label}
                        </label>
                        <div className="relative group">
                            <Field3Icon className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                            <input
                                type="text"
                                defaultValue={defaultPurpose}
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium text-gray-800"
                                placeholder={formConfig.fields.input3.placeholder}
                            />
                        </div>
                    </div>

                    {/* INPUT 4: DYNAMIC (Message / Portfolio / Incident) */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">
                            {formConfig.fields.input4.label}
                        </label>
                        <div className="relative group">
                            <MessageSquare className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                            <textarea
                                rows={4}
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none font-medium text-gray-800"
                                placeholder={formConfig.fields.input4.placeholder}
                            />
                        </div>
                    </div>

                    {/* SUBMIT BUTTON */}
                    <button className={`w-full py-4 bg-linear-to-r ${formConfig.themeColor} text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2`}>
                        {formConfig.btnText}
                    </button>

                </form>
            </div>
        </div>
    );
}

// Wrap in Suspense to handle searchParams safely
export default function FormPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    <p className="text-gray-500 font-mono text-sm">Loading Interface...</p>
                </div>
            </div>
        }>
            <ContactForm />
        </Suspense>
    );
}