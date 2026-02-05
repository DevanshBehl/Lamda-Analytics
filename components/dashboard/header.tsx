"use client";

import { Search, Home, ChevronRight, Bell, Settings, Activity } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function DashboardHeader() {
    return (
        <header className="flex items-center justify-between mb-8">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-sm text-[#71717a]">
                <Home className="h-4 w-4" />
                <ChevronRight className="h-4 w-4 opacity-50" />
                <span className="hover:text-white transition-colors cursor-pointer">Supply Chain</span>
                <ChevronRight className="h-4 w-4 opacity-50" />
                <span className="text-white font-medium">Risk Dashboard</span>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl mx-8 relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#71717a] group-focus-within:text-indigo-400 transition-colors" />
                <Input
                    placeholder="Search nodes, routes, or agents..."
                    className="w-full h-11 pl-11 bg-[#18181b] border-none rounded-2xl text-sm placeholder:text-[#52525b] focus-visible:ring-1 focus-visible:ring-indigo-500 transition-all duration-300 hover:shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)]"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                    <kbd className="pointer-events-none inline-flex h-6 select-none items-center gap-1 rounded bg-[#27272a] px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                        <span className="text-xs">⌘</span>K
                    </kbd>
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-xl bg-[#18181b] text-[#71717a] hover:text-white relative overflow-hidden group transition-all duration-300 hover:shadow-[0_0_20px_-5px_rgba(99,102,241,0.4)]"
                    >
                        <Bell className="h-5 w-5 relative z-10" />
                        {/* Notification dot */}
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                        {/* Shimmer effect */}
                        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    </Button>
                </motion.div>
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-3 bg-[#18181b] px-3 py-1.5 rounded-xl border border-white/5 cursor-pointer relative overflow-hidden group transition-all duration-300 hover:shadow-[0_0_25px_-5px_rgba(34,197,94,0.3)] hover:border-green-500/30"
                >
                    <div className="text-right relative z-10">
                        <div className="text-xs font-bold text-white">LAMDA System</div>
                        <div className="text-[10px] text-[#52525b] font-mono flex items-center gap-1">
                            <Activity className="h-3 w-3 text-green-500" />
                            Active • 7 Agents
                        </div>
                    </div>
                    <div className="h-7 w-7 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 border-2 border-[#18181b] flex items-center justify-center">
                        <span className="text-[8px] font-bold text-white">λ</span>
                    </div>
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                </motion.div>
            </div>
        </header>
    );
}
