"use client";

import { useState } from "react";
import { cityNodes, getRiskBgColor } from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface Coordinates {
    x: number;
    y: number;
}

// Simple projection to map lat/lng to % of container
// This is a very rough approximation for visual demo only
function project(lat: number, lng: number): Coordinates {
    const x = ((lng + 180) * 100) / 360;
    const y = ((90 - lat) * 100) / 180;
    return { x, y };
}

export function MapView({ onNodeSelect }: { onNodeSelect: (id: string) => void }) {
    const [hoveredNode, setHoveredNode] = useState<string | null>(null);

    return (
        <div className="relative w-full h-full bg-[#050505] overflow-hidden group">
            {/* World Map Background Outline - Simplified SVG representation */}
            <svg
                className="absolute inset-0 w-full h-full text-secondary opacity-20 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
            >
                <path
                    fill="currentColor"
                    d="M10,30 Q20,20 30,30 T50,40 T70,30 T90,30 V80 H10 Z" // Abstract landmass
                />
                {/* Grid lines */}
                <pattern
                    id="grid"
                    width="10"
                    height="10"
                    patternUnits="userSpaceOnUse"
                >
                    <path
                        d="M 10 0 L 0 0 0 10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.5"
                        opacity="0.5"
                    />
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Nodes */}
            {cityNodes.map((node) => {
                const { x, y } = project(node.coordinates.lat, node.coordinates.lng);
                const isHovered = hoveredNode === node.id;

                return (
                    <div
                        key={node.id}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
                        style={{ left: `${x}%`, top: `${y}%` }}
                        onMouseEnter={() => setHoveredNode(node.id)}
                        onMouseLeave={() => setHoveredNode(null)}
                        onClick={() => onNodeSelect(node.id)}
                    >
                        {/* Ripple effect for high risk nodes */}
                        {node.riskScore > 50 && (
                            <div
                                className={cn(
                                    "absolute inset-0 rounded-full opacity-30 animate-ping",
                                    getRiskBgColor(node.riskScore)
                                )}
                                style={{ width: "300%", height: "300%", margin: "-100%" }}
                            />
                        )}

                        {/* Node Marker */}
                        <motion.div
                            initial={false}
                            animate={{
                                scale: isHovered ? 1.5 : 1,
                                boxShadow: isHovered
                                    ? "0 0 20px currentColor"
                                    : "0 0 10px currentColor",
                            }}
                            className={cn(
                                "w-3 h-3 rounded-full border-2 border-white/50",
                                getRiskBgColor(node.riskScore)
                            )}
                        />

                        {/* Tooltip */}
                        {isHovered && (
                            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-popover/90 backdrop-blur-md px-3 py-2 rounded-lg border border-border shadow-xl whitespace-nowrap z-20">
                                <p className="text-sm font-semibold">{node.name}</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs text-muted-foreground">Risk:</span>
                                    <div
                                        className={cn(
                                            "h-1.5 w-12 rounded-full overflow-hidden bg-secondary"
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                "h-full",
                                                getRiskBgColor(node.riskScore)
                                            )}
                                            style={{ width: `${node.riskScore}%` }}
                                        />
                                    </div>
                                    <span className="text-xs font-mono">{node.riskScore}%</span>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}

            {/* Connection Lines (Simulated TGN edges) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                <defs>
                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                        <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                    </linearGradient>
                </defs>
                {cityNodes.map((node, i) => {
                    // Connect to next node just for visuals
                    const nextNode = cityNodes[(i + 1) % cityNodes.length];
                    const start = project(node.coordinates.lat, node.coordinates.lng);
                    const end = project(
                        nextNode.coordinates.lat,
                        nextNode.coordinates.lng
                    );

                    return (
                        <motion.line
                            key={`edge-${i}`}
                            x1={`${start.x}%`}
                            y1={`${start.y}%`}
                            x2={`${end.x}%`}
                            y2={`${end.y}%`}
                            stroke="url(#lineGrad)"
                            strokeWidth="1"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{
                                pathLength: [0, 1, 0],
                                opacity: [0, 0.5, 0],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: i * 0.5,
                                ease: "linear",
                            }}
                        />
                    );
                })}
            </svg>
        </div>
    );
}
