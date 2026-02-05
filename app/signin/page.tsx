"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Activity, ArrowLeft } from "lucide-react";
import { SparklesCore } from "@/components/ui/sparkles";

export default function SignInPage() {
    return (
        <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
            <div className="flex items-center justify-center py-12">
                <div className="mx-auto grid w-[350px] gap-6">
                    <div className="absolute top-8 left-8">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back
                        </Link>
                    </div>

                    <div className="grid gap-2 text-center">
                        <Link href="/" className="mx-auto flex items-center gap-2 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                                <Activity className="h-6 w-6 text-primary-foreground" />
                            </div>
                        </Link>
                        <h1 className="text-3xl font-bold">Welcome back</h1>
                        <p className="text-balance text-muted-foreground">
                            Enter your email below to login to your account
                        </p>
                    </div>
                    <div className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="m@example.com"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <div className="flex items-center">
                                <Label htmlFor="password">Password</Label>
                                <Link
                                    href="/forgot-password"
                                    className="ml-auto inline-block text-sm underline"
                                >
                                    Forgot your password?
                                </Link>
                            </div>
                            <Input id="password" type="password" required />
                        </div>
                        <Link href="/dashboard">
                            <Button type="submit" className="w-full">
                                Login
                            </Button>
                        </Link>
                    </div>
                    <div className="mt-4 text-center text-sm">
                        Don&apos;t have an account?{" "}
                        <Link href="/signup" className="underline">
                            Sign up
                        </Link>
                    </div>
                </div>
            </div>
            <div className="hidden bg-muted lg:block relative overflow-hidden">
                <div className="absolute inset-0 bg-zinc-900">
                    <SparklesCore
                        id="tsparticlesfullpage"
                        background="transparent"
                        minSize={0.6}
                        maxSize={1.4}
                        particleDensity={100}
                        className="w-full h-full"
                        particleColor="#FFFFFF"
                    />
                </div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                    <div className="max-w-md text-center p-8 glass rounded-2xl border-white/10">
                        <h2 className="text-2xl font-bold mb-4 gradient-text">
                            Neural Supply Chain Intelligence
                        </h2>
                        <p className="text-muted-foreground">
                            "Lamda Analytics has revolutionized how we predict and mitigate
                            supply chain risks. The TGN architecture is a game-changer."
                        </p>
                        <div className="mt-6 flex items-center justify-center gap-4">
                            <div className="h-10 w-10 rounded-full bg-primary/20" />
                            <div className="text-left">
                                <p className="text-sm font-semibold">Sarah Chen</p>
                                <p className="text-xs text-muted-foreground">
                                    Logistics Director, TechGlobal
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
