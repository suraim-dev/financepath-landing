"use client";

import { motion } from "framer-motion";
import { Map, BarChart2, Award, Brain, Shield, Zap } from "lucide-react";

const features = [
    {
        icon: Map,
        title: "AI-Powered Financial Roadmap",
        description:
            "Get a personalized, step-by-step plan that adapts to your income, debts, and goals. No generic advice — just what's right for you.",
        highlight: true,
    },
    {
        icon: BarChart2,
        title: "Visual Progress Tracking",
        description:
            "See your financial health level rise as you complete each step. Real progress. Real motivation.",
        highlight: false,
    },
    {
        icon: Award,
        title: "Financial Level System",
        description:
            "Gamified financial growth. Progress from Level 1 (Starting Out) to Level 10 (Financially Free). Know exactly where you stand.",
        highlight: false,
    },
    {
        icon: Brain,
        title: "AI Financial Coach",
        description:
            "Ask questions. Get clear answers. Your built-in coach explains each step and why it matters for your specific situation.",
        highlight: false,
    },
    {
        icon: Shield,
        title: "Private by Design",
        description:
            "No bank connection required. You control your data. We never sell your financial information to anyone.",
        highlight: false,
    },
    {
        icon: Zap,
        title: "Quick-Start in Minutes",
        description:
            "Answer 6 questions and get your full financial roadmap instantly. No waiting, no lengthy onboarding.",
        highlight: false,
    },
];

export function FeaturesSection() {
    return (
        <section id="features" className="relative min-h-screen flex items-center bg-[#0a0f2c]">
            {/* Top blur transition — matching HowItWorksSection bottom */}
            <div
                className="absolute top-0 left-0 right-0 h-32 z-10 pointer-events-none"
                style={{
                    background: "linear-gradient(to top, transparent, #010518)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    maskImage: "linear-gradient(to top, transparent, black)",
                    WebkitMaskImage: "linear-gradient(to top, transparent, black)",
                }}
            />
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="text-[#E4F222] text-sm font-semibold uppercase tracking-widest mb-4 block">
                        Features
                    </span>
                    <h2 className="text-4xl lg:text-[48px] font-bold text-white mb-4">
                        Everything you need to win with money
                    </h2>
                    <p className="text-[#7882a4] text-lg max-w-xl mx-auto">
                        Built specifically for beginners. No complexity. No jargon. Just tools that work.
                    </p>
                </motion.div>

                {/* Feature Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-8 card-hover ${feature.highlight
                                ? "glass-lime border border-[#E4F222]/15"
                                : "glass"
                                }`}
                        >
                            <div
                                className={`w-12 h-12 flex items-center justify-center mb-5 ${feature.highlight ? "bg-[#E4F222]/20" : "bg-white/5"
                                    }`}
                            >
                                <feature.icon
                                    size={22}
                                    className={feature.highlight ? "text-[#E4F222]" : "text-[#7882a4]"}
                                />
                            </div>
                            <h3 className="text-white font-semibold text-lg mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-[#7882a4] leading-relaxed text-sm">
                                {feature.description}
                            </p>
                            {feature.highlight && (
                                <span className="inline-block mt-4 text-[#E4F222] text-xs font-semibold border border-[#E4F222]/20 px-2 py-1">
                                    PRO FEATURE
                                </span>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Bottom blur transition — fading into SocialProofSection */}
            <div
                className="absolute bottom-0 left-0 right-0 h-32 z-10 pointer-events-none"
                style={{
                    background: "linear-gradient(to bottom, transparent, #010518)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    maskImage: "linear-gradient(to bottom, transparent, black)",
                    WebkitMaskImage: "linear-gradient(to bottom, transparent, black)",
                }}
            />
        </section>
    );
}
