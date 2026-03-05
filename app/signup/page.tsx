"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { TrendingUp, Mail, Lock, User, Eye, EyeOff, Check } from "lucide-react";
import { signup } from "@/app/actions/auth";

const benefits = [
    "Free financial roadmap in 3 minutes",
    "No bank account required",
    "Step-by-step action plan",
    "Cancel anytime, no questions asked",
];

export default function SignupPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleAction = async (formData: FormData) => {
        setIsLoading(true);
        setError("");
        const result = await signup(formData);

        if (result?.error) {
            setError(result.error);
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#010518] flex">
            {/* Left: Visual */}
            <div className="hidden lg:flex flex-1 bg-[#0a0f2c] border-r border-white/5 flex-col items-center justify-center p-12">
                <div className="max-w-sm">
                    <Link href="/" className="flex items-center gap-2 mb-12">
                        <div className="w-8 h-8 bg-[#E4F222] flex items-center justify-center">
                            <TrendingUp size={18} className="text-[#010518]" />
                        </div>
                        <span className="font-bold text-white text-lg">
                            Finance<span className="text-[#E4F222]">Path</span>
                        </span>
                    </Link>
                    <h2 className="text-white text-3xl font-bold mb-4">
                        Build financial stability — step by step.
                    </h2>
                    <p className="text-[#7882a4] mb-10">
                        Join 12,000+ people who stopped guessing and started making real progress.
                    </p>
                    <ul className="space-y-3">
                        {benefits.map((b) => (
                            <li key={b} className="flex items-center gap-3 text-sm text-[#7882a4]">
                                <div className="w-5 h-5 bg-[#E4F222]/15 flex items-center justify-center shrink-0">
                                    <Check size={12} className="text-[#E4F222]" />
                                </div>
                                {b}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Right: Form */}
            <div className="flex-1 flex items-center justify-center px-6 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    <div className="lg:hidden mb-10">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-[#E4F222] flex items-center justify-center">
                                <TrendingUp size={18} className="text-[#010518]" />
                            </div>
                            <span className="font-bold text-white text-lg">
                                Finance<span className="text-[#E4F222]">Path</span>
                            </span>
                        </Link>
                    </div>

                    <h1 className="text-3xl font-bold text-white mb-2">Create your account</h1>
                    <p className="text-[#7882a4] mb-8">Start your financial roadmap for free</p>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm px-4 py-3 mb-6">
                            {error}
                        </div>
                    )}

                    <form action={handleAction} className="space-y-4">
                        {/* Name */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-[#7882a4] mb-2">
                                Full Name
                            </label>
                            <div className="relative">
                                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7882a4]" />
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Alex Johnson"
                                    className="w-full bg-white/5 border border-white/10 text-white pl-10 pr-4 py-3 text-sm focus:border-[#E4F222]/70 focus:outline-none focus:bg-white/8 transition-all"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-[#7882a4] mb-2">
                                Email
                            </label>
                            <div className="relative">
                                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7882a4]" />
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="alex@example.com"
                                    className="w-full bg-white/5 border border-white/10 text-white pl-10 pr-4 py-3 text-sm focus:border-[#E4F222]/70 focus:outline-none focus:bg-white/8 transition-all"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-[#7882a4] mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7882a4]" />
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="At least 8 characters"
                                    className="w-full bg-white/5 border border-white/10 text-white pl-10 pr-12 py-3 text-sm focus:border-[#E4F222]/70 focus:outline-none focus:bg-white/8 transition-all"
                                    required
                                    minLength={8}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7882a4] hover:text-white"
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <p className="text-[#7882a4] text-xs">
                            By creating an account you agree to our{" "}
                            <Link href="/terms-of-service" className="text-[#E4F222] hover:underline">Terms</Link> and{" "}
                            <Link href="/privacy-policy" className="text-[#E4F222] hover:underline">Privacy Policy</Link>.
                        </p>

                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-[#E4F222] text-[#010518] font-bold py-3.5 hover:bg-[#d4e01e] hover:shadow-[0_0_20px_rgba(228,242,34,0.3)] transition-all disabled:opacity-70"
                        >
                            {isLoading ? "Creating account..." : "Create Free Account"}
                        </motion.button>
                    </form>

                    <p className="text-center text-[#7882a4] text-sm mt-8">
                        Already have an account?{" "}
                        <Link href="/login" className="text-[#E4F222] hover:underline font-medium">
                            Sign in
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
