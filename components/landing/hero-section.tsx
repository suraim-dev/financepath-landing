"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, Shield, Target, TrendingUp, CheckCircle } from "lucide-react";
import dynamic from "next/dynamic";

const ShaderBackground = dynamic(
    () => import("@/components/ui/shader-background"),
    { ssr: false }
);

// Static dashboard mockup — no canvas, no GPU load on the right side
function DashboardCard() {
    return (
        <div className="relative w-full max-w-lg ml-auto">
            {/* Ambient glow behind */}
            <div className="absolute inset-0 bg-[#E4F222]/10 blur-3xl scale-110 pointer-events-none" />

            {/* ── Rotating neon golden border ─────────────────── */}
            <div className="relative p-[1.5px] overflow-hidden"
                style={{ boxShadow: "0 0 40px rgba(228,242,34,0.15)" }}>
                {/* The spinning conic gradient that forms the glowing border */}
                <div
                    className="absolute"
                    style={{
                        inset: "-120%",
                        background: "conic-gradient(from 0deg, transparent 0deg, transparent 200deg, #E4F222 260deg, #ffe44d 290deg, #E4F222 320deg, transparent 360deg)",
                        animation: "border-rotate 3.5s linear infinite",
                        opacity: 0.9,
                    }}
                />

                {/* Card content sits on top */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="relative bg-[#010518]/95 backdrop-blur-xl p-6 shadow-2xl"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <p className="text-[#7882a4] text-xs mb-1 uppercase tracking-wider">Financial Level</p>
                            <div className="flex items-center gap-2">
                                <span className="text-4xl font-bold text-white">3</span>
                                <span className="text-[#7882a4] text-sm">/ 10</span>
                                <span className="bg-[#E4F222]/15 text-[#E4F222] text-xs px-2 py-0.5 font-semibold">
                                    Building
                                </span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-[#7882a4] text-xs mb-1 uppercase tracking-wider">Progress</p>
                            <p className="text-2xl font-bold text-white">28%</p>
                        </div>
                    </div>

                    {/* Progress bar */}
                    <div className="mb-5">
                        <div className="w-full h-1 bg-white/5">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "28%" }}
                                transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                                className="h-full bg-[#E4F222]"
                            />
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 mb-5">
                        {[
                            { label: "Savings", value: "$4,200", pct: 28 },
                            { label: "Emergency", value: "$2,100", pct: 23 },
                            { label: "Debt Paid", value: "$3,500", pct: 29 },
                        ].map((stat) => (
                            <div key={stat.label} className="bg-white/4 p-3">
                                <p className="text-[#7882a4] text-xs mb-1">{stat.label}</p>
                                <p className="text-white font-semibold text-sm">{stat.value}</p>
                                <div className="mt-2 h-0.5 bg-white/5">
                                    <div className="h-full bg-[#E4F222]" style={{ width: `${stat.pct}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Next Action */}
                    <div className="bg-[#E4F222]/8 border border-[#E4F222]/20 p-4">
                        <p className="text-[#E4F222] text-xs font-semibold uppercase tracking-widest mb-1">
                            Next Action
                        </p>
                        <p className="text-white font-medium text-sm">Build Your Emergency Fund</p>
                        <p className="text-[#7882a4] text-xs mt-1">
                            Save $500 this month toward 3 months of expenses
                        </p>
                    </div>
                </motion.div>
            </div> {/* close neon border wrapper */}

            {/* Floating badge — left (outside overflow-hidden so it isn't clipped) */}
            <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0 }}
                className="absolute -left-4 top-1/3 bg-[#010518]/95 border border-white/12 px-3 py-2 text-xs text-white hidden lg:flex items-center gap-2 z-10"
            >
                <Shield size={12} className="text-[#E4F222]" />
                <span>Risk managed</span>
            </motion.div>

            {/* Floating badge — right (outside overflow-hidden so it isn't clipped) */}
            <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                className="absolute -right-4 bottom-1/3 bg-[#010518]/95 border border-white/12 px-3 py-2 text-xs text-white hidden lg:flex items-center gap-2 z-10"
            >
                <Target size={12} className="text-[#E4F222]" />
                <span>10 steps ahead</span>
            </motion.div>
        </div>
    );
}

export function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden">
            {/* Layer 0: WebGL shader background */}
            <div
                className="absolute inset-0 pointer-events-none z-0"
                style={{ opacity: 0.47, willChange: "transform", transform: "translateZ(0)" }}
            >
                <ShaderBackground />
            </div>

            {/* Layer 1: Dark scrim — ensures content readability always */}
            <div
                className="absolute inset-0 pointer-events-none z-1"
                style={{
                    background:
                        "linear-gradient(135deg, rgba(1,5,24,0.82) 0%, rgba(1,5,24,0.55) 50%, rgba(1,5,24,0.75) 100%)",
                }}
            />

            {/* Layer 2: Brand glow */}
            <div className="absolute inset-0 hero-glow pointer-events-none z-2" />

            {/* Layer 3: Grid — more visible */}
            <div
                className="absolute inset-0 opacity-[0.07] pointer-events-none z-2"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(228,242,34,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(228,242,34,0.5) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Layer 4: Content */}
            <div className="relative z-10 max-w-full px-6 w-full">
                <div className="grid lg:grid-cols-2 gap-24 items-center">
                    {/* Left: Copy — offset slightly to the right */}
                    <div className="pl-12 lg:pl-24">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 bg-[#E4F222]/10 border border-[#E4F222]/25 px-4 py-1.5 mb-8"
                        >
                            <div className="w-2 h-2 bg-[#E4F222] animate-pulse" />
                            <span className="text-[#E4F222] text-sm font-medium">
                                Personal Finance OS — Now in Beta
                            </span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-5xl lg:text-[64px] font-bold text-white leading-[1.1] mb-6"
                        >
                            Your Step-by-Step{" "}
                            <span className="text-gradient">Financial Plan.</span>
                            <br />
                            No Overwhelm.
                        </motion.h1>

                        {/* Subheadline */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-white/70 text-xl leading-relaxed mb-10 max-w-lg"
                        >
                            Answer a few questions. Get a clear roadmap. Build financial
                            stability with confidence — one step at a time.
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Link
                                href="/signup"
                                className="flex items-center gap-2 bg-[#E4F222] text-[#010518] font-bold text-base px-8 py-4 hover:bg-[#d4e01e] hover:shadow-[0_0_30px_rgba(228,242,34,0.4)] transition-all"
                            >
                                Get Started Free
                                <ArrowRight size={18} />
                            </Link>
                            <Link
                                href="/demo"
                                aria-label="View demo"
                                className="flex items-center gap-2 bg-white/8 border border-white/20 text-white font-medium text-base px-8 py-4 hover:bg-white/15 hover:border-white/30 transition-all"
                            >
                                <Play size={16} className="text-[#E4F222]" />
                                View Demo
                            </Link>
                        </motion.div>

                        {/* Trust indicators */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="flex items-center gap-6 mt-10"
                        >
                            {[
                                "No credit card required",
                                "Free forever plan",
                                "Cancel anytime",
                            ].map((text) => (
                                <div key={text} className="flex items-center gap-1.5 text-white/60 text-sm">
                                    <CheckCircle size={14} className="text-[#E4F222]" />
                                    {text}
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right: Static dashboard card — offset slightly to the left */}
                    <div className="pr-12 lg:pr-24">
                        <DashboardCard />
                    </div>
                </div>
            </div>

            {/* Layer 5: Blurry transition footer — fades the hero into the next section */}
            <div
                className="absolute bottom-0 left-0 right-0 h-32 z-20 pointer-events-none"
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
