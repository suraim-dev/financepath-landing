"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
    LayoutDashboard,
    ClipboardList,
    Map,
    TrendingUp,
    ArrowRight,
    Target,
    Shield,
    AlertCircle,
    Bell,
    User,
    Check,
    Lock,
    ArrowUpRight,
    Zap,
    ChevronLeft,
    ChevronRight,
    Moon
} from "lucide-react";
import { cn, formatCurrency, formatPercent } from "@/lib/utils";

type Tab = "dashboard" | "assessment" | "roadmap";

const categoryColor: Record<string, string> = {
    emergency: "text-orange-400 bg-orange-400/10",
    debt: "text-red-400 bg-red-400/10",
    savings: "text-blue-400 bg-blue-400/10",
    investment: "text-green-400 bg-green-400/10",
    insurance: "text-purple-400 bg-purple-400/10",
};

// --- DEMO MOCK DATA ---
const userProfile = {
    name: "Sarah Johnson",
    level: "1",
    levelTitle: "Stabilizing",
    income: 3200,
    debt: 4500,
    savings: 600,
    savingsTarget: 1000,
    debtTarget: 4500,
};

const initialRoadmapSteps = [
    {
        id: "step_01",
        stepNumber: 1,
        title: "Build $1,000 Emergency Fund",
        description: "Before aggressively paying debt, save $1,000 as a buffer for unexpected expenses.",
        category: "emergency",
        isLocked: false,
        requiredTier: "free",
        estimatedTime: "1-2 months",
        impact: "high",
    },
    {
        id: "step_02",
        stepNumber: 2,
        title: "Stop Credit Card Interest",
        description: "Create a debt avalanche strategy to eliminate toxic debt. Stop using the cards!",
        category: "debt",
        isLocked: false,
        requiredTier: "free",
        estimatedTime: "Ongoing",
        impact: "high",
    },
    {
        id: "step_03",
        stepNumber: 3,
        title: "Create 50/30/20 Budget",
        description: "Structure your monthly income. 50% Needs, 30% Wants, 20% Savings/Debt.",
        category: "savings",
        isLocked: false,
        requiredTier: "free",
        estimatedTime: "1 week",
        impact: "medium",
    },
    {
        id: "step_04",
        stepNumber: 4,
        title: "Automate Savings",
        description: "Set up automatic transfers on payday to pay yourself first so you don't even see the money.",
        category: "savings",
        isLocked: false,
        requiredTier: "free",
        estimatedTime: "1 hour",
        impact: "medium",
    },
    {
        id: "step_05",
        stepNumber: 5,
        title: "Start Beginner Investing",
        description: "Open a brokerage account and buy your first index fund.",
        category: "investment",
        isLocked: true,
        requiredTier: "pro",
        estimatedTime: "2 days",
        impact: "high",
    },
];

// --- COMPONENTS ---

function StatCard({ label, current, target, suffix = "", icon: Icon }: any) {
    const pct = Math.min(100, (current / target) * 100);
    return (
        <div className="glass p-6 card-hover">
            <div className="flex items-center justify-between mb-4">
                <p className="text-[#7882a4] text-sm">{label}</p>
                <div className="w-8 h-8 bg-white/5 flex items-center justify-center">
                    <Icon size={16} className="text-[#E4F222]" />
                </div>
            </div>
            <p className="text-white text-2xl font-bold mb-1">
                {formatCurrency(current)}
                {suffix && <span className="text-[#7882a4] text-sm ml-1">{suffix}</span>}
            </p>
            <p className="text-[#7882a4] text-xs mb-3">of {formatCurrency(target)} goal</p>
            <div className="w-full h-1 bg-white/5">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-[#E4F222]"
                />
            </div>
            <p className="text-[#7882a4] text-xs mt-1.5">{formatPercent(pct)} complete</p>
        </div>
    );
}

function DashboardView({ setActiveTab, progressPercent, completedIds }: { setActiveTab: (tab: Tab) => void, progressPercent: number, completedIds: string[] }) {

    // Determine stats based on progress
    const dynamicSavings = userProfile.savings + (completedIds.includes("step_01") ? 400 : 0) + (completedIds.includes("step_04") ? 150 : 0);
    const dynamicDebt = completedIds.includes("step_02") ? 2500 : userProfile.debt;

    const nextAction = initialRoadmapSteps.find(s => !completedIds.includes(s.id) && !s.isLocked) || initialRoadmapSteps[4];

    return (
        <div className="space-y-8">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Welcome back, {userProfile.name.split(" ")[0]} 👋</h1>
                    <p className="text-[#7882a4] mt-1">Here&apos;s your financial snapshot today.</p>
                </div>
                <button
                    onClick={() => setActiveTab("roadmap")}
                    className="flex items-center gap-2 bg-[#E4F222] text-[#010518] text-sm font-bold px-5 py-2.5 hover:bg-[#d4e01e] transition-all hidden sm:flex"
                >
                    View Roadmap <ArrowRight size={16} />
                </button>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-lime p-8">
                <div className="flex flex-col md:flex-row md:items-center gap-8">
                    <div className="text-center">
                        <div className="w-20 h-20 bg-[#E4F222]/10 border border-[#E4F222]/30 flex items-center justify-center mx-auto">
                            <span className="text-[#E4F222] text-3xl font-bold">{userProfile.level}</span>
                        </div>
                        <p className="text-white font-semibold mt-2">Financial Level</p>
                        <p className="text-[#7882a4] text-xs">of 10</p>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-white font-medium">Overall Progress</p>
                            <p className="text-[#E4F222] font-bold text-lg">{progressPercent}%</p>
                        </div>
                        <div className="w-full h-2 bg-white/5 mb-3">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${progressPercent}%` }} transition={{ duration: 1.5, ease: "easeOut" }} className="h-full bg-[#E4F222]" />
                        </div>
                        <p className="text-[#7882a4] text-sm">
                            You&apos;re in the <span className="text-white font-medium">{userProfile.levelTitle}</span> stage. Keep going — level 2 is closer than you think.
                        </p>
                    </div>
                </div>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-4">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <StatCard label="Monthly Income" current={userProfile.income} target={5000} icon={Target} />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                    <StatCard label="Emergency Fund Tracker" current={dynamicSavings} target={userProfile.savingsTarget} suffix="" icon={Shield} />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <StatCard label="Debt Remaining" current={dynamicDebt} target={userProfile.debtTarget} suffix="" icon={TrendingUp} />
                </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass p-6 border-l-2 border-[#E4F222]/60">
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#E4F222]/10 flex items-center justify-center shrink-0">
                        <AlertCircle size={20} className="text-[#E4F222]" />
                    </div>
                    <div className="flex-1">
                        <p className="text-[#E4F222] text-xs font-semibold uppercase tracking-wider mb-1">Next Priority Action</p>
                        <h3 className="text-white font-semibold text-lg mb-1">{nextAction.title}</h3>
                        <p className="text-[#7882a4] text-sm leading-relaxed">{nextAction.description}</p>
                    </div>
                    <button onClick={() => setActiveTab("roadmap")} className="flex items-center gap-1.5 text-[#E4F222] text-sm font-semibold hover:underline shrink-0">
                        View Step <ArrowRight size={14} />
                    </button>
                </div>
            </motion.div>
        </div>
    );
}

const STEPS = [
    { id: 1, title: "Monthly Income", field: "monthlyIncome", type: "currency", placeholder: "e.g. 5000", help: "Your total take-home pay each month after taxes." },
    { id: 2, title: "Total Debt", field: "totalDebt", type: "currency", placeholder: "e.g. 12000", help: "Include credit cards, student loans, personal loans, car loans — not your mortgage." },
    { id: 3, title: "Current Savings", field: "currentSavings", type: "currency", placeholder: "e.g. 2500", help: "Total across all savings accounts, emergency funds, etc." },
    { id: 4, title: "Monthly Expenses", field: "monthlyExpenses", type: "currency", placeholder: "e.g. 3200", help: "Average total spend per month including rent, food, utilities, subscriptions." },
    { id: 5, title: "Risk Preference", field: "riskPreference", type: "select", options: [{ value: "low", label: "Conservative — I prefer safety over growth" }, { value: "medium", label: "Balanced — Some risk is okay" }, { value: "high", label: "Aggressive — I want maximum long-term growth" }], help: "This shapes how we prioritize investments in your roadmap." },
    { id: 6, title: "Country", field: "country", type: "select", options: [{ value: "us", label: "United States" }, { value: "uk", label: "United Kingdom" }, { value: "ca", label: "Canada" }, { value: "au", label: "Australia" }, { value: "other", label: "Other" }], help: "We use this to tailor advice to your local financial system." },
];

function AssessmentView({ setActiveTab }: { setActiveTab: (tab: Tab) => void }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({ monthlyIncome: "", totalDebt: "", currentSavings: "", monthlyExpenses: "", riskPreference: "", country: "" });

    const step = STEPS[currentStep];
    const isLast = currentStep === STEPS.length - 1;
    const progress = ((currentStep) / STEPS.length) * 100;

    const handleNext = () => {
        if (isLast) {
            setIsSubmitting(true);
            setTimeout(() => setActiveTab("roadmap"), 1500);
        } else {
            setCurrentStep((prev) => prev + 1);
        }
    };
    const handleBack = () => setCurrentStep((prev) => prev - 1);
    const currentValue = formData[step.field as keyof typeof formData];

    return (
        <div className="max-w-xl mx-auto py-8">
            <div className="flex items-center justify-between mb-3">
                <p className="text-[#7882a4] text-sm">Step {currentStep + 1} of {STEPS.length}</p>
                <p className="text-[#E4F222] text-sm font-semibold">{Math.round(progress)}%</p>
            </div>
            <div className="w-full h-1 bg-white/5 mb-10">
                <motion.div animate={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.4 }} className="h-full bg-[#E4F222]" />
            </div>
            <div className="flex gap-2 mb-10">
                {STEPS.map((s, i) => <div key={s.id} className={`flex-1 h-0.5 transition-all ${i <= currentStep ? "bg-[#E4F222]" : "bg-white/10"}`} />)}
            </div>
            <AnimatePresence mode="wait">
                <motion.div key={currentStep} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <h2 className="text-3xl font-bold text-white mb-2">{step.title}</h2>
                    <p className="text-[#7882a4] mb-8">{step.help}</p>
                    {step.type === "currency" && (
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7882a4] text-lg font-medium">$</span>
                            <input type="number" value={currentValue} onChange={(e) => setFormData({ ...formData, [step.field]: e.target.value })} placeholder={step.placeholder} className="w-full bg-white/5 border border-white/10 text-white text-xl pl-10 pr-4 py-5 focus:border-[#E4F222]/50 focus:outline-none transition-all" autoFocus />
                        </div>
                    )}
                    {step.type === "select" && step.options && (
                        <div className="space-y-3">
                            {step.options.map((opt) => (
                                <button key={opt.value} onClick={() => setFormData({ ...formData, [step.field]: opt.value })} className={`w-full text-left px-5 py-4 border transition-all flex items-center justify-between ${currentValue === opt.value ? "border-[#E4F222]/50 bg-[#E4F222]/8 text-white" : "border-white/10 bg-white/3 text-[#7882a4] hover:border-white/20 hover:text-white"}`}>
                                    <span className="text-sm">{opt.label}</span>
                                    {currentValue === opt.value && <Check size={16} className="text-[#E4F222] shrink-0" />}
                                </button>
                            ))}
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
            <div className="flex gap-4 mt-10">
                {currentStep > 0 && (
                    <button onClick={handleBack} className="flex items-center gap-2 border border-white/10 text-[#7882a4] font-medium px-6 py-3 hover:text-white hover:border-white/20 transition-all">
                        <ChevronLeft size={18} /> Back
                    </button>
                )}
                <button onClick={handleNext} disabled={!currentValue || isSubmitting} className="flex-1 flex items-center justify-center gap-2 bg-[#E4F222] text-[#010518] font-bold py-3 hover:bg-[#d4e01e] hover:shadow-lime-glow transition-all disabled:opacity-50">
                    {isSubmitting ? "Generating your roadmap..." : isLast ? "Generate My Financial Roadmap" : <>Continue <ChevronRight size={18} /></>}
                </button>
            </div>
        </div>
    );
}

function RoadmapView({ completedIds, toggleComplete, progressPercent }: { completedIds: string[], toggleComplete: (id: string) => void, progressPercent: number }) {
    const completedCount = completedIds.length;
    const totalCount = initialRoadmapSteps.length - 1; // -1 for the locked step

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-lime p-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <p className="text-[#7882a4] text-sm mb-1">Your Financial Roadmap</p>
                        <div className="flex items-center gap-3">
                            <span className="text-white font-bold text-xl">{completedCount} of {totalCount} steps</span>
                            <span className="bg-[#E4F222]/15 text-[#E4F222] text-xs px-2 py-0.5 font-bold">LEVEL {userProfile.level}</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-[#E4F222] text-3xl font-bold">{progressPercent}%</p>
                        <p className="text-[#7882a4] text-xs">Overall</p>
                    </div>
                </div>
                <div className="w-full h-1.5 bg-white/5">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${progressPercent}%` }} transition={{ duration: 1.2, ease: "easeOut" }} className="h-full bg-[#E4F222]" />
                </div>
            </motion.div>
            <div className="space-y-3">
                {initialRoadmapSteps.map((step, i) => {
                    const isCompleted = completedIds.includes(step.id);
                    const isLocked = step.isLocked;
                    return (
                        <motion.div key={step.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className={cn("relative glass p-6 card-hover", isCompleted && "border-l-2 border-[#E4F222]/60", isLocked && "opacity-70")}>
                            {isLocked && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                                    <div className="blur-lock absolute inset-0" />
                                    <div className="relative z-20 glass-lime p-4 text-center">
                                        <Lock size={20} className="text-[#E4F222] mx-auto mb-2" />
                                        <p className="text-white text-sm font-semibold mb-1">{step.requiredTier === "pro" ? "Pro" : "Plus"} Feature</p>
                                        <Link href="/pricing" className="flex items-center gap-1.5 text-[#E4F222] text-xs font-semibold justify-center hover:underline">
                                            Upgrade to unlock <ArrowUpRight size={12} />
                                        </Link>
                                    </div>
                                </div>
                            )}
                            <div className={cn("flex items-start gap-4", isLocked && "blur-lock")}>
                                <div className={cn("w-8 h-8 flex items-center justify-center text-xs font-bold shrink-0", isCompleted ? "bg-[#E4F222] text-[#010518]" : "bg-white/10 text-[#7882a4]")}>
                                    {isCompleted ? <Check size={14} /> : step.stepNumber}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-4 mb-1">
                                        <h3 className={cn("font-semibold", isCompleted ? "text-[#7882a4] line-through" : "text-white")}>{step.title}</h3>
                                        <span className={cn("text-xs px-2 py-0.5 shrink-0 uppercase", categoryColor[step.category])}>{step.category}</span>
                                    </div>
                                    <p className="text-[#7882a4] text-sm leading-relaxed mb-3">{step.description}</p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 text-xs text-[#7882a4]">
                                            {step.estimatedTime && <span>⌛ {step.estimatedTime}</span>}
                                            {step.impact && <span className="flex items-center gap-1"><Zap size={11} className="text-[#E4F222]" /> {step.impact} impact</span>}
                                        </div>
                                        {!isLocked && (
                                            <button onClick={() => toggleComplete(step.id)} className={cn("text-xs font-semibold px-4 py-1.5 transition-all", isCompleted ? "bg-white/5 text-[#7882a4] hover:bg-white/10" : "bg-[#E4F222] text-[#010518] hover:bg-[#d4e01e]")}>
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

// --- MAIN PAGE ---

export default function DemoPage() {
    const [activeTab, setActiveTab] = useState<Tab>("dashboard");
    const badge = { label: "Starter", class: "bg-white/10 text-white" };

    // Shared state between Dashboard and Roadmap
    const [completedIds, setCompletedIds] = useState<string[]>([]);
    const toggleComplete = (id: string) => setCompletedIds((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);

    const progressPercent = Math.round((completedIds.length / (initialRoadmapSteps.length - 1)) * 100);

    return (
        <div className="min-h-screen bg-[#010518] flex font-sans">
            {/* Nav Sidebar */}
            <aside className="fixed left-0 top-0 h-full w-64 bg-[#0a0f2c] border-r border-white/5 flex flex-col z-40 relative md:fixed">
                <div className="px-6 py-6 border-b border-white/5">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#E4F222] flex items-center justify-center">
                            <TrendingUp size={18} className="text-[#010518]" />
                        </div>
                        <span className="font-bold text-white text-lg">
                            Finance<span className="text-[#E4F222]">Path</span>
                        </span>
                    </Link>
                </div>
                <nav className="flex-1 px-3 py-6 space-y-1">
                    {[
                        { label: "Dashboard", id: "dashboard", icon: LayoutDashboard },
                        { label: "Assessment", id: "assessment", icon: ClipboardList },
                        { label: "My Roadmap", id: "roadmap", icon: Map },
                    ].map((item) => {
                        const isActive = activeTab === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id as Tab)}
                                className={cn(
                                    "w-full flex items-center gap-3 px-3 py-3 text-sm font-medium transition-all group relative",
                                    isActive ? "bg-[#E4F222]/10 text-[#E4F222]" : "text-[#7882a4] hover:text-white hover:bg-white/5"
                                )}
                            >
                                {isActive && <motion.div layoutId="sidebar-active" className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#E4F222]" />}
                                <item.icon size={18} />
                                {item.label}
                            </button>
                        );
                    })}
                </nav>
                <div className="px-4 pb-6">
                    <div className="glass-lime p-4 text-center">
                        <p className="text-white text-sm font-semibold mb-1">Upgrade to Pro</p>
                        <p className="text-[#7882a4] text-xs mb-3">Unlock your full roadmap</p>
                        <Link href="/pricing" className="block bg-[#E4F222] text-[#010518] text-xs font-bold py-2 hover:bg-[#d4e01e] transition-all">
                            View Plans
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 ml-0 md:ml-64 flex flex-col min-h-screen relative w-full">

                {/* Demo Notification Bar */}
                <div className="w-full bg-[#E4F222]/10 border-b border-[#E4F222]/20 px-6 py-2 flex items-center justify-center text-sm font-medium text-[#E4F222] z-50">
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#E4F222] animate-pulse" /> You are viewing a live demo experience with sample data.</span>
                </div>

                {/* TopBar */}
                <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-[#010518]">
                    <div className="ml-auto flex items-center gap-4">
                        <button className="hidden sm:flex w-9 h-9 items-center justify-center text-[#7882a4] hover:text-white hover:bg-white/5 transition-all">
                            <Moon size={18} />
                        </button>
                        <button className="w-9 h-9 flex items-center justify-center text-[#7882a4] hover:text-white hover:bg-white/5 transition-all relative">
                            <Bell size={18} />
                            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#E4F222]"></span>
                        </button>
                        <span className={`px-2.5 py-1 text-xs font-semibold ${badge.class}`}>
                            {badge.label}
                        </span>
                        <div className="w-8 h-8 bg-[#1a2040] flex items-center justify-center">
                            <span className="text-[#7882a4] text-xs font-bold">SJ</span>
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
                    {activeTab === "dashboard" && <DashboardView setActiveTab={setActiveTab} progressPercent={progressPercent} completedIds={completedIds} />}
                    {activeTab === "assessment" && <AssessmentView setActiveTab={setActiveTab} />}
                    {activeTab === "roadmap" && <RoadmapView progressPercent={progressPercent} completedIds={completedIds} toggleComplete={toggleComplete} />}
                </main>
            </div>
        </div>
    );
}
