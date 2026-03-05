"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { mockPricingTiers } from "@/lib/mock-data";
import { Check } from "lucide-react";

export default function PricingPage() {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-[#010518] pt-28 pb-24">
                <div className="max-w-6xl mx-auto px-6">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <span className="text-[#E4F222] text-sm font-semibold uppercase tracking-widest mb-4 block">
                            Pricing
                        </span>
                        <h1 className="text-5xl lg:text-[64px] font-bold text-white mb-4">
                            Simple Pricing
                        </h1>
                        <p className="text-[#7882a4] text-xl max-w-xl mx-auto">
                            Start for free. No surprises. Cancel anytime.
                        </p>
                    </motion.div>

                    {/* Billing Toggle */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center justify-center gap-4 mb-16"
                    >
                        <span className={`text-sm font-medium ${!isYearly ? "text-white" : "text-[#7882a4]"}`}>
                            Monthly
                        </span>
                        <button
                            onClick={() => setIsYearly(!isYearly)}
                            className={`relative w-12 h-6 transition-colors ${isYearly ? "bg-[#E4F222]" : "bg-white/10"
                                }`}
                            aria-label="Toggle billing period"
                        >
                            <div
                                className={`absolute top-1 w-4 h-4 bg-[#010518] transition-all ${isYearly ? "left-7" : "left-1"
                                    }`}
                            />
                        </button>
                        <span className={`text-sm font-medium flex items-center gap-2 ${isYearly ? "text-white" : "text-[#7882a4]"}`}>
                            Yearly
                            <span className="bg-[#E4F222]/15 text-[#E4F222] text-xs px-2 py-0.5 font-bold">
                                SAVE 20%
                            </span>
                        </span>
                    </motion.div>

                    {/* Pricing Cards */}
                    <div className="grid md:grid-cols-3 gap-6 mb-16">
                        {mockPricingTiers.map((tier, i) => {
                            const price = isYearly
                                ? Math.round(tier.yearlyPrice / 12)
                                : tier.monthlyPrice;
                            return (
                                <motion.div
                                    key={tier.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.15 }}
                                    className={`relative p-8 flex flex-col card-hover ${tier.isHighlighted
                                        ? "bg-[#E4F222]/5 border border-[#E4F222]/30 shadow-lime-glow"
                                        : "glass"
                                        }`}
                                >
                                    {tier.isHighlighted && (
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E4F222] text-[#010518] text-xs font-bold px-4 py-1">
                                            MOST POPULAR
                                        </div>
                                    )}

                                    {/* Plan name & price */}
                                    <div className="mb-6">
                                        <p className="text-white font-bold text-lg mb-1">{tier.name}</p>
                                        <p className="text-[#7882a4] text-sm mb-4">{tier.description}</p>
                                        <div className="flex items-end gap-1">
                                            <span className="text-5xl font-bold text-white">
                                                {price === 0 ? "Free" : `$${price}`}
                                            </span>
                                            {price > 0 && (
                                                <span className="text-[#7882a4] text-sm mb-2">/month</span>
                                            )}
                                        </div>
                                        {isYearly && price > 0 && (
                                            <p className="text-[#7882a4] text-xs mt-1">
                                                Billed ${tier.yearlyPrice}/year
                                            </p>
                                        )}
                                    </div>

                                    {/* Features */}
                                    <ul className="space-y-3 mb-8 flex-1">
                                        {tier.features.map((feature) => (
                                            <li key={feature} className="flex items-start gap-3 text-sm">
                                                <Check
                                                    size={15}
                                                    className={`mt-0.5 shrink-0 ${tier.isHighlighted ? "text-[#E4F222]" : "text-[#7882a4]"
                                                        }`}
                                                />
                                                <span className="text-[#7882a4]">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* CTA */}
                                    <Link
                                        href="/signup"
                                        className={`block text-center py-3.5 font-bold transition-all text-sm ${tier.isHighlighted
                                            ? "bg-[#E4F222] text-[#010518] hover:bg-[#d4e01e] hover:shadow-lime-glow-sm"
                                            : "border border-white/15 text-white hover:bg-white/5"
                                            }`}
                                    >
                                        {tier.ctaLabel}
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* FAQ blurb */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-center"
                    >
                        <p className="text-[#7882a4] text-sm">
                            Have questions?{" "}
                            <Link href="/#faq" className="text-[#E4F222] hover:underline">
                                Read our FAQ
                            </Link>{" "}
                            or{" "}
                            <a href="mailto:hello@financepath.app" className="text-[#E4F222] hover:underline">
                                contact us
                            </a>
                        </p>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </>
    );
}
