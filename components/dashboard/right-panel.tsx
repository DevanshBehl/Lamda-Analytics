"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Maximize2, RotateCw, ChevronDown, Zap, ShieldAlert, Cpu, MoreVertical, Ship, Anchor, AlertTriangle, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function RightPanel() {
    const [activeTab, setActiveTab] = useState("monitor");
    const [riskThreshold, setRiskThreshold] = useState(62);

    return (
        <aside className="fixed right-0 top-0 z-40 h-screen w-80 bg-background border-l border-[#1f1f22] flex flex-col p-6 overflow-y-auto custom-scrollbar">
            {/* Top Alert Bar */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between mb-8 text-xs font-medium group cursor-pointer hover:bg-red-500/5 p-2 -m-2 rounded-xl transition-all duration-300"
            >
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    <span className="text-red-400 group-hover:text-red-300 transition-colors">Suez Canal: Congestion Alert</span>
                </div>
                <span className="text-[#52525b] font-mono">16:09:46</span>
            </motion.div>

            {/* Command Center Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="rounded-[2rem] bg-[#09090b] p-1 border border-white/5 relative mb-6 group hover:shadow-[0_0_40px_-15px_rgba(255,255,255,0.12)] hover:border-white/10 transition-all duration-500"
            >
                {/* Glow behind */}
                <div className="absolute inset-0 bg-white/[0.02] blur-xl rounded-[2rem] -z-10 group-hover:bg-white/[0.04] transition-all duration-500" />

                {/* Shimmer effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent rounded-[2rem] pointer-events-none" />

                <div className="p-5">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-white">Control Center</h3>
                            <p className="text-xs text-[#52525b] mt-1">Agent Orchestration</p>
                        </div>
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-[#52525b] hover:text-white rounded-lg hover:bg-[#18181b] transition-all">
                                <Maximize2 className="h-4 w-4" />
                            </Button>
                        </motion.div>
                    </div>

                    {/* Tabs */}
                    <div className="bg-[#18181b] p-1 rounded-xl flex items-center mb-6 relative">
                        {["Monitor", "Deploy", "Analyze"].map((tab) => (
                            <motion.button
                                key={tab}
                                onClick={() => setActiveTab(tab.toLowerCase())}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`flex-1 text-xs font-medium py-2 rounded-lg transition-all relative z-10 ${activeTab === tab.toLowerCase()
                                    ? "text-white"
                                    : "text-[#71717a] hover:text-[#a1a1aa]"
                                    }`}
                            >
                                {activeTab === tab.toLowerCase() && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-[#27272a] rounded-lg shadow-lg"
                                        transition={{ type: "spring", duration: 0.5 }}
                                    />
                                )}
                                <span className="relative z-10">{tab}</span>
                            </motion.button>
                        ))}
                    </div>

                    {/* System Status */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="flex items-center justify-between mb-6 px-1 cursor-pointer group/status"
                    >
                        <div className="flex items-center gap-3">
                            <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                                className="h-8 w-8 bg-[#18181b] rounded-lg flex items-center justify-center border border-white/5 group-hover/status:shadow-[0_0_15px_-5px_rgba(255,255,255,0.15)] transition-all"
                            >
                                <Cpu className="h-4 w-4 text-indigo-400" />
                            </motion.div>
                            <div>
                                <div className="text-[10px] text-[#52525b] font-medium uppercase">Active Agents</div>
                                <div className="text-sm font-bold text-white">7 / 7 Online</div>
                            </div>
                        </div>
                        <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }}>
                            <Button size="icon" variant="outline" className="h-8 w-8 rounded-lg border-[#27272a] bg-transparent hover:bg-[#27272a] hover:border-white/20 transition-all">
                                <RotateCw className="h-3 w-3 text-[#71717a]" />
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Inputs */}
                    <div className="space-y-3 mb-6">
                        <motion.div
                            whileHover={{ scale: 1.01 }}
                            className="bg-[#18181b] rounded-2xl p-4 border border-white/5 hover:border-white/15 hover:shadow-[0_0_20px_-10px_rgba(255,255,255,0.15)] transition-all duration-300 cursor-pointer group/input"
                        >
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs text-[#71717a]">Primary Route</span>
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    className="flex items-center gap-1 text-xs font-bold text-white bg-[#27272a] px-2 py-1 rounded-md cursor-pointer hover:bg-[#3f3f46] transition-colors"
                                >
                                    <Ship className="h-3 w-3 text-blue-400" />
                                    SUEZ CANAL
                                    <ChevronDown className="h-3 w-3 opacity-50" />
                                </motion.div>
                            </div>
                            <div className="text-xl font-mono text-white tracking-widest flex items-center gap-2">
                                <span className="text-red-400">◉</span> SUZ-RT-01
                            </div>
                        </motion.div>

                        <div className="relative flex justify-center -my-5 z-10">
                            <motion.div
                                animate={{ y: [0, -3, 0] }}
                                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                                className="h-8 w-8 rounded-full bg-[#27272a] border-4 border-[#09090b] flex items-center justify-center text-white shadow-lg"
                            >
                                <TrendingUp className="h-4 w-4 text-indigo-400" />
                            </motion.div>
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.01 }}
                            className="bg-[#18181b] rounded-2xl p-4 border border-white/5 pt-6 hover:border-white/15 hover:shadow-[0_0_20px_-10px_rgba(255,255,255,0.12)] transition-all duration-300 cursor-pointer"
                        >
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs text-[#71717a]">Agent Focus</span>
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    className="flex items-center gap-1 text-xs font-bold text-white bg-[#27272a] px-2 py-1 rounded-md cursor-pointer hover:bg-[#3f3f46] transition-colors"
                                >
                                    <ShieldAlert className="h-3 w-3 text-green-400" />
                                    GSCPI
                                    <ChevronDown className="h-3 w-3 opacity-50" />
                                </motion.div>
                            </div>
                            <div className="text-xl font-mono text-[#52525b] flex items-center gap-2">
                                <span className="text-green-400">◉</span> MONITORING
                            </div>
                        </motion.div>
                    </div>

                    {/* Slider */}
                    <div className="mb-6 px-1">
                        <div className="flex justify-between text-xs mb-3">
                            <span className="text-[#a1a1aa]">Alert Threshold</span>
                            <motion.span
                                key={riskThreshold}
                                initial={{ scale: 1.2 }}
                                animate={{ scale: 1 }}
                                className="text-white font-mono"
                            >
                                {riskThreshold}%
                            </motion.span>
                        </div>
                        <div className="relative h-2 bg-[#18181b] rounded-full overflow-hidden group/slider">
                            {/* Background Glow */}
                            <motion.div
                                animate={{ opacity: [0.3, 0.6, 0.3] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="absolute top-1/2 -translate-y-1/2 w-20 h-10 bg-white/10 blur-xl rounded-full"
                                style={{ left: `${riskThreshold}%`, transform: 'translateX(-50%) translateY(-50%)' }}
                            />

                            <motion.div
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-zinc-700 via-zinc-400 to-white rounded-full"
                                style={{ width: `${riskThreshold}%` }}
                                layout
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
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
                            <span>LOW RISK</span>
                            <span>HIGH RISK</span>
                        </div>
                    </div>

                    {/* Fee/Info */}
                    <div className="flex justify-between items-center text-xs mb-6 px-1">
                        <div className="flex items-center gap-2">
                            <motion.span
                                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
                            />
                            <span className="text-[#71717a]">TGN Sync Interval</span>
                        </div>
                        <span className="text-white font-mono">~30 min</span>
                    </div>

                    {/* Action Button */}
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white h-12 rounded-xl font-bold shadow-lg shadow-black/20 transition-all active:scale-[0.98] relative overflow-hidden group/btn border border-white/10 hover:border-white/20">
                            <span className="relative z-10 flex items-center gap-2">
                                Run Analysis <Zap className="h-4 w-4" />
                            </span>
                            {/* Shimmer */}
                            <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                        </Button>
                    </motion.div>
                </div>
            </motion.div>

            {/* Bottom Chart Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="rounded-[2rem] bg-[#09090b] border border-white/5 p-6 flex-1 min-h-[200px] flex flex-col justify-between group hover:shadow-[0_0_40px_-15px_rgba(255,255,255,0.1)] hover:border-white/10 transition-all duration-500"
            >
                {/* Shimmer */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent pointer-events-none rounded-[2rem]" />

                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="text-[#a1a1aa] text-xs font-medium mb-1">Risk Mitigated</h4>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-2xl font-bold text-white"
                        >
                            $4.8M <span className="text-sm font-normal text-[#52525b]">saved</span>
                        </motion.div>
                        <div className="text-xs text-green-400 mt-1 font-medium flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            -12% Risk <span className="text-[#52525b]">vs last month</span>
                        </div>
                    </div>
                    <motion.div whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }}>
                        <Button size="icon" variant="ghost" className="h-6 w-6 rounded-full bg-[#18181b] hover:text-white text-[#71717a]">
                            <MoreVertical className="h-3 w-3" />
                        </Button>
                    </motion.div>
                </div>

                {/* Chart Bars (CSS Only) */}
                <div className="flex items-end justify-between gap-1 h-24 mt-4">
                    {Array.from({ length: 24 }).map((_, i) => {
                        const height = Math.random() * 80 + 20;
                        const isGreen = Math.random() > 0.4;
                        return (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${height}%` }}
                                transition={{ delay: i * 0.03, duration: 0.5, ease: "easeOut" }}
                                whileHover={{ scaleY: 1.2 }}
                                className={`w-full rounded-t-sm transition-all duration-300 group-hover:opacity-100 ${isGreen ? 'bg-green-500/80 hover:bg-green-400' : 'bg-red-500/80 hover:bg-red-400'} opacity-60 cursor-pointer hover:shadow-[0_0_10px_rgba(0,0,0,0.3)]`}
                                style={{ transformOrigin: 'bottom' }}
                            />
                        )
                    })}
                </div>
            </motion.div>

        </aside>
    );
}
