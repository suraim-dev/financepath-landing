"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";
import { mockPricingTiers } from "@/lib/mock-data";

export function PricingPreviewSection() {
    return (
        <section className="relative min-h-screen flex items-center bg-[#0a0f2c]">
            {/* Top blur transition — matching SocialProofSection bottom */}
            <div
                className="absolute top-0 left-0 right-0 h-32 z-10 pointer-events-none"
                style={{
                    background: "linear-gradient(to top, transparent, #010518)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    maskImage: "linear-gradient(to top, transparent, black)",
                    WebkitMaskImage: "linear-gradient(to top, transparent, black)",
                }}
            />
            <div className="max-w-5xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-[#E4F222] text-sm font-semibold uppercase tracking-widest mb-4 block">
                        Pricing
                    </span>
                    <h2 className="text-4xl lg:text-[48px] font-bold text-white mb-4">
                        Plans that grow with you
                    </h2>
                    <p className="text-[#7882a4] text-lg">
                        Start for free. Upgrade when you're ready.
                    </p>
                </motion.div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    {mockPricingTiers.map((tier, i) => (
                        <motion.div
                            key={tier.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            className={`relative p-8 card-hover ${tier.isHighlighted
                                ? "bg-[#E4F222]/5 border border-[#E4F222]/30 shadow-lime-glow"
                                : "glass"
                                }`}
                        >
                            {tier.isHighlighted && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E4F222] text-[#010518] text-xs font-bold px-4 py-1">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className="mb-6">
                                <p className="text-[#7882a4] text-sm mb-1">{tier.name}</p>
                                <div className="flex items-end gap-1">
                                    <span className="text-4xl font-bold text-white">
                                        {tier.monthlyPrice === 0 ? "Free" : `$${tier.monthlyPrice}`}
                                    </span>
                                    {tier.monthlyPrice > 0 && (
                                        <span className="text-[#7882a4] text-sm mb-1">/month</span>
                                    )}
                                </div>
                            </div>

                            <ul className="space-y-3 mb-8">
                                {tier.features.slice(0, 4).map((feature) => (
                                    <li key={feature} className="flex items-start gap-2 text-sm">
                                        <Check size={14} className="text-[#E4F222] mt-0.5 shrink-0" />
                                        <span className="text-[#7882a4]">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/pricing"
                                className={`block text-center py-3 text-sm font-semibold transition-all ${tier.isHighlighted
                                    ? "bg-[#E4F222] text-[#010518] hover:bg-[#d4e01e] hover:shadow-lime-glow-sm"
                                    : "border border-white/15 text-white hover:bg-white/5"
                                    }`}
                            >
                                {tier.ctaLabel}
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-center mt-8"
                >
                    <Link href="/pricing" className="text-[#E4F222] text-sm hover:underline">
                        View full pricing details →
                    </Link>
                </motion.div>
            </div>

            {/* Bottom blur transition — fading into FAQSection */}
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
