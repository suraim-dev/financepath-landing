"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { TrendingUp, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { login } from "@/app/actions/auth";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleAction = async (formData: FormData) => {
        setIsLoading(true);
        setError("");
        const result = await login(formData);

        if (result?.error) {
            setError(result.error);
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#010518] flex">
            {/* Left: Form */}
            <div className="flex-1 flex items-center justify-center px-6 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 mb-12">
                        <div className="w-8 h-8 bg-[#E4F222] flex items-center justify-center">
                            <TrendingUp size={18} className="text-[#010518]" />
                        </div>
                        <span className="font-bold text-white text-lg">
                            Finance<span className="text-[#E4F222]">Path</span>
                        </span>
                    </Link>

                    <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
                    <p className="text-[#7882a4] mb-8">Sign in to your account to continue</p>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm px-4 py-3 mb-6">
                            {error}
                        </div>
                    )}

                    <form action={handleAction} className="space-y-4">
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
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 text-white pl-10 pr-12 py-3 text-sm focus:border-[#E4F222]/70 focus:outline-none focus:bg-white/8 transition-all"
                                    required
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

                        <div className="flex justify-end">
                            <Link href="#" className="text-[#E4F222] text-sm hover:underline">
                                Forgot password?
                            </Link>
                        </div>

                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-[#E4F222] text-[#010518] font-bold py-3.5 hover:bg-[#d4e01e] hover:shadow-[0_0_20px_rgba(228,242,34,0.3)] transition-all disabled:opacity-70"
                        >
                            {isLoading ? "Signing in..." : "Sign In"}
                        </motion.button>
                    </form>

                    <p className="text-center text-[#7882a4] text-sm mt-8">
                        Don&apos;t have an account?{" "}
                        <Link href="/signup" className="text-[#E4F222] hover:underline font-medium">
                            Get started free
                        </Link>
                    </p>
                </motion.div>
            </div>

            {/* Right: Visual */}
            <div className="hidden lg:flex flex-1 bg-[#0a0f2c] border-l border-white/5 items-center justify-center p-12">
                <div className="max-w-sm text-center">
                    <div className="w-16 h-16 bg-[#E4F222]/10 flex items-center justify-center mx-auto mb-6">
                        <TrendingUp size={32} className="text-[#E4F222]" />
                    </div>
                    <h2 className="text-white text-2xl font-bold mb-4">
                        Your roadmap is waiting
                    </h2>
                    <p className="text-[#7882a4]">
                        Track your progress, complete steps, and watch your financial level grow.
                    </p>
                </div>
            </div>
        </div>
    );
}
