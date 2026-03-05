"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, TrendingUp } from "lucide-react";

const navLinks = [
    { label: "Features", href: "/#features" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Pricing", href: "/pricing" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? "bg-[#010518]/95 backdrop-blur-xl"
                : "bg-transparent"
                }`}
        >
            <div className="max-w-full px-6 py-4 flex items-center">
                {/* Logo — pushed to far left */}
                <Link href="/" className="flex items-center gap-2 group mr-auto pl-12 lg:pl-24">
                    <div className="w-8 h-8 bg-[#E4F222] flex items-center justify-center">
                        <TrendingUp size={18} className="text-[#010518]" />
                    </div>
                    <span className="font-bold text-white text-lg tracking-tight">
                        Finance<span className="text-[#E4F222]">Path</span>
                    </span>
                </Link>

                {/* Desktop Nav — centered */}
                <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-[#7882a4] hover:text-white text-sm font-medium transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Right Actions — pushed to far right */}
                <div className="hidden md:flex items-center gap-3 ml-auto pr-12 lg:pr-24">
                    <Link
                        href="/login"
                        className="text-[#7882a4] hover:text-white text-sm font-medium px-4 py-2 transition-colors"
                    >
                        Sign In
                    </Link>
                    <Link
                        href="/signup"
                        className="bg-[#E4F222] text-[#010518] text-sm font-semibold px-5 py-2 hover:bg-[#d4e01e] transition-all hover:shadow-[0_0_20px_rgba(228,242,34,0.3)]"
                    >
                        Get Started
                    </Link>
                </div>

                {/* Mobile menu toggle */}
                <button
                    className="md:hidden text-white ml-auto"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#0a0f2c] border-t border-white/5"
                    >
                        <div className="px-6 py-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-[#7882a4] hover:text-white text-base font-medium py-2"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-4 flex flex-col gap-3">
                                <Link
                                    href="/login"
                                    className="text-center border border-white/10 text-white py-3 text-sm font-medium"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/signup"
                                    className="text-center bg-[#E4F222] text-[#010518] py-3 text-sm font-semibold"
                                >
                                    Get Started Free
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
