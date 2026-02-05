"use client";
import React, { useCallback, useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const FlipWords = ({
    words,
    duration = 3000,
    className,
}: {
    words: string[];
    duration?: number;
    className?: string;
}) => {
    const [currentWord, setCurrentWord] = useState(words[0]);
    const [isAnimating, setIsAnimating] = useState<boolean>(false);

    const startAnimation = useCallback(() => {
        const word = words[words.indexOf(currentWord) + 1] || words[0];
        setCurrentWord(word);
        setIsAnimating(true);
    }, [currentWord, words]);

    useEffect(() => {
        if (!isAnimating) {
            const timeout = setTimeout(() => {
                startAnimation();
            }, duration);
            return () => clearTimeout(timeout);
        }
    }, [isAnimating, duration, startAnimation]);

    return (
        <AnimatePresence
            mode="wait"
            onExitComplete={() => {
                setIsAnimating(false);
            }}
        >
            <motion.span
                initial={{
                    opacity: 0,
                    y: 10,
                    filter: "blur(8px)",
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                }}
                exit={{
                    opacity: 0,
                    y: -10,
                    filter: "blur(8px)",
                }}
                transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                }}
                className={cn(
                    "inline-block font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400",
                    className
                )}
                key={currentWord}
            >
                {currentWord}
            </motion.span>
        </AnimatePresence>
    );
};

export const TextFlipContainer = ({
    words,
    prefix,
    suffix,
    duration = 3000,
    className,
}: {
    words: string[];
    prefix?: string;
    suffix?: string;
    duration?: number;
    className?: string;
}) => {
    return (
        <div className={cn("text-center", className)}>
            {prefix && <span className="text-zinc-400">{prefix} </span>}
            <FlipWords words={words} duration={duration} />
            {suffix && <span className="text-zinc-400"> {suffix}</span>}
        </div>
    );
};
