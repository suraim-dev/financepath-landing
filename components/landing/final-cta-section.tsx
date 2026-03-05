"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCTASection() {
    return (
        <section className="py-28 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(228,242,34,0.08),transparent)] pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 text-center relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-[#E4F222]/10 border border-[#E4F222]/20 px-4 py-1.5 mb-8">
                        <span className="text-[#E4F222] text-sm font-medium">
                            Start building your financial future today
                        </span>
                    </div>

                    <h2 className="text-5xl lg:text-[60px] font-bold text-white mb-6 leading-[1.1]">
                        Your financial plan.
                        <br />
                        <span className="text-gradient">One question at a time.</span>
                    </h2>

                    <p className="text-[#7882a4] text-xl max-w-xl mx-auto mb-12">
                        Join over 12,000 people who stopped feeling overwhelmed and started
                        making real progress with FinancePath.
                    </p>

                    {/* CTA */}
                    <motion.div
                        className="flex flex-wrap gap-4 justify-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <Link
                            href="/signup"
                            className="flex items-center gap-2 bg-[#E4F222] text-[#010518] font-bold text-base px-10 py-4 hover:bg-[#d4e01e] hover:shadow-lime-glow transition-all"
                        >
                            Get Started — It's Free
                            <ArrowRight size={18} />
                        </Link>
                        <Link
                            href="/pricing"
                            className="flex items-center gap-2 border border-white/15 text-white font-medium text-base px-8 py-4 hover:bg-white/5 transition-all"
                        >
                            See Pricing
                        </Link>
                    </motion.div>

                    <p className="text-[#7882a4] text-sm mt-6">
                        No credit card required. Free plan includes your full roadmap preview.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
