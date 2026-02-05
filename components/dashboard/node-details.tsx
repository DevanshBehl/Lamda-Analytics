"use client";

import { cityNodes, getRiskColor, getRiskBgColor } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { motion } from "framer-motion";

export function NodeDetails({
    nodeId,
    onClose,
}: {
    nodeId: string | null;
    onClose: () => void;
}) {
    if (!nodeId) return null;

    const node = cityNodes.find((n) => n.id === nodeId);
    if (!node) return null;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-4 left-4 z-30 w-80 glass rounded-xl border border-border/50 overflow-hidden shadow-2xl"
        >
            <div className="p-4 border-b border-border/50 flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-lg">{node.name}</h3>
                    <p className="text-sm text-muted-foreground">{node.country}</p>
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 -mr-2 -mt-2"
                    onClick={onClose}
                >
                    <X className="h-4 w-4" />
                </Button>
            </div>

            <div className="p-4 space-y-6">
                {/* Risk Score */}
                <div>
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-sm font-medium text-muted-foreground">
                            Overall Risk
                        </span>
                        <span
                            className={`text-2xl font-bold ${getRiskColor(node.riskScore)}`}
                        >
                            {node.riskScore}/100
                        </span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                        <div
                            className={`h-full ${getRiskBgColor(node.riskScore)}`}
                            style={{ width: `${node.riskScore}%` }}
                        />
                    </div>
                </div>

                {/* Agent Scores */}
                <div className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Agent Analysis
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                        {Object.entries(node.agentScores).map(([key, score]) => (
                            <div key={key} className="bg-secondary/20 p-2 rounded-lg">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-[10px] uppercase text-muted-foreground truncate">
                                        {key.replace(/([A-Z])/g, " $1").trim()}
                                    </span>
                                    <span
                                        className={`text-xs font-mono font-medium ${getRiskColor(score)}`}
                                    >
                                        {score}
                                    </span>
                                </div>
                                <div className="h-1 w-full bg-secondary/50 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full ${getRiskBgColor(score)}`}
                                        style={{ width: `${score}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Trend */}
                <div className="flex items-center gap-2 p-3 bg-secondary/20 rounded-lg">
                    {node.riskScore > 50 ? (
                        <TrendingUp className="h-4 w-4 text-red-500" />
                    ) : node.riskScore < 30 ? (
                        <TrendingDown className="h-4 w-4 text-green-500" />
                    ) : (
                        <Minus className="h-4 w-4 text-amber-500" />
                    )}
                    <span className="text-xs">
                        Risk score has {node.riskScore > 50 ? "increased" : "decreased"} by{" "}
                        <span className="font-mono font-medium">12%</span> in last 24h
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
