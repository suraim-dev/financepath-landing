"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { ArrowRight, TrendingUp, Target, Shield, AlertCircle, Loader2, User } from "lucide-react";
import { getUserProfile, getRoadmapSteps } from "@/lib/data/user";
import Image from "next/image";

function StatCard({
    label,
    current,
    target,
    suffix = "",
    icon: Icon,
}: {
    label: string;
    current: number;
    target: number;
    suffix?: string;
    icon: React.ElementType;
}) {
    const pct = Math.min(100, (current / target) * 100);
    return (
        <div className="glass p-6 card-hover">
            <div className="flex items-center justify-between mb-4">
                <p className="text-sm" style={{ color: 'var(--dash-text-muted)' }}>{label}</p>
                <div className="w-8 h-8 flex items-center justify-center" style={{ backgroundColor: 'var(--dash-muted-bg)' }}>
                    <Icon size={16} className="text-[#E4F222]" />
                </div>
            </div>
            <p className="text-2xl font-bold mb-1" style={{ color: 'var(--dash-text)' }}>
                {formatCurrency(current)}
                {suffix && <span className="text-sm ml-1" style={{ color: 'var(--dash-text-muted)' }}>{suffix}</span>}
            </p>
            <p className="text-xs mb-3" style={{ color: 'var(--dash-text-muted)' }}>of {formatCurrency(target)} goal</p>
            <div className="w-full h-1" style={{ backgroundColor: 'var(--dash-muted-bg)' }}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-[#E4F222]"
                />
            </div>
            <p className="text-xs mt-1.5" style={{ color: 'var(--dash-text-muted)' }}>{formatPercent(pct)} complete</p>
        </div>
    );
}

export default function DashboardPage() {
    const [profile, setProfile] = useState<any>(null);
    const [userMeta, setUserMeta] = useState<any>(null);
    const [steps, setSteps] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([getUserProfile(), getRoadmapSteps()]).then(([user, stepsList]) => {
            setProfile(user?.profile || {});
            setUserMeta(user?.user_metadata || {});
            setSteps(stepsList || []);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <Loader2 className="animate-spin text-[#E4F222]" size={32} />
            </div>
        );
    }

    const name = profile?.name ? profile.name.split(" ")[0] : "there";
    const financialLevel = profile?.financial_level || 1;

    // Calculate progress percent based on completed steps
    const completedSteps = steps.filter(s => s.completed).length;
    const totalSteps = steps.length;
    const progressPercent = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : (profile?.financial_level ? profile.financial_level * 10 : 10);

    const currentSavings = profile?.current_savings || 0;
    const currentDebt = profile?.total_debt || 0;
    const monthlyIncome = profile?.monthly_income || 5000;

    const nextIncompleteStep = steps.find(s => !s.completed);
    const nextAction = nextIncompleteStep ? {
        title: nextIncompleteStep.title || "Review your roadmap",
        description: nextIncompleteStep.description || "Continue completing steps in your financial roadmap to improve your score.",
    } : {
        title: totalSteps > 0 ? "You're all set!" : "Generate your roadmap",
        description: totalSteps > 0 ? "You have completed all steps in your current financial roadmap." : "Complete the assessment to generate your personalized financial roadmap.",
    };

    const stats = {
        financialLevel,
        progressPercent,
        savingsGoal: {
            current: currentSavings,
            target: currentSavings > 0 ? currentSavings * 2 : 5000,
        },
        emergencyFund: {
            current: currentSavings,
            target: monthlyIncome > 0 ? monthlyIncome * 3 : 5000,
            monthsCovered: currentSavings > 0 && monthlyIncome > 0 ? Math.round(currentSavings / monthlyIncome) : 0,
        },
        debtPayoff: {
            current: currentDebt,
            target: 0,
            monthsLeft: currentDebt > 0 ? Math.ceil(currentDebt / (monthlyIncome * 0.15)) : 0,
        },
        nextAction
    };

    const avatarUrl = profile?.avatar_url || userMeta?.avatar_url;

    return (
        <div className="space-y-8">
            {/* Welcome */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div className="flex items-center gap-4">
                    {avatarUrl ? (
                        <div className="relative w-14 h-14 rounded-full border-2 shrink-0 flex items-center justify-center overflow-hidden"
                            style={{ borderColor: 'var(--dash-border)' }}>
                            <Image src={avatarUrl} alt="User" fill className="rounded-full object-cover" />
                        </div>
                    ) : (
                        <div className="flex w-14 h-14 rounded-full items-center justify-center border-2 shrink-0"
                            style={{ backgroundColor: 'var(--dash-muted-bg)', borderColor: 'var(--dash-border)' }}>
                            <User style={{ color: 'var(--dash-text-muted)' }} size={24} />
                        </div>
                    )}
                    <div>
                        <h1 className="text-2xl font-bold" style={{ color: 'var(--dash-text)' }}>
                            Welcome back, {name} 👋
                        </h1>
                        <p className="mt-1" style={{ color: 'var(--dash-text-muted)' }}>Here&apos;s your financial snapshot today.</p>
                    </div>
                </div>
                <Link
                    href="/roadmap"
                    className="flex items-center gap-2 bg-[#E4F222] text-[#010518] text-sm font-bold px-5 py-2.5 hover:bg-[#d4e01e] transition-all hidden sm:flex"
                >
                    View Roadmap <ArrowRight size={16} />
                </Link>
            </motion.div>

            {/* Financial Level Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-lime p-8"
            >
                <div className="flex flex-col md:flex-row md:items-center gap-8">
                    {/* Level badge */}
                    <div className="text-center">
                        <div className="w-20 h-20 bg-[#E4F222]/10 border border-[#E4F222]/30 flex items-center justify-center mx-auto">
                            <span className="text-[#E4F222] text-3xl font-bold">
                                {stats.financialLevel}
                            </span>
                        </div>
                        <p className="font-semibold mt-2" style={{ color: 'var(--dash-text)' }}>Financial Level</p>
                        <p className="text-xs" style={{ color: 'var(--dash-text-muted)' }}>of 10</p>
                    </div>

                    {/* Progress */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                            <p className="font-medium" style={{ color: 'var(--dash-text)' }}>Overall Progress</p>
                            <p className="text-[#E4F222] font-bold text-lg">
                                {stats.progressPercent}%
                            </p>
                        </div>
                        <div className="w-full h-2 mb-3" style={{ backgroundColor: 'var(--dash-muted-bg)' }}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${stats.progressPercent}%` }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="h-full bg-[#E4F222]"
                            />
                        </div>
                        <p className="text-sm" style={{ color: 'var(--dash-text-muted)' }}>
                            You&apos;re in the <span className="font-medium" style={{ color: 'var(--dash-text)' }}>
                                {stats.financialLevel <= 3 ? "Foundation" : stats.financialLevel <= 6 ? "Building" : stats.financialLevel <= 9 ? "Accelerating" : "Mastery"}
                            </span> stage.
                            {stats.financialLevel < 10 && ` Keep going — level ${stats.financialLevel + 1} is closer than you think.`}
                            {stats.financialLevel >= 10 && ` You've reached the highest level. Keep it up!`}
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-4">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <StatCard label="Savings Goal" current={stats.savingsGoal.current} target={stats.savingsGoal.target} icon={Target} />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                    <StatCard label="Emergency Fund" current={stats.emergencyFund.current} target={stats.emergencyFund.target} suffix={`${stats.emergencyFund.monthsCovered}mo`} icon={Shield} />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <StatCard label="Debt Remaining" current={stats.debtPayoff.current} target={stats.debtPayoff.target} suffix={`${stats.debtPayoff.monthsLeft}mo left`} icon={TrendingUp} />
                </motion.div>
            </div>

            {/* Next Action */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="glass p-6 border-l-2 border-[#E4F222]/60"
            >
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#E4F222]/10 flex items-center justify-center shrink-0">
                        <AlertCircle size={20} className="text-[#E4F222]" />
                    </div>
                    <div className="flex-1">
                        <p className="text-[#E4F222] text-xs font-semibold uppercase tracking-wider mb-1">
                            Next Priority Action
                        </p>
                        <h3 className="font-semibold text-lg mb-1" style={{ color: 'var(--dash-text)' }}>
                            {stats.nextAction.title}
                        </h3>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--dash-text-muted)' }}>
                            {stats.nextAction.description}
                        </p>
                    </div>
                    <Link
                        href={totalSteps === 0 ? "/assessment" : "/roadmap"}
                        className="flex items-center gap-1.5 text-[#E4F222] text-sm font-semibold hover:underline shrink-0"
                    >
                        {totalSteps === 0 ? "Take Assessment" : (!nextIncompleteStep && totalSteps > 0 ? "View Roadmap" : "View Step")} <ArrowRight size={14} />
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
