"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type HoverBorderGradientProps<T extends React.ElementType = "button"> = {
    as?: T;
    containerClassName?: string;
    className?: string;
    duration?: number;
    clockwise?: boolean;
    children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className">;

export const HoverBorderGradient = <T extends React.ElementType = "button">({
    children,
    containerClassName,
    className,
    as,
    duration = 1,
    clockwise = true,
    ...props
}: HoverBorderGradientProps<T>) => {
    const Component = (as || "button") as React.ElementType;
    const gradientClassName = clockwise
        ? "from-transparent via-white to-transparent"
        : "from-transparent via-white to-transparent";

    return (
        //@ts-ignore
        <Component
            className={cn(
                "relative flex rounded-full p-[1px] overflow-hidden bg-black/20 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(255,255,255,0.3)]",
                containerClassName
            )}
            {...props}
        >
            <motion.div
                className={cn(
                    "absolute inset-0 rounded-full",
                    `bg-[conic-gradient(${gradientClassName})]`
                )}
                style={{
                    background: `conic-gradient(from 0deg, transparent, white, transparent)`,
                }}
                animate={{
                    rotate: clockwise ? 360 : -360,
                }}
                transition={{
                    duration,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />
            <div
                className={cn(
                    "relative flex items-center justify-center w-full h-full rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-900",
                    className
                )}
            >
                {children}
            </div>
        </Component>
    );
};
