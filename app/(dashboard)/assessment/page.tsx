"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { ChevronRight, ChevronLeft, Check, Loader2, Sparkles, AlertCircle } from "lucide-react";

const STEPS = [
    { id: 1, title: "Monthly Income", field: "monthlyIncome", type: "currency", placeholder: "e.g. 5000", help: "Your total take-home pay each month after taxes." },
    { id: 2, title: "Total Debt", field: "totalDebt", type: "currency", placeholder: "e.g. 12000", help: "Include credit cards, student loans, personal loans, car loans — not your mortgage." },
    { id: 3, title: "Current Savings", field: "currentSavings", type: "currency", placeholder: "e.g. 2500", help: "Total across all savings accounts, emergency funds, etc." },
    { id: 4, title: "Monthly Expenses", field: "monthlyExpenses", type: "currency", placeholder: "e.g. 3200", help: "Average total spend per month including rent, food, utilities, subscriptions." },
    {
        id: 5,
        title: "Risk Preference",
        field: "riskPreference",
        type: "select",
        options: [
            { value: "low", label: "Conservative — I prefer safety over growth" },
            { value: "medium", label: "Balanced — Some risk is okay" },
            { value: "high", label: "Aggressive — I want maximum long-term growth" },
        ],
        help: "This shapes how we prioritize investments in your roadmap.",
    },
    {
        id: 6,
        title: "Country",
        field: "country",
        type: "select",
        options: [
            { value: "us", label: "United States" },
            { value: "uk", label: "United Kingdom" },
            { value: "ca", label: "Canada" },
            { value: "au", label: "Australia" },
            { value: "other", label: "Other" },
        ],
        help: "We use this to tailor advice to your local financial system.",
    },
];

const generatingMessages = [
    "Analyzing your financial profile...",
    "Consulting AI for personalized advice...",
    "Building your step-by-step roadmap...",
    "Prioritizing your financial goals...",
    "Finalizing your personalized plan...",
];

export default function AssessmentPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [generatingMsg, setGeneratingMsg] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        monthlyIncome: "",
        totalDebt: "",
        currentSavings: "",
        monthlyExpenses: "",
        riskPreference: "",
        country: "",
    });

    const step = STEPS[currentStep];
    const isLast = currentStep === STEPS.length - 1;
    const progress = ((currentStep) / STEPS.length) * 100;

    const handleNext = async () => {
        if (isLast) {
            setIsSubmitting(true);
            setError(null);

            // Animate through generating messages
            let msgIndex = 0;
            const interval = setInterval(() => {
                msgIndex = (msgIndex + 1) % generatingMessages.length;
                setGeneratingMsg(msgIndex);
            }, 2500);

            try {
                const res = await fetch("/api/generate-roadmap", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        monthlyIncome: Number(formData.monthlyIncome),
                        totalDebt: Number(formData.totalDebt),
                        currentSavings: Number(formData.currentSavings),
                        monthlyExpenses: Number(formData.monthlyExpenses),
                        riskPreference: formData.riskPreference,
                        country: formData.country,
                    }),
                });

                clearInterval(interval);

                if (!res.ok) {
                    const data = await res.json();
                    throw new Error(data.error || "Failed to generate roadmap");
                }

                router.push("/roadmap");
            } catch (err: any) {
                clearInterval(interval);
                setIsSubmitting(false);
                setError(err.message || "Something went wrong. Please try again.");
            }
        } else {
            setCurrentStep((prev) => prev + 1);
        }
    };

    const handleBack = () => setCurrentStep((prev) => prev - 1);
    const currentValue = formData[step.field as keyof typeof formData];

    if (isSubmitting) {
        return (
            <div className="max-w-xl mx-auto py-8 flex flex-col items-center justify-center min-h-[60vh] text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-lime p-10 w-full"
                >
                    <div className="w-16 h-16 bg-[#E4F222]/10 border border-[#E4F222]/30 flex items-center justify-center mx-auto mb-6">
                        <Sparkles size={28} className="text-[#E4F222] animate-pulse" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#ffffff] mb-2">Generating Your Roadmap</h2>
                    <p className="text-[#7882a4] text-sm mb-8">Powered by AI — this takes 10–20 seconds</p>

                    {/* Animated dots progress */}
                    <div className="flex justify-center gap-2 mb-8">
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="w-2 h-2 bg-[#E4F222]"
                                animate={{ opacity: [1, 0.3, 1] }}
                                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.4 }}
                            />
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.p
                            key={generatingMsg}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.4 }}
                            className="text-[#7882a4] text-sm"
                        >
                            {generatingMessages[generatingMsg]}
                        </motion.p>
                    </AnimatePresence>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-xl mx-auto py-8">
            {/* Step counter */}
            <div className="flex items-center justify-between mb-3">
                <p className="text-[#7882a4] text-sm">
                    Step {currentStep + 1} of {STEPS.length}
                </p>
                <p className="text-[#E4F222] text-sm font-semibold">{Math.round(progress)}%</p>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1 bg-white/5 mb-10">
                <motion.div
                    animate={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
                    transition={{ duration: 0.4 }}
                    className="h-full bg-[#E4F222]"
                />
            </div>

            {/* Step dots */}
            <div className="flex gap-2 mb-10">
                {STEPS.map((s, i) => (
                    <div
                        key={s.id}
                        className={`flex-1 h-0.5 transition-all ${i <= currentStep ? "bg-[#E4F222]" : "bg-white/10"
                            }`}
                    />
                ))}
            </div>

            {/* Step content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3 }}
                >
                    <h2 className="text-3xl font-bold text-[#ffffff] mb-2">{step.title}</h2>
                    <p className="text-[#7882a4] mb-8">{step.help}</p>

                    {step.type === "currency" && (
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7882a4] text-lg font-medium">
                                $
                            </span>
                            <input
                                type="number"
                                value={currentValue}
                                onChange={(e) =>
                                    setFormData({ ...formData, [step.field]: e.target.value })
                                }
                                placeholder={step.placeholder}
                                className="w-full bg-white/5 border border-white/10 text-[#ffffff] text-xl pl-10 pr-4 py-5 focus:border-[#E4F222]/50 focus:outline-none transition-all"
                                autoFocus
                            />
                        </div>
                    )}

                    {step.type === "select" && step.options && (
                        <div className="space-y-3">
                            {step.options.map((opt) => (
                                <button
                                    key={opt.value}
                                    onClick={() =>
                                        setFormData({ ...formData, [step.field]: opt.value })
                                    }
                                    className={`w-full text-left px-5 py-4 border transition-all flex items-center justify-between ${currentValue === opt.value
                                        ? "border-[#E4F222]/50 bg-[#E4F222]/8 text-[#ffffff]"
                                        : "border-white/10 bg-white/3 text-[#7882a4] hover:border-white/20 hover:text-[#ffffff]"
                                        }`}
                                >
                                    <span className="text-sm">{opt.label}</span>
                                    {currentValue === opt.value && (
                                        <Check size={16} className="text-[#E4F222] shrink-0" />
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>

            {/* Error */}
            {error && (
                <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex items-start gap-3 bg-red-500/10 border border-red-500/30 p-4"
                >
                    <AlertCircle size={16} className="text-red-400 mt-0.5 shrink-0" />
                    <p className="text-red-400 text-sm">{error}</p>
                </motion.div>
            )}

            {/* Navigation */}
            <div className="flex gap-4 mt-10">
                {currentStep > 0 && (
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-2 border border-white/10 text-[#7882a4] font-medium px-6 py-3 hover:text-[#ffffff] hover:border-white/20 transition-all"
                    >
                        <ChevronLeft size={18} />
                        Back
                    </button>
                )}
                <button
                    onClick={handleNext}
                    disabled={!currentValue || isSubmitting}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#E4F222] text-[#010518] font-bold py-3 hover:bg-[#d4e01e] transition-all disabled:opacity-50"
                >
                    {isLast ? (
                        <>
                            <Sparkles size={16} />
                            Generate My Roadmap with AI
                        </>
                    ) : (
                        <>
                            Continue <ChevronRight size={18} />
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
