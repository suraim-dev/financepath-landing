import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Metadata } from "next";
import Link from "next/link";
import { Briefcase, ArrowUpRight, Globe, Code, PenTool, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
    title: "Careers | FinancePath",
    description: "Build the future of financial clarity. Join our remote-first team.",
};

const OPEN_ROLES = [
    {
        title: "Frontend Engineer (Remote)",
        description: "Build intuitive financial interfaces for millions.",
        department: "Engineering",
        icon: Code
    },
    {
        title: "Product Designer",
        description: "Craft elegant financial experiences.",
        department: "Design",
        icon: PenTool
    },
    {
        title: "Growth Marketer",
        description: "Help bring structured financial clarity to the world.",
        department: "Marketing",
        icon: TrendingUp
    }
];

export default function CareersPage() {
    return (
        <div className="min-h-screen bg-[#010518] text-white flex flex-col selection:bg-[#E4F222] selection:text-[#010518]">
            <Navbar />
            <main className="flex-1 pt-32 pb-24">
                <div className="max-w-4xl mx-auto px-6">
                    {/* Hero Section */}
                    <div className="text-center mb-24">
                        <div className="inline-flex items-center gap-2 bg-[#E4F222]/10 border border-[#E4F222]/20 px-3 py-1 rounded-full mb-6">
                            <Briefcase size={14} className="text-[#E4F222]" />
                            <span className="text-[#E4F222] text-xs font-semibold uppercase tracking-wider">Careers</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                            Build the Future of <br /> <span className="text-[#E4F222]">Financial Clarity</span>
                        </h1>
                        <p className="text-lg md:text-xl text-[#7882a4] max-w-2xl mx-auto leading-relaxed">
                            We are building a product that impacts real lives. Join us in making personal finance structured, accessible, and actionable.
                        </p>
                    </div>

                    {/* Why Work With Us */}
                    <div className="grid md:grid-cols-2 gap-12 mb-24">
                        <div>
                            <h2 className="text-2xl font-bold mb-6">Why Work With Us</h2>
                            <p className="text-[#7882a4] leading-relaxed mb-6">
                                At FinancePath, you'll work on:
                            </p>
                            <ul className="space-y-4">
                                {["Meaningful financial tools", "Clean, elegant product design", "Long-term product vision"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-white">
                                        <div className="w-1.5 h-1.5 bg-[#E4F222] rounded-full" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="glass p-8 border-t-2 border-[#E4F222]/30 bg-gradient-to-b from-[#E4F222]/5 to-transparent">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <Globe className="text-[#E4F222]" size={20} /> We believe in:
                            </h3>
                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { title: "Remote-first", desc: "Work from anywhere" },
                                    { title: "Ownership", desc: "Take charge of projects" },
                                    { title: "Communication", desc: "Clear & async workflows" },
                                    { title: "High Standards", desc: "Quality in everything" }
                                ].map((item, i) => (
                                    <div key={i}>
                                        <p className="text-white font-medium text-sm mb-1">{item.title}</p>
                                        <p className="text-[#7882a4] text-xs">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Open Roles */}
                    <div className="mb-24">
                        <h2 className="text-3xl font-bold mb-10">Open Roles</h2>
                        <div className="space-y-4">
                            {OPEN_ROLES.map((role, idx) => (
                                <Link href="#" key={idx} className="block glass p-6 md:p-8 card-hover group border-l-2 border-transparent hover:border-[#E4F222]">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-[#E4F222]/10 transition-colors">
                                                <role.icon size={20} className="text-[#E4F222]" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3 mb-1">
                                                    <h3 className="text-xl font-bold text-white group-hover:text-[#E4F222] transition-colors">{role.title}</h3>
                                                    <span className="bg-white/5 text-[#7882a4] text-xs px-2 py-0.5">{role.department}</span>
                                                </div>
                                                <p className="text-[#7882a4] text-sm">{role.description}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 text-[#E4F222] text-sm font-semibold shrink-0">
                                            View Role <ArrowUpRight size={16} />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Open Application */}
                    <div className="glass-lime p-10 text-center">
                        <h3 className="text-2xl font-bold mb-4">Don't See Your Role?</h3>
                        <p className="text-[#7882a4] mb-8 max-w-lg mx-auto">
                            We are always looking for exceptional individuals to join our journey. If you fit our culture, we want to hear from you.
                        </p>
                        <a href="mailto:careers@financepath.com" className="inline-flex items-center gap-2 bg-[#E4F222] text-[#010518] text-sm font-bold px-8 py-4 hover:bg-[#d4e01e] hover:shadow-lime-glow transition-all uppercase tracking-wide">
                            Email careers@financepath.com
                        </a>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
