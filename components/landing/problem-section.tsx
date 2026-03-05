"use client";

import { motion } from "framer-motion";
import { AlertCircle, Brain, TrendingDown } from "lucide-react";

const problems = [
    {
        icon: AlertCircle,
        title: "Financial advice is overwhelming",
        description:
            "YouTube videos, Reddit threads, conflicting books. Everyone says something different. You spend more time researching than actually improving.",
    },
    {
        icon: Brain,
        title: "You don't know where to start",
        description:
            "Should I pay off debt or invest? Build savings or tackle my 401(k)? Without a clear order, most people do nothing.",
    },
    {
        icon: TrendingDown,
        title: "Progress feels invisible",
        description:
            "You make small changes but can't see how they add up. Without a roadmap, it's easy to lose motivation and fall back into old habits.",
    },
];

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.15, duration: 0.5 },
    }),
};

export function ProblemSection() {
    return (
        <section className="relative min-h-screen flex items-center bg-[#0a0f2c]">
            {/* Top blur transition — matching the hero's bottom fade */}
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
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-[#E4F222] text-sm font-semibold uppercase tracking-widest mb-4 block">
                        The Problem
                    </span>
                    <h2 className="text-4xl lg:text-[48px] font-bold text-white leading-tight">
                        Why most people never get
                        <br className="hidden lg:block" />
                        their finances under control
                    </h2>
                </motion.div>

                {/* Problem Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    {problems.map((problem, i) => (
                        <motion.div
                            key={problem.title}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            className="glass p-8 card-hover"
                        >
                            <div className="w-12 h-12 bg-red-500/10 flex items-center justify-center mb-6">
                                <problem.icon size={24} className="text-red-400" />
                            </div>
                            <h3 className="text-white font-semibold text-lg mb-3">
                                {problem.title}
                            </h3>
                            <p className="text-[#7882a4] leading-relaxed">{problem.description}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Divider with transition */}
                <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="mt-16 overflow-hidden"
                />
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    className="text-center text-white font-semibold text-xl mt-8"
                >
                    FinancePath fixes all three. In one place.
                </motion.p>
            </div>

            {/* Bottom blur transition — fading into the How It Works section */}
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
