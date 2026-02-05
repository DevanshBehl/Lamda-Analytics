"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
    Search,
    MapPin,
    ArrowRight,
    CheckCircle,
    AlertTriangle,
} from "lucide-react";
import { getRiskColor, getRiskLabel } from "@/lib/data";

const demoRoutes = [
    { start: "Shanghai", end: "Los Angeles", score: 72 },
    { start: "Rotterdam", end: "Singapore", score: 85 },
    { start: "Dubai", end: "Hamburg", score: 68 },
];

type ScanPhase = "idle" | "scanning" | "analyzing" | "complete";

export function RouteDemo() {
    const [startCity, setStartCity] = useState("");
    const [endCity, setEndCity] = useState("");
    const [phase, setPhase] = useState<ScanPhase>("idle");
    const [result, setResult] = useState<{
        score: number;
        start: string;
        end: string;
    } | null>(null);

    const handleScan = () => {
        if (!startCity || !endCity) return;

        setPhase("scanning");
        setResult(null);

        setTimeout(() => {
            setPhase("analyzing");
        }, 1500);

        setTimeout(() => {
            setPhase("complete");
            // Generate a random score between 45-90
            const score = Math.floor(Math.random() * 45) + 45;
            setResult({ score, start: startCity, end: endCity });
        }, 3000);
    };

    const handleQuickDemo = (route: (typeof demoRoutes)[0]) => {
        setStartCity(route.start);
        setEndCity(route.end);
        setPhase("scanning");
        setResult(null);

        setTimeout(() => {
            setPhase("analyzing");
        }, 1000);

        setTimeout(() => {
            setPhase("complete");
            setResult({ score: route.score, start: route.start, end: route.end });
        }, 2000);
    };

    const resetDemo = () => {
        setPhase("idle");
        setResult(null);
        setStartCity("");
        setEndCity("");
    };

    return (
        <section className="py-24 bg-secondary/20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Try It Yourself
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Enter any two cities to see our AI analyze the route risk in
                        real-time.
                    </p>
                </div>

                <Card className="max-w-2xl mx-auto p-8 glass border-border/50">
                    {/* Input Form */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        <div className="flex-1">
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Start city (e.g., Shanghai)"
                                    value={startCity}
                                    onChange={(e) => setStartCity(e.target.value)}
                                    className="pl-10"
                                    disabled={phase !== "idle"}
                                />
                            </div>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground hidden sm:block self-center" />
                        <div className="flex-1">
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="End city (e.g., Rotterdam)"
                                    value={endCity}
                                    onChange={(e) => setEndCity(e.target.value)}
                                    className="pl-10"
                                    disabled={phase !== "idle"}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Action Button */}
                    <div className="flex justify-center mb-8">
                        {phase === "idle" ? (
                            <Button
                                onClick={handleScan}
                                disabled={!startCity || !endCity}
                                className="gap-2"
                            >
                                <Search className="h-4 w-4" />
                                Analyze Route
                            </Button>
                        ) : phase === "complete" ? (
                            <Button variant="outline" onClick={resetDemo}>
                                Try Another Route
                            </Button>
                        ) : null}
                    </div>

                    {/* Scanning Animation */}
                    <AnimatePresence mode="wait">
                        {phase === "scanning" && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-center py-8"
                            >
                                <div className="flex items-center justify-center gap-3 mb-4">
                                    <div className="h-3 w-3 rounded-full bg-blue-500 animate-pulse" />
                                    <div className="h-3 w-3 rounded-full bg-blue-500 animate-pulse delay-75" />
                                    <div className="h-3 w-3 rounded-full bg-blue-500 animate-pulse delay-150" />
                                </div>
                                <p className="text-muted-foreground">
                                    Scanning route nodes...
                                </p>
                            </motion.div>
                        )}

                        {phase === "analyzing" && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-center py-8"
                            >
                                <div className="relative w-16 h-16 mx-auto mb-4">
                                    <div className="absolute inset-0 rounded-full border-2 border-primary/30" />
                                    <div className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                                </div>
                                <p className="text-muted-foreground">
                                    AI Agents analyzing risk factors...
                                </p>
                            </motion.div>
                        )}

                        {phase === "complete" && result && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-center py-6"
                            >
                                <div className="flex items-center justify-center gap-2 mb-6">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span className="text-sm text-muted-foreground">
                                        Analysis Complete
                                    </span>
                                </div>

                                <div className="flex items-center justify-center gap-4 mb-6">
                                    <div className="text-right">
                                        <p className="font-medium">{result.start}</p>
                                        <p className="text-sm text-muted-foreground">Origin</p>
                                    </div>
                                    <div className="flex-shrink-0 w-24 h-0.5 bg-gradient-to-r from-blue-500 to-primary" />
                                    <div className="text-left">
                                        <p className="font-medium">{result.end}</p>
                                        <p className="text-sm text-muted-foreground">Destination</p>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <p className="text-sm text-muted-foreground mb-2">
                                        Safety Score
                                    </p>
                                    <div className="flex items-center justify-center gap-3">
                                        <span
                                            className={`text-5xl font-bold ${getRiskColor(100 - result.score)}`}
                                        >
                                            {result.score}
                                        </span>
                                        <Badge
                                            variant={result.score >= 70 ? "default" : "secondary"}
                                            className={
                                                result.score >= 70
                                                    ? "bg-green-500/20 text-green-400"
                                                    : result.score >= 50
                                                        ? "bg-amber-500/20 text-amber-400"
                                                        : "bg-red-500/20 text-red-400"
                                            }
                                        >
                                            {getRiskLabel(100 - result.score)}
                                        </Badge>
                                    </div>
                                </div>

                                {result.score < 70 && (
                                    <div className="flex items-center justify-center gap-2 text-amber-500 text-sm">
                                        <AlertTriangle className="h-4 w-4" />
                                        <span>Moderate risk factors detected</span>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Quick Demo Links */}
                    {phase === "idle" && (
                        <div className="border-t border-border pt-6 mt-6">
                            <p className="text-sm text-muted-foreground text-center mb-4">
                                Or try a popular route:
                            </p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {demoRoutes.map((route) => (
                                    <Button
                                        key={`${route.start}-${route.end}`}
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleQuickDemo(route)}
                                        className="text-xs"
                                    >
                                        {route.start} → {route.end}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </section>
    );
}
