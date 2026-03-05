"use client";

import { motion } from "framer-motion";
import { ClipboardList, Map, TrendingUp } from "lucide-react";

const steps = [
    {
        number: "01",
        icon: ClipboardList,
        title: "Answer 6 Quick Questions",
        description:
            "Tell us your income, debts, savings, and goals. Takes under 3 minutes. No bank connection required.",
    },
    {
        number: "02",
        icon: Map,
        title: "Get Your Personal Roadmap",
        description:
            "We analyze your situation and generate a prioritized, step-by-step financial plan proven to work for people in your position.",
    },
    {
        number: "03",
        icon: TrendingUp,
        title: "Execute and Level Up",
        description:
            "Follow each step at your own pace. Track your progress, celebrate milestones, and watch your financial level climb.",
    },
];

export function HowItWorksSection() {
    return (
        <section id="how-it-works" className="relative min-h-screen flex items-center">
            {/* Top blur transition — matching ProblemSection bottom */}
            <div
                className="absolute top-0 left-0 right-0 h-32 z-10 pointer-events-none"
                style={{
                    background: "linear-gradient(to top, transparent, #0a0f2c)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    maskImage: "linear-gradient(to top, transparent, black)",
                    WebkitMaskImage: "linear-gradient(to top, transparent, black)",
                }}
            />
            <div className="max-w-7xl mx-auto px-6 w-full py-20">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    {/* Left: Content Area */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-2/5 text-left"
                    >
                        <span className="text-[#E4F222] text-sm font-semibold uppercase tracking-widest mb-4 block">
                            How It Works
                        </span>
                        <h2 className="text-4xl lg:text-[56px] font-bold text-white mb-8 leading-[1.1]">
                            Three steps to <br />
                            financial clarity
                        </h2>
                        <p className="text-[#7882a4] text-xl leading-relaxed max-w-md">
                            No jargon. No overwhelm. Just a clear, ordered plan built for where you are right now.
                        </p>
                    </motion.div>

                    {/* Right: Steps Cards in triangular formation */}
                    <div className="lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                        {steps.map((step, i) => {
                            const isLast = i === steps.length - 1;
                            return (
                                <motion.div
                                    key={step.number}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.2, duration: 0.6 }}
                                    className={`relative glass p-10 overflow-hidden group ${isLast ? "md:col-span-2 md:w-1/2 md:mx-auto" : ""
                                        }`}
                                >
                                    {/* Light beam effect from top */}
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#E4F222]/10 blur-[60px] rounded-full -translate-y-1/2 pointer-events-none group-hover:bg-[#E4F222]/15 transition-all duration-700" />
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-[#E4F222]/40 to-transparent pointer-events-none" />

                                    {/* Number */}
                                    <div className="text-[#E4F222]/40 text-2xl font-bold mb-4 font-mono">
                                        {step.number}
                                    </div>

                                    {/* Icon */}
                                    <div className="w-12 h-12 bg-[#E4F222]/10 border border-[#E4F222]/20 flex items-center justify-center mb-6">
                                        <step.icon size={22} className="text-[#E4F222]" />
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-white font-bold text-xl mb-3 tracking-tight">{step.title}</h3>
                                    <p className="text-[#7882a4] leading-relaxed text-sm">{step.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Bottom blur transition — fading into FeaturesSection */}
            <div
                className="absolute bottom-0 left-0 right-0 h-32 z-10 pointer-events-none"
                style={{
                    background: "linear-gradient(to bottom, transparent, #0a0f2c)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    maskImage: "linear-gradient(to bottom, transparent, black)",
                    WebkitMaskImage: "linear-gradient(to bottom, transparent, black)",
                }}
            />
        </section>
    );
}
