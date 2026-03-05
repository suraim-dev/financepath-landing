import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Metadata } from "next";
import Link from "next/link";
import { Target, Shield, BookOpen, Heart, TrendingUp, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
    title: "About Us | FinancePath",
    description: "FinancePath was created to eliminate financial overwhelm and replace it with structured, actionable clarity.",
};

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#010518] text-white flex flex-col selection:bg-[#E4F222] selection:text-[#010518]">
            <Navbar />
            <main className="flex-1 pt-32 pb-24">
                <div className="max-w-4xl mx-auto px-6">
                    {/* Hero Section */}
                    <div className="text-center mb-24">
                        <div className="inline-flex items-center gap-2 bg-[#E4F222]/10 border border-[#E4F222]/20 px-3 py-1 rounded-full mb-6">
                            <TrendingUp size={14} className="text-[#E4F222]" />
                            <span className="text-[#E4F222] text-xs font-semibold uppercase tracking-wider">About Us</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                            Building Financial <span className="text-[#E4F222]">Clarity</span> for Everyone
                        </h1>
                        <p className="text-lg md:text-xl text-[#7882a4] max-w-2xl mx-auto leading-relaxed">
                            FinancePath was created to eliminate financial overwhelm and replace it with structured, actionable clarity.
                        </p>
                    </div>

                    {/* Mission */}
                    <div className="glass p-8 md:p-12 mb-16 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#E4F222]"></div>
                        <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                        <p className="text-[#7882a4] mb-6 text-lg leading-relaxed">
                            Our mission is simple: <strong className="text-white">Make personal finance structured, accessible, and actionable for beginners.</strong>
                        </p>
                        <p className="text-[#7882a4] mb-4">We believe financial stability should not require:</p>
                        <ul className="space-y-3 mb-6">
                            {[
                                "Advanced degrees",
                                "Complex spreadsheets",
                                "Expensive advisors"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-[#7882a4]">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#E4F222]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <p className="text-white font-medium">It should require a clear next step.</p>
                    </div>

                    {/* Why We Built It & Approach */}
                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        <div className="glass p-8">
                            <h2 className="text-2xl font-bold mb-4">Why We Built FinancePath</h2>
                            <p className="text-[#7882a4] mb-4">Most financial platforms either:</p>
                            <ul className="space-y-3 mb-6">
                                <li className="flex items-center gap-3 text-[#7882a4]">
                                    <span className="text-[#E4F222]/50 text-sm">01</span> Educate without guiding action
                                </li>
                                <li className="flex items-center gap-3 text-[#7882a4]">
                                    <span className="text-[#E4F222]/50 text-sm">02</span> Provide tools without direction
                                </li>
                            </ul>
                            <p className="text-[#7882a4] leading-relaxed">
                                FinancePath combines both into a step-by-step operating system designed for real life.
                            </p>
                        </div>
                        <div className="glass p-8 border-t-2 border-[#E4F222]/30 bg-gradient-to-b from-[#E4F222]/5 to-transparent">
                            <h2 className="text-2xl font-bold mb-4">Our Approach</h2>
                            <p className="text-[#7882a4] mb-6 leading-relaxed">
                                Every roadmap is structured logically: <span className="text-white block mt-2 font-medium">Emergency fund → Debt control → Stability → Growth → Optimization.</span>
                            </p>
                            <ul className="space-y-3">
                                {[
                                    "Simplicity over complexity",
                                    "Action over theory",
                                    "Progress over perfection",
                                    "Transparency over hype"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-white text-sm font-medium">
                                        <TrendingUp size={16} className="text-[#E4F222]" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Our Values */}
                    <div className="mb-24">
                        <h2 className="text-3xl font-bold mb-10 text-center">Our Values</h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                { title: "Clarity", desc: "Clear next actions.", icon: Target },
                                { title: "Security", desc: "Your financial data stays protected.", icon: Shield },
                                { title: "Education", desc: "Empower through understanding.", icon: BookOpen },
                                { title: "Integrity", desc: "No hidden agendas.", icon: Heart },
                                { title: "Long-Term Thinking", desc: "Sustainable growth over quick wins.", icon: TrendingUp },
                            ].map((v, i) => (
                                <div key={i} className="glass p-6 group hover:-translate-y-1 transition-transform">
                                    <div className="w-10 h-10 bg-white/5 flex items-center justify-center mb-4 group-hover:bg-[#E4F222]/10 transition-colors">
                                        <v.icon size={20} className="text-[#E4F222]" />
                                    </div>
                                    <h3 className="text-white font-bold mb-2">{v.title}</h3>
                                    <p className="text-[#7882a4] text-sm">{v.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Vision & CTA */}
                    <div className="glass-lime p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-6">Our Vision</h2>
                        <p className="text-[#7882a4] text-lg max-w-2xl mx-auto leading-relaxed mb-10">
                            We envision a world where financial literacy isn't optional — it's structured, guided, and accessible.
                        </p>
                        <Link href="/pricing" className="inline-flex items-center gap-2 bg-[#E4F222] text-[#010518] text-sm font-bold px-8 py-4 hover:bg-[#d4e01e] hover:shadow-lime-glow transition-all uppercase tracking-wide">
                            Start Your Financial Plan <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
