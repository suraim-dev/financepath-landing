import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms of Service | FinancePath",
    description: "Acceptance of terms, description of service, and user responsibilities.",
};

export default function TermsOfServicePage() {
    return (
        <div className="min-h-screen bg-[#010518] text-white flex flex-col selection:bg-[#E4F222] selection:text-[#010518]">
            <Navbar />
            <main className="flex-1 pt-32 pb-24">
                <div className="max-w-3xl mx-auto px-6">
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold mb-4 tracking-tight">
                            Terms of Service
                        </h1>
                        <p className="text-[#7882a4]">Effective Date: January 1, 2026</p>
                    </div>

                    <div className="glass p-8 md:p-12 prose prose-invert max-w-none text-[#7882a4] space-y-8">
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Acceptance of Terms</h2>
                            <p>
                                By accessing or using the FinancePath application, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access the service.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Description of Service</h2>
                            <p>
                                FinancePath provides educational financial planning tools and algorithmic roadmap generation based on user inputs. The product is designed to structured basic personal finance concepts.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Not Financial Advice</h2>
                            <div className="p-4 border-l-2 border-[#E4F222] bg-[#E4F222]/5 text-white/90">
                                FinancePath does not provide licensed financial, investment, or legal advice. The roadmaps and priority actions suggested by our platform are strictly for educational and organizational purposes. You are solely responsible for executing any financial decisions.
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">User Responsibilities</h2>
                            <p>
                                You agree to provide accurate information and use the platform responsibly. You must not attempt to breach security measures or extract data not belonging to your account.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Subscription Terms</h2>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>FinancePath operates on monthly or yearly billing cycles.</li>
                                <li>You may cancel your subscription anytime via the billing portal.</li>
                                <li>No refunds are provided for partial billing cycles unless required by local law.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Limitation of Liability</h2>
                            <p>
                                FinancePath and its operators shall not be held responsible for financial losses, missed opportunities, or damages resulting from decisions made based on platform guidance or tool calculations.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Governing Law</h2>
                            <p>
                                These Terms are governed by and construed in accordance with the applicable laws of the operating jurisdiction, without regard to its conflict of law provisions.
                            </p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
