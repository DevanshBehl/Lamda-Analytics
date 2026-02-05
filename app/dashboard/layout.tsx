import { Sidebar } from "@/components/dashboard/sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background font-sans selection:bg-indigo-500/30">
            <Sidebar />
            <main className="pl-64 min-h-screen w-full relative">
                {children}
            </main>
        </div>
    );
}
