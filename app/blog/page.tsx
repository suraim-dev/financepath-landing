import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
    title: "Blog & Insights | FinancePath",
    description: "Insights for smarter financial decisions. Simple budgeting, debt management, and investing advice.",
};

const CATEGORIES = [
    "Budgeting",
    "Debt Management",
    "Saving & Emergency Funds",
    "Investing Basics",
    "Financial Mindset"
];

const ARTICLES = [
    {
        title: "How to Build Your First Emergency Fund",
        description: "A beginner-friendly breakdown of where to start and how much to save.",
        author: "FinancePath Team",
        date: "March 1, 2026",
        readTime: "5 minute read",
        category: "Saving & Emergency Funds",
        slug: "#"
    },
    {
        title: "Debt Snowball vs Debt Avalanche",
        description: "Understanding which strategy works best for your specific situation.",
        author: "Sarah Jenkins",
        date: "February 24, 2026",
        readTime: "8 minute read",
        category: "Debt Management",
        slug: "#"
    },
    {
        title: "Investing for Beginners Without Overwhelm",
        description: "A structured approach to starting small and building confidence.",
        author: "Marcus Doe",
        date: "February 12, 2026",
        readTime: "6 minute read",
        category: "Investing Basics",
        slug: "#"
    }
];

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-[#010518] text-white flex flex-col selection:bg-[#E4F222] selection:text-[#010518]">
            <Navbar />
            <main className="flex-1 pt-32 pb-24">
                <div className="max-w-5xl mx-auto px-6">
                    {/* Hero Section */}
                    <div className="mb-16">
                        <div className="inline-flex items-center gap-2 bg-[#E4F222]/10 border border-[#E4F222]/20 px-3 py-1 rounded-full mb-6">
                            <BookOpen size={14} className="text-[#E4F222]" />
                            <span className="text-[#E4F222] text-xs font-semibold uppercase tracking-wider">Our Blog</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                            Insights for Smarter <br className="hidden md:block" /> <span className="text-[#E4F222]">Financial Decisions</span>
                        </h1>
                    </div>

                    {/* Categories */}
                    <div className="flex flex-wrap gap-3 mb-16">
                        {CATEGORIES.map((category, idx) => (
                            <button key={idx} className="bg-white/5 border border-white/10 text-[#7882a4] text-sm px-5 py-2.5 hover:text-white hover:border-white/20 transition-all">
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Articles Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {ARTICLES.map((article, idx) => (
                            <Link href={article.slug} key={idx} className="group glass flex flex-col h-full hover:border-[#E4F222]/30 transition-colors">
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="text-[#E4F222] text-xs font-semibold uppercase tracking-wider">{article.category}</span>
                                    </div>
                                    <h2 className="text-xl font-bold text-white mb-3 group-hover:text-[#E4F222] transition-colors leading-tight">
                                        {article.title}
                                    </h2>
                                    <p className="text-[#7882a4] text-sm leading-relaxed mb-6 flex-1">
                                        {article.description}
                                    </p>

                                    <div className="pt-6 border-t border-white/5 mt-auto">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-white text-sm font-medium">{article.author}</p>
                                                <p className="text-[#7882a4] text-xs mt-1">{article.date}</p>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-[#7882a4] text-xs">
                                                <Clock size={12} />
                                                {article.readTime}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
