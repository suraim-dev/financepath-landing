import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | FinancePath",
    description: "FinancePath values your privacy. This Privacy Policy explains how we collect, use, and protect your information.",
};

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-[#010518] text-white flex flex-col selection:bg-[#E4F222] selection:text-[#010518]">
            <Navbar />
            <main className="flex-1 pt-32 pb-24">
                <div className="max-w-3xl mx-auto px-6">
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold mb-4 tracking-tight">
                            Privacy Policy
                        </h1>
                        <p className="text-[#7882a4]">Effective Date: January 1, 2026</p>
                    </div>

                    <div className="glass p-8 md:p-12 prose prose-invert max-w-none text-[#7882a4] space-y-8">
                        <p className="text-lg">
                            FinancePath values your privacy. This Privacy Policy explains how we collect, use, and protect your information.
                        </p>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Account information (name, email)</li>
                                <li>Financial input data (income, debt, savings)</li>
                                <li>Usage data (interactions within the app)</li>
                                <li>Device information</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">How We Use Information</h2>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Generate personalized financial roadmaps</li>
                                <li>Improve product functionality</li>
                                <li>Provide customer support</li>
                                <li>Process subscriptions</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Data Protection</h2>
                            <p>
                                We prioritize the security of your financial context. We use industry-standard encryption and secure infrastructure to ensure your data remains protected both in transit and at rest.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Third-Party Services</h2>
                            <p className="mb-4">We may use third-party providers for essential application functions, including:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Hosting</li>
                                <li>Analytics</li>
                                <li>Payment processing</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Your Rights</h2>
                            <p className="mb-4">As a user, you hold specific rights regarding your personal data. You may:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Access your data</li>
                                <li>Request deletion</li>
                                <li>Update account information</li>
                            </ul>
                            <p className="mt-8 font-medium">
                                Contact us regarding your privacy rights: <a href="mailto:privacy@financepath.com" className="text-[#E4F222] hover:underline">privacy@financepath.com</a>
                            </p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
