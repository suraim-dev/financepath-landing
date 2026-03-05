"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { mockFAQ } from "@/lib/mock-data";

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="relative py-24">
            {/* Top blur transition — matching PricingPreviewSection bottom */}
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
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-[380px_1fr] gap-16 items-start">
                    {/* Left: sticky title column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:sticky lg:top-32"
                    >
                        <span className="text-[#E4F222] text-sm font-semibold uppercase tracking-widest mb-6 block">
                            FAQ
                        </span>
                        <h2 className="text-4xl lg:text-[44px] font-bold text-white leading-[1.15]">
                            Questions?{" "}
                            <span className="text-[#E4F222]">6 things</span> to know in{" "}
                            <span className="text-[#E4F222]">5 minutes</span> or less.
                        </h2>
                        <p className="text-[#7882a4] mt-5 text-base leading-relaxed">
                            Everything you need to know about FinancePath and how it helps you build financial clarity.
                        </p>
                    </motion.div>

                    {/* Right: accordion */}
                    <div className="space-y-4">
                        {mockFAQ.map((item, i) => (
                            <motion.div
                                key={item.question}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                    className="w-full flex items-center justify-between py-5 text-left gap-6 group"
                                    aria-expanded={openIndex === i}
                                >
                                    <span className="text-white font-medium text-base group-hover:text-[#E4F222] transition-colors">
                                        {item.question}
                                    </span>
                                    <motion.div
                                        animate={{ rotate: openIndex === i ? 180 : 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="shrink-0"
                                    >
                                        <ChevronDown
                                            size={18}
                                            className={`transition-colors ${openIndex === i ? "text-[#E4F222]" : "text-[#7882a4]"}`}
                                        />
                                    </motion.div>
                                </button>

                                <AnimatePresence>
                                    {openIndex === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="text-[#7882a4] leading-relaxed pb-5 text-sm">
                                                {item.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
