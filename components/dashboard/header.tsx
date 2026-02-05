"use client";

import { Search, Home, ChevronRight, Bell, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function DashboardHeader() {
    return (
        <header className="flex items-center justify-between mb-8">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-sm text-[#71717a]">
                <Home className="h-4 w-4" />
                <ChevronRight className="h-4 w-4 opacity-50" />
                <span className="hover:text-white transition-colors cursor-pointer">Overview</span>
                <ChevronRight className="h-4 w-4 opacity-50" />
                <span className="text-white font-medium">Dashboard</span>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl mx-8 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#71717a]" />
                <Input
                    placeholder="Search..."
                    className="w-full h-11 pl-11 bg-[#18181b] border-none rounded-2xl text-sm placeholder:text-[#52525b] focus-visible:ring-1 focus-visible:ring-indigo-500"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                    <kbd className="pointer-events-none inline-flex h-6 select-none items-center gap-1 rounded bg-[#27272a] px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                        <span className="text-xs">⌘</span>K
                    </kbd>
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl bg-[#18181b] text-[#71717a] hover:text-white">
                    <Bell className="h-5 w-5" />
                </Button>
                <div className="flex items-center gap-3 bg-[#18181b] px-3 py-1.5 rounded-xl border border-white/5">
                    <div className="text-right">
                        <div className="text-xs font-bold text-white">Your Wallet</div>
                        <div className="text-[10px] text-[#52525b] font-mono">0x00FD...FAB6</div>
                    </div>
                    <div className="h-7 w-7 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 border-2 border-[#18181b]"></div>
                </div>
            </div>
        </header>
    );
}
