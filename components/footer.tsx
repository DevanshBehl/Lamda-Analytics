"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const footerLinks = {
    product: [
        { href: "/dashboard", label: "Dashboard" },
        { href: "#features", label: "Features" },
        { href: "#pricing", label: "Pricing" },
    ],
    resources: [
        { href: "#docs", label: "Docs" },
        { href: "#changelog", label: "Changelog" },
        { href: "#press", label: "Press" },
        { href: "#releases", label: "Releases" },
    ],
    company: [
        { href: "#blog", label: "Blog" },
        { href: "#pricing", label: "Pricing" },
        { href: "#use-cases", label: "Use Cases" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-white text-black relative overflow-hidden">
            {/* Top section with links */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Tagline */}
                    <div className="md:col-span-1">
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-light text-black mb-4"
                        >
                            Predict the future
                        </motion.h3>
                    </div>

                    {/* Links */}
                    <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
                        {/* Product Links */}
                        <div>
                            {footerLinks.product.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="block text-sm text-zinc-600 hover:text-black transition-colors mb-2"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Resources Links */}
                        <div>
                            {footerLinks.resources.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="block text-sm text-zinc-600 hover:text-black transition-colors mb-2"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Company Links */}
                        <div>
                            {footerLinks.company.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="block text-sm text-zinc-600 hover:text-black transition-colors mb-2"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Giant LAMDA Analytics Text - Antigravity Style */}
            <div className="relative overflow-hidden py-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <h2 className="text-[12vw] md:text-[12vw] lg:text-[13vw] font-black text-black leading-none tracking-tighter select-none whitespace-nowrap">
                        <span className="font-black">LAMDA </span>
                        <span className="font-light">Analytics</span>
                    </h2>
                </motion.div>
            </div>

            {/* Bottom Bar */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-zinc-200">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-zinc-500">
                        LAMDA
                    </p>
                    <div className="flex gap-6">
                        <Link
                            href="#about"
                            className="text-sm text-zinc-500 hover:text-black transition-colors"
                        >
                            About LAMDA
                        </Link>
                        <Link
                            href="#products"
                            className="text-sm text-zinc-500 hover:text-black transition-colors"
                        >
                            Products
                        </Link>
                        <Link
                            href="#privacy"
                            className="text-sm text-zinc-500 hover:text-black transition-colors"
                        >
                            Privacy
                        </Link>
                        <Link
                            href="#terms"
                            className="text-sm text-zinc-500 hover:text-black transition-colors"
                        >
                            Terms
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
