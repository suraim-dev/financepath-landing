import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/top-bar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex transition-colors duration-300" style={{ backgroundColor: 'var(--dash-bg)' }}>
            <Sidebar />
            <div className="flex-1 ml-64 flex flex-col min-h-screen">
                <TopBar />
                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
