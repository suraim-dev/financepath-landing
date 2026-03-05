"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const testimonials = [
    {
        name: "Sarah M.",
        role: "Nurse, 29",
        quote:
            "I had $18k in debt and no savings. FinancePath gave me a clear order of what to do first. 8 months later, I have an emergency fund and I'm attacking my debt.",
        stars: 5,
    },
    {
        name: "James K.",
        role: "Software Engineer, 26",
        quote:
            "I was making $85k and still living paycheck to paycheck. Embarrassing but true. FinancePath helped me figure out where it was all going and what to fix.",
        stars: 5,
    },
    {
        name: "Maria L.",
        role: "Teacher, 34",
        quote:
            "Finally a tool that doesn't assume I know what a Roth IRA is. The step-by-step is exactly what I needed to not feel overwhelmed.",
        stars: 5,
    },
    {
        name: "David R.",
        role: "Freelancer, 31",
        quote:
            "As a freelancer with irregular income, budgeting felt impossible. FinancePath showed me exactly what to prioritize each month. Game changer.",
        stars: 5,
    },
    {
        name: "Priya S.",
        role: "Marketing Manager, 28",
        quote:
            "I went from zero financial literacy to confidently investing within 6 months. The roadmap breaks it down in a way that actually makes sense.",
        stars: 5,
    },
    {
        name: "Tom A.",
        role: "Recent Grad, 23",
        quote:
            "Student loans felt overwhelming until FinancePath showed me exactly which payments to prioritize and how long it would take. Now I have a real plan.",
        stars: 5,
    },
];

// Duplicate for seamless loop
const allTestimonials = [...testimonials, ...testimonials];

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
    return (
        <div className="glass p-8 card-hover w-[340px] shrink-0 mx-3">
            <Quote size={24} className="text-[#E4F222]/40 mb-4" />
            <p className="text-white leading-relaxed mb-6 text-sm italic">
                &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-white font-semibold">{t.name}</p>
                    <p className="text-[#7882a4] text-sm">{t.role}</p>
                </div>
                <div className="flex gap-0.5">
                    {Array.from({ length: t.stars }).map((_, j) => (
                        <Star key={j} size={14} className="text-[#E4F222] fill-[#E4F222]" />
                    ))}
                </div>
            </div>
        </div>
    );
}

export function SocialProofSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [paused, setPaused] = useState(false);

    // Pause marquee animation when section is off-screen (saves CPU/GPU)
    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => setPaused(!entry.isIntersecting),
            { threshold: 0 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return (
        <section ref={sectionRef} className="relative min-h-screen flex flex-col justify-center overflow-hidden">
            {/* Top blur transition — matching FeaturesSection bottom */}
            <div
                className="absolute top-0 left-0 right-0 h-32 z-10 pointer-events-none"
                style={{
                    background: "linear-gradient(to top, transparent, #0a0f2c)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    maskImage: "linear-gradient(to top, transparent, black)",
                    WebkitMaskImage: "linear-gradient(to top, transparent, black)",
                }}
            />
            <div className="max-w-7xl mx-auto px-6">
                {/* Stats bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
                >
                    {[
                        { value: "12,000+", label: "Users on roadmaps" },
                        { value: "$4.2M", label: "Debt tracked & paid" },
                        { value: "93%", label: "Said it reduced anxiety" },
                        { value: "4.9/5", label: "Average rating" },
                    ].map((stat) => (
                        <div key={stat.label} className="glass p-6 text-center">
                            <p className="text-3xl font-bold text-[#E4F222] mb-1">{stat.value}</p>
                            <p className="text-[#7882a4] text-sm">{stat.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <span className="text-[#E4F222] text-sm font-semibold uppercase tracking-widest mb-4 block">
                        Real Stories
                    </span>
                    <h2 className="text-4xl lg:text-[48px] font-bold text-white">
                        People just like you
                    </h2>
                </motion.div>
            </div>

            {/* Marquee — edge-to-edge */}
            <div className="relative">
                {/* Left fade */}
                <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[#010518] to-transparent pointer-events-none" />
                {/* Right fade */}
                <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[#010518] to-transparent pointer-events-none" />

                {/* Marquee track — uses global @keyframes marquee from globals.css */}
                <div
                    className="flex"
                    style={{
                        width: "max-content",
                        animation: `marquee 40s linear infinite`,
                        animationPlayState: paused ? "paused" : "running",
                    }}
                >
                    {allTestimonials.map((t, i) => (
                        <TestimonialCard key={i} t={t} />
                    ))}
                </div>
            </div>

            {/* Bottom blur transition — fading into PricingPreviewSection */}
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
