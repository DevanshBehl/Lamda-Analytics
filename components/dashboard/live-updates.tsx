"use client";

import { MetricCard } from "@/components/dashboard/metric-card";
import { ShieldCheck, Activity, BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function LiveUpdates() {
    return (
        <div className="mb-8">
            {/* Header */}
            <div className="flex items-end justify-between mb-6">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                        </span>
                        <span className="text-xs text-[#52525b] font-medium">Last update: 2 min ago</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">
                        Live Data <span className="text-[#52525b]">Streams</span>
                    </h2>
                </div>

                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="h-8 border-[#27272a] bg-transparent text-[#a1a1aa] hover:text-white text-xs">
                        USDT <ChevronDown className="ml-2 h-3 w-3" />
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 border-[#27272a] bg-transparent text-[#a1a1aa] hover:text-white text-xs">
                        Top Gainers <ChevronDown className="ml-2 h-3 w-3" />
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 border-[#27272a] bg-transparent text-[#a1a1aa] hover:text-white text-xs">
                        7D <ChevronDown className="ml-2 h-3 w-3" />
                    </Button>
                </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MetricCard
                    title="Global Risk"
                    subtitle="BTC/USDT equivalent"
                    value="89.4"
                    change="+1.09%"
                    isPositive={true}
                    chartPath="M 0 30 Q 10 25 20 30 T 40 20 T 60 10 T 80 20 T 100 5 V 40 H 0 Z"
                    chartColor="#22c55e"
                    icon={<ShieldCheck className="h-5 w-5 text-orange-500" />}
                />
                <MetricCard
                    title="Suez Route"
                    subtitle="ETH/USDT equivalent"
                    value="45.2"
                    change="-2.01%"
                    isPositive={false}
                    chartPath="M 0 10 Q 20 20 40 25 T 60 30 T 80 35 T 100 38 V 40 H 0 Z"
                    chartColor="#ef4444"
                    icon={<Activity className="h-5 w-5 text-indigo-500" />}
                />
                <MetricCard
                    title="Agent Load"
                    subtitle="SUI/USDT equivalent"
                    value="178.2"
                    change="+2.10%"
                    isPositive={true}
                    chartPath="M 0 30 Q 20 20 40 20 T 60 10 T 80 15 T 100 5 V 40 H 0 Z"
                    chartColor="#22c55e"
                    icon={<BrainCircuit className="h-5 w-5 text-blue-400" />}
                />
            </div>
        </div>
    );
}
