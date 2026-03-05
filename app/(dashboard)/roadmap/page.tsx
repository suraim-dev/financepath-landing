"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lock, Check, ArrowUpRight, Zap, Loader2, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { getUserProfile } from "@/lib/data/user";

type RoadmapStep = {
    id: string;
    step_number: number;
    title: string;
    description: string;
    category: "emergency" | "debt" | "savings" | "investment" | "insurance";
    estimated_time: string;
    impact: "low" | "medium" | "high";
    required_tier: "free" | "pro";
};

const categoryColor = {
    emergency: "text-orange-400 bg-orange-400/10",
    debt: "text-red-400 bg-red-400/10",
    savings: "text-blue-400 bg-blue-400/10",
    investment: "text-green-400 bg-green-400/10",
    insurance: "text-purple-400 bg-purple-400/10",
};

export default function RoadmapPage() {
    const [profile, setProfile] = useState<any>(null);
    const [steps, setSteps] = useState<RoadmapStep[]>([]);
    const [completedIds, setCompletedIds] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const user = await getUserProfile();
            setProfile(user?.profile || {});

            // Fetch roadmap steps from API
            const res = await fetch("/api/roadmap-steps");
            if (res.ok) {
                const data = await res.json();
                setSteps(data.steps || []);
                // Pre-populate completed from data (no separate progress table)
                setCompletedIds([]);
            }
            setLoading(false);
        }
        load();
    }, []);

    const toggleComplete = (id: string) => {
        setCompletedIds((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        );
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <Loader2 className="animate-spin text-[#E4F222]" size={32} />
            </div>
        );
    }

    const subscriptionTier = profile?.subscription_tier || "free";
    const isPro = subscriptionTier === "pro" || subscriptionTier === "plus";
    const progress = profile?.financial_level ? profile.financial_level * 10 : 10;
    const completedCount = completedIds.length;
    const totalCount = steps.length;
    const level = profile?.financial_level || 1;

    // Empty state — no roadmap generated yet
    if (steps.length === 0) {
        return (
            <div className="max-w-2xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-lime p-12 text-center"
                >
                    <div className="w-20 h-20 bg-[#E4F222]/10 border border-[#E4F222]/30 flex items-center justify-center mx-auto mb-6">
                        <Sparkles size={32} className="text-[#E4F222]" />
                    </div>
                    <h1 className="text-2xl font-bold text-[#ffffff] mb-3">No Roadmap Yet</h1>
                    <p className="text-[#7882a4] mb-8 leading-relaxed">
                        Complete the financial assessment and our AI will generate
                        a personalized step-by-step roadmap tailored to your exact situation.
                    </p>
                    <Link
                        href="/assessment"
                        className="inline-flex items-center gap-2 bg-[#E4F222] text-[#010518] font-bold px-8 py-3 hover:bg-[#d4e01e] transition-all"
                    >
                        <Sparkles size={16} />
                        Generate My Roadmap
                        <ArrowRight size={16} />
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-lime p-6"
            >
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Sparkles size={14} className="text-[#E4F222]" />
                            <p className="text-[#7882a4] text-sm">AI-Generated</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-[#ffffff] font-bold text-xl">
                                {completedCount} of {totalCount} steps
                            </span>
                            <span className="bg-[#E4F222]/15 text-[#E4F222] text-xs px-2 py-0.5 font-bold">
                                LEVEL {level}
                            </span>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-[#E4F222] text-3xl font-bold">{progress}%</p>
                        <p className="text-[#7882a4] text-xs">Overall</p>
                    </div>
                </div>
                <div className="w-full h-1.5 bg-white/5">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full bg-[#E4F222]"
                    />
                </div>
                <div className="mt-4 flex justify-end">
                    <Link
                        href="/assessment"
                        className="text-xs text-[#7882a5] hover:text-[#E4F222] transition-colors flex items-center gap-1"
                    >
                        Regenerate with AI <Sparkles size={11} />
                    </Link>
                </div>
            </motion.div>

            {/* Steps */}
            <div className="space-y-3">
                {steps.map((step, i) => {
                    const isCompleted = completedIds.includes(step.id);
                    const isLocked = !isPro && step.required_tier === "pro";

                    return (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className={cn(
                                "relative glass p-6 card-hover",
                                isCompleted && "border-l-2 border-[#E4F222]/60",
                                isLocked && "opacity-70"
                            )}
                        >
                            {/* Locked overlay */}
                            {isLocked && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                                    <div className="blur-lock absolute inset-0" />
                                    <div className="relative z-20 glass-lime p-4 text-center">
                                        <Lock size={20} className="text-[#E4F222] mx-auto mb-2" />
                                        <p className="text-[#ffffff] text-sm font-semibold mb-1">
                                            Pro Feature
                                        </p>
                                        <Link
                                            href="/pricing"
                                            className="flex items-center gap-1.5 text-[#E4F222] text-xs font-semibold justify-center hover:underline"
                                        >
                                            Upgrade to unlock <ArrowUpRight size={12} />
                                        </Link>
                                    </div>
                                </div>
                            )}

                            <div className={cn("flex items-start gap-4", isLocked && "blur-lock")}>
                                {/* Step number */}
                                <div
                                    className={cn(
                                        "w-8 h-8 flex items-center justify-center text-xs font-bold shrink-0",
                                        isCompleted
                                            ? "bg-[#E4F222] text-[#010518]"
                                            : "bg-white/10 text-[#7882a4]"
                                    )}
                                >
                                    {isCompleted ? <Check size={14} /> : step.step_number}
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-4 mb-1">
                                        <h3 className={cn("font-semibold", isCompleted ? "text-[#7882a4] line-through" : "text-[#ffffff]")}>
                                            {step.title}
                                        </h3>
                                        <span className={cn("text-xs px-2 py-0.5 shrink-0", categoryColor[step.category])}>
                                            {step.category}
                                        </span>
                                    </div>
                                    <p className="text-[#7882a4] text-sm leading-relaxed mb-3">
                                        {step.description}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 text-xs text-[#7882a4]">
                                            {step.estimated_time && (
                                                <span>⌛ {step.estimated_time}</span>
                                            )}
                                            {step.impact && (
                                                <span className="flex items-center gap-1">
                                                    <Zap size={11} className="text-[#E4F222]" />
                                                    {step.impact} impact
                                                </span>
                                            )}
                                        </div>
                                        {!isLocked && (
                                            <button
                                                onClick={() => toggleComplete(step.id)}
                                                className={cn(
                                                    "text-xs font-semibold px-4 py-1.5 transition-all",
                                                    isCompleted
                                                        ? "bg-white/5 text-[#7882a4] hover:bg-white/10"
                                                        : "bg-[#E4F222] text-[#010518] hover:bg-[#d4e01e]"
                                                )}
                                            >
                                                {isCompleted ? "Mark Incomplete" : "Mark Complete"}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
