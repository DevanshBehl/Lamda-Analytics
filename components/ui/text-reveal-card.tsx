"use client";
import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export const TextRevealCard = ({
    text,
    revealText,
    className,
}: {
    text: string;
    revealText: string;
    className?: string;
}) => {
    const [widthPercentage, setWidthPercentage] = useState(0);
    const cardRef = useRef<HTMLDivElement>(null);
    const [left, setLeft] = useState(0);
    const [localWidth, setLocalWidth] = useState(0);
    const [isMouseOver, setIsMouseOver] = useState(false);

    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, {
        stiffness: 300,
        damping: 30,
    });

    useEffect(() => {
        if (cardRef.current) {
            const { left, width } = cardRef.current.getBoundingClientRect();
            setLeft(left);
            setLocalWidth(width);
        }
    }, []);

    function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
        event.preventDefault();
        const { clientX } = event;
        if (cardRef.current) {
            const relativeX = clientX - left;
            setWidthPercentage((relativeX / localWidth) * 100);
        }
    }

    function handleMouseLeave() {
        setIsMouseOver(false);
        setWidthPercentage(0);
    }

    function handleMouseEnter() {
        setIsMouseOver(true);
    }

    const rotateDeg = useTransform(springValue, [-1, 1], [-0.5, 0.5]);

    return (
        <motion.div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseMove={handleMouseMove}
            ref={cardRef}
            className={cn(
                "relative w-full max-w-4xl mx-auto rounded-3xl border border-white/10 bg-zinc-900/50 backdrop-blur overflow-hidden cursor-pointer group",
                className
            )}
            style={{
                perspective: "1000px",
            }}
        >
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

            <div className="relative py-20 px-8 md:px-16">
                {/* Base Text */}
                <div className="overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,white,transparent)]">
                    <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-zinc-400 to-zinc-700 py-4 select-none">
                        {text}
                    </p>
                </div>

                {/* Reveal Text Overlay */}
                <motion.div
                    style={{
                        width: `${widthPercentage}%`,
                    }}
                    className="absolute inset-0 flex items-center justify-center [mask-image:linear-gradient(to_bottom,transparent,white,transparent)] overflow-hidden"
                >
                    <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-300 py-4 whitespace-nowrap select-none">
                        {revealText}
                    </p>
                </motion.div>

                {/* Divider Line */}
                <motion.div
                    style={{
                        left: `${widthPercentage}%`,
                        rotate: rotateDeg,
                        opacity: widthPercentage > 5 ? 1 : 0,
                    }}
                    className="h-full w-[2px] bg-gradient-to-b from-transparent via-white to-transparent absolute z-50 top-0"
                />

                {/* Instruction */}
                <div className={cn(
                    "text-center text-sm text-zinc-500 mt-8 transition-opacity duration-300",
                    isMouseOver ? "opacity-0" : "opacity-100"
                )}>
                    <span className="flex items-center justify-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                        </svg>
                        Hover to reveal
                    </span>
                </div>
            </div>
        </motion.div>
    );
};
