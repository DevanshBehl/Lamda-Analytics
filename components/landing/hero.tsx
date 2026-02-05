"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Beams Effect */}
            <BackgroundBeams className="opacity-40" />

            {/* Content */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-sm text-muted-foreground">
                            Real-time Risk Monitoring Active
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                        Predict Supply Chain{" "}
                        <span className="gradient-text">Chaos</span>
                        <br />
                        Before It Happens
                    </h1>

                    {/* Subheadline */}
                    <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                        Harness the power of Temporal Graph Networks and 7 specialized AI
                        agents to forecast disruptions, optimize routes, and protect your
                        logistics operations.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/dashboard">
                            <Button size="lg" className="gap-2 text-base px-8">
                                Start Predicting
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                        <Button
                            variant="outline"
                            size="lg"
                            className="gap-2 text-base px-8"
                        >
                            <Play className="h-4 w-4" />
                            Watch Demo
                        </Button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-16 pt-16 border-t border-border/50">
                        <p className="text-sm text-muted-foreground mb-6">
                            Trusted by logistics leaders worldwide
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
                            {["Maersk", "DHL", "FedEx", "UPS", "CMA CGM"].map((company) => (
                                <div
                                    key={company}
                                    className="text-xl font-semibold text-muted-foreground"
                                >
                                    {company}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </section>
    );
}
