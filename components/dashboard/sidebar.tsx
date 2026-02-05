"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutGrid,
    Wallet,
    PieChart,
    Activity,
    ArrowLeftRight,
    User,
    Settings,
    HelpCircle,
    LogOut,
    ChevronLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navGroups = [
    {
        title: "Overview",
        items: [
            { icon: LayoutGrid, label: "Dashboard", href: "/dashboard" },
        ],
    },
    {
        title: "Account",
        items: [
            { icon: PieChart, label: "Agents", href: "/dashboard/agents" },
            { icon: Wallet, label: "Routes", href: "/dashboard/routes" },
            { icon: User, label: "Profile", href: "/dashboard/profile" },
        ],
    },
    {
        title: "Activity",
        items: [
            { icon: Activity, label: "Analytics", href: "/dashboard/analytics" },
            { icon: ArrowLeftRight, label: "Transactions", href: "/dashboard/transactions" },
        ],
    },
    {
        title: "Others",
        items: [
            { icon: HelpCircle, label: "Support", href: "/dashboard/support" },
            { icon: Settings, label: "Settings", href: "/dashboard/settings" },
        ],
    },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-background border-r border-[#1f1f22] flex flex-col p-6">
            {/* Header / Logo */}
            <div className="flex items-center justify-between mb-8">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <Activity className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-lg font-bold tracking-tight text-white group-hover:text-indigo-400 transition-colors">
                            Lamda
                        </span>
                        <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                            AI Powered
                        </span>
                    </div>
                </Link>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                    <ChevronLeft className="h-4 w-4" />
                </Button>
            </div>

            {/* Welcome Section */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-1">
                    Welcome
                    <br />
                    Back, Jason
                </h2>
                <p className="text-xs text-[#52525b] mt-2">
                    Last login: 15 Jun 2025
                </p>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto -mx-2 px-2 space-y-8 custom-scrollbar">
                {navGroups.map((group, idx) => (
                    <div key={idx}>
                        <h3 className="text-xs font-semibold text-[#52525b] mb-3 px-3">
                            {group.title}
                        </h3>
                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link key={item.href} href={item.href} className="block">
                                        <Button
                                            variant="ghost"
                                            className={cn(
                                                "w-full justify-start h-11 px-3 rounded-xl transition-all duration-200 group",
                                                isActive
                                                    ? "bg-gradient-to-r from-[#18181b] to-transparent text-white border-l-2 border-indigo-500"
                                                    : "text-[#a1a1aa] hover:text-white hover:bg-[#18181b]"
                                            )}
                                        >
                                            <item.icon className={cn(
                                                "h-5 w-5 mr-3 transition-colors",
                                                isActive ? "text-indigo-400" : "text-[#71717a] group-hover:text-white"
                                            )} />
                                            <span className="font-medium text-sm">{item.label}</span>
                                            {isActive && (
                                                <div className="ml-auto w-1 h-4 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                                            )}
                                        </Button>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Logout */}
            <div className="mt-4 pt-4 border-t border-[#1f1f22]">
                <Link href="/signin">
                    <Button variant="ghost" className="w-full justify-start text-[#a1a1aa] hover:text-red-400 hover:bg-red-500/10">
                        <LogOut className="h-5 w-5 mr-3" />
                        Log out
                    </Button>
                </Link>
            </div>
        </aside>
    );
}
