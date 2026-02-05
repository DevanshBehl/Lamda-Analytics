"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Maximize2, RotateCw, ChevronDown, Zap, ShieldAlert, Cpu, MoreVertical } from "lucide-react";
import { motion } from "framer-motion";

export function RightPanel() {
    const [activeTab, setActiveTab] = useState("deploy");
    const [riskThreshold, setRiskThreshold] = useState(62);

    return (
        <aside className="fixed right-0 top-0 z-40 h-screen w-80 bg-background border-l border-[#1f1f22] flex flex-col p-6 overflow-y-auto custom-scrollbar">
            {/* Top Alert Bar */}
            <div className="flex items-center justify-between mb-8 text-xs font-medium">
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    <span className="text-red-400">Critical Alert: Sector 4</span>
                </div>
                <span className="text-[#52525b] font-mono">16:09:46</span>
            </div>

            {/* Command Center Card */}
            <div className="rounded-[2rem] bg-[#09090b] p-1 border border-white/5 relative mb-6">
                {/* Glow behind */}
                <div className="absolute inset-0 bg-indigo-500/5 blur-xl rounded-[2rem] -z-10" />

                <div className="p-5">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-white">Command</h3>
                            <p className="text-xs text-[#52525b] mt-1">Manual Agent Override</p>
                        </div>
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-[#52525b] hover:text-white rounded-lg">
                            <Maximize2 className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Tabs */}
                    <div className="bg-[#18181b] p-1 rounded-xl flex items-center mb-6">
                        {["Deploy", "Scan", "Halt"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab.toLowerCase())}
                                className={`flex-1 text-xs font-medium py-2 rounded-lg transition-all ${activeTab === tab.toLowerCase()
                                    ? "bg-[#27272a] text-white shadow-sm"
                                    : "text-[#71717a] hover:text-[#a1a1aa]"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Wallet/Credits Balance (Mock) */}
                    <div className="flex items-center justify-between mb-6 px-1">
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 bg-[#18181b] rounded-lg flex items-center justify-center border border-white/5">
                                <Cpu className="h-4 w-4 text-indigo-400" />
                            </div>
                            <div>
                                <div className="text-[10px] text-[#52525b] font-medium uppercase">Total Compute</div>
                                <div className="text-sm font-bold text-white">145,195 TFLOPS</div>
                            </div>
                        </div>
                        <Button size="icon" variant="outline" className="h-8 w-8 rounded-lg border-[#27272a] bg-transparent hover:bg-[#27272a]">
                            <RotateCw className="h-3 w-3 text-[#71717a]" />
                        </Button>
                    </div>

                    {/* Inputs */}
                    <div className="space-y-3 mb-6">
                        <div className="bg-[#18181b] rounded-2xl p-4 border border-white/5">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs text-[#71717a]">Target Node</span>
                                <div className="flex items-center gap-1 text-xs font-bold text-white bg-[#27272a] px-2 py-1 rounded-md cursor-pointer hover:bg-[#3f3f46] transition-colors">
                                    <Zap className="h-3 w-3 text-yellow-400" />
                                    SHANGHAI
                                    <ChevronDown className="h-3 w-3 opacity-50" />
                                </div>
                            </div>
                            <div className="text-xl font-mono text-white tracking-widest">
                                CN-SHA-01
                            </div>
                        </div>

                        <div className="relative flex justify-center -my-5 z-10">
                            <div className="h-8 w-8 rounded-full bg-[#27272a] border-4 border-[#09090b] flex items-center justify-center text-white shadow-lg">
                                <div className="h-4 w-0.5 bg-[#52525b]"></div> {/* Vertical separator icon imitation */}
                            </div>
                        </div>

                        <div className="bg-[#18181b] rounded-2xl p-4 border border-white/5 pt-6">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs text-[#71717a]">Agent Class</span>
                                <div className="flex items-center gap-1 text-xs font-bold text-white bg-[#27272a] px-2 py-1 rounded-md cursor-pointer hover:bg-[#3f3f46] transition-colors">
                                    <ShieldAlert className="h-3 w-3 text-blue-400" />
                                    GSCPI
                                    <ChevronDown className="h-3 w-3 opacity-50" />
                                </div>
                            </div>
                            <div className="text-xl font-mono text-[#52525b]">
                                DEFAULT
                            </div>
                        </div>
                    </div>

                    {/* Slider */}
                    <div className="mb-6 px-1">
                        <div className="flex justify-between text-xs mb-3">
                            <span className="text-[#a1a1aa]">Risk Tolerance</span>
                            <span className="text-white font-mono">{riskThreshold}%</span>
                        </div>
                        <div className="relative h-2 bg-[#18181b] rounded-full overflow-hidden">
                            {/* Background Glow */}
                            <div className="absolute top-1/2 left-[62%] -translate-x-1/2 -translate-y-1/2 w-20 h-10 bg-indigo-500/20 blur-xl rounded-full" />

                            <div
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-transparent via-indigo-500 to-white rounded-full"
                                style={{ width: `${riskThreshold}%` }}
                            />
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={riskThreshold}
                                onChange={(e) => setRiskThreshold(Number(e.target.value))}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                        </div>
                        <div className="flex justify-between text-[10px] text-[#52525b] mt-2 font-mono">
                            <span>STRICT</span>
                            <span>LENIENT</span>
                        </div>
                    </div>

                    {/* Fee/Info */}
                    <div className="flex justify-between items-center text-xs mb-6 px-1">
                        <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-yellow-500/50 shadow-[0_0_8px_rgba(234,179,8,0.5)]"></span>
                            <span className="text-[#71717a]">Est. Latency</span>
                        </div>
                        <span className="text-white font-mono">~12ms</span>
                    </div>

                    {/* Action Button */}
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white h-12 rounded-xl font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98]">
                        Initialize Sequence <ChevronDown className="ml-2 h-4 w-4 -rotate-90" />
                    </Button>
                </div>
            </div>

            {/* Bottom Chart Card */}
            <div className="rounded-[2rem] bg-[#09090b] border border-white/5 p-6 flex-1 min-h-[200px] flex flex-col justify-between group">
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="text-[#a1a1aa] text-xs font-medium mb-1">Total Predictions</h4>
                        <div className="text-2xl font-bold text-white">$4,837.00 <span className="text-sm font-normal text-[#52525b]">saved</span></div>
                        <div className="text-xs text-red-400 mt-1 font-medium">-12% Risk <span className="text-[#52525b]">vs prev month</span></div>
                    </div>
                    <Button size="icon" variant="ghost" className="h-6 w-6 rounded-full bg-[#18181b] hover:text-white text-[#71717a]">
                        <MoreVertical className="h-3 w-3" />
                    </Button>
                </div>

                {/* Chart Bars (CSS Only) */}
                <div className="flex items-end justify-between gap-1 h-24 mt-4">
                    {Array.from({ length: 24 }).map((_, i) => {
                        const height = Math.random() * 80 + 20;
                        const isGreen = Math.random() > 0.4;
                        return (
                            <div
                                key={i}
                                className={`w-full rounded-t-sm transition-all duration-300 group-hover:opacity-100 ${isGreen ? 'bg-green-500/80 shadow-[0_0_8px_rgba(34,197,94,0.3)]' : 'bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.3)]'} opacity-60`}
                                style={{ height: `${height}%` }}
                            />
                        )
                    })}
                </div>
            </div>

        </aside>
    );
}
