"use client";

import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Globe, Bell } from "lucide-react";
import { dashboardStats } from "@/lib/data";

export function Topbar() {
    return (
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-30">
            {/* Search */}
            <div className="flex-1 max-w-md">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search routes, shipments, or cities..."
                        className="pl-10 bg-secondary/50 border-transparent focus:border-primary transition-all rounded-full h-9"
                    />
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
                {/* System Status */}
                <div className="hidden md:flex items-center gap-3 px-4 py-1.5 rounded-full bg-secondary/30 border border-border/50">
                    <Globe className="h-4 w-4 text-blue-400" />
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider">
                            System Health
                        </span>
                        <span className="text-xs font-mono font-medium text-green-400">
                            {dashboardStats.systemHealth}% Operational
                        </span>
                    </div>
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse ml-1" />
                </div>

                {/* Notifications */}
                <button className="relative p-2 hover:bg-secondary/50 rounded-full transition-colors">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border-2 border-background" />
                </button>
            </div>
        </header>
    );
}
