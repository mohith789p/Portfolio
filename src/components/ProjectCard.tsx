"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useState } from "react";

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    highlight?: string;
    index: number;
    link?: string;
    accentColor: string;
    onHoverChange?: (isHovering: boolean, color?: string) => void;
}

function hexToRgba(hex: string, alpha: number) {
    const cleanHex = hex.replace("#", "");
    const fullHex = cleanHex.length === 3
        ? cleanHex.split("").map((char) => char + char).join("")
        : cleanHex;

    const value = Number.parseInt(fullHex, 16);
    const r = (value >> 16) & 255;
    const g = (value >> 8) & 255;
    const b = value & 255;

    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function ProjectCard({
    title,
    description,
    tags,
    highlight,
    index,
    link,
    accentColor,
    onHoverChange,
}: ProjectCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const hoverBorder = hexToRgba(accentColor, 0.6);
    const hoverBackground = hexToRgba(accentColor, 0.08);
    const hoverGlow = hexToRgba(accentColor, 0.18);
    const glowDecoration = hexToRgba(accentColor, 0.2);

    return (
        <motion.a
            href={link || "#"}
            target={link ? "_blank" : undefined}
            rel={link ? "noreferrer noopener" : undefined}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            onMouseEnter={() => {
                setIsHovered(true);
                onHoverChange?.(true, accentColor);
            }}
            onMouseLeave={() => {
                setIsHovered(false);
                onHoverChange?.(false, accentColor);
            }}
            onFocus={() => {
                setIsHovered(true);
                onHoverChange?.(true, accentColor);
            }}
            onBlur={() => {
                setIsHovered(false);
                onHoverChange?.(false, accentColor);
            }}
            className="group relative block p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl sm:rounded-2xl border cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-2"
            style={{
                background: isHovered ? hoverBackground : "rgba(15, 23, 42, 0.22)",
                borderColor: isHovered ? hoverBorder : "rgba(148, 163, 184, 0.12)",
                boxShadow: isHovered
                    ? `0 0 0 1px ${hexToRgba(accentColor, 0.2)}, 0 16px 40px ${hexToRgba(accentColor, 0.18)}, inset 0 1px 0 rgba(255,255,255,0.08)`
                    : "inset 0 1px 0 rgba(255,255,255,0.04), 0 12px 30px rgba(2,6,23,0.18)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
            }}
        >
            <div className="absolute inset-[1px] rounded-[inherit] opacity-80" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.01))" }} />

            {/* Gradient glow on hover */}
            <div
                className="absolute inset-0 transition-opacity duration-500 rounded-xl sm:rounded-2xl"
                style={{
                    background: `linear-gradient(135deg, ${hoverGlow} 0%, rgba(255,255,255,0.02) 45%, rgba(255,255,255,0) 75%)`,
                    opacity: isHovered ? 1 : 0,
                }}
            />

            {/* Content */}
            <div className="relative z-10">
                {/* Highlight badge */}
                {highlight && (
                    <span
                        className="inline-block px-2.5 sm:px-3 py-1 rounded-full text-xs font-semibold mb-3 sm:mb-4"
                        style={{
                            border: `1px solid ${hexToRgba(accentColor, 0.35)}`,
                            backgroundColor: hexToRgba(accentColor, 0.08),
                            color: "#effbff",
                            boxShadow: isHovered ? `0 0 14px ${hexToRgba(accentColor, 0.15)}` : "none",
                        }}
                    >
                        {highlight}
                    </span>
                )}

                {/* Title with icon */}
                <div className="flex items-start justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <h3
                        className="text-lg sm:text-xl md:text-2xl font-bold transition-all duration-300"
                        style={{ color: isHovered ? "#f5fbff" : "#ffffff" }}
                    >
                        {title}
                    </h3>
                    <ExternalLink
                        size={18}
                        className="flex-shrink-0 opacity-100 transition-all duration-300 transform hidden sm:block"
                        style={{ color: isHovered ? accentColor : "rgba(255,255,255,0.6)" }}
                    />
                </div>

                {/* Description */}
                <p
                    className="text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed line-clamp-3"
                    style={{ color: isHovered ? "#e8f2ff" : "#a1a1aa" }}
                >
                    {description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {tags.map((tag, idx) => (
                        <span
                            key={idx}
                            className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border text-xs font-medium"
                            style={{
                                borderColor: isHovered ? hexToRgba(accentColor, 0.35) : "rgba(255,255,255,0.1)",
                                backgroundColor: isHovered ? hexToRgba(accentColor, 0.04) : "rgba(255,255,255,0)",
                                color: isHovered ? "#eafcff" : "#d1d1d1",
                            }}
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Corner glow decoration */}
            <div
                className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full blur-3xl transition-opacity duration-500"
                style={{
                    background: `radial-gradient(circle, ${glowDecoration} 0%, rgba(255,255,255,0) 70%)`,
                    opacity: isHovered ? 1 : 0,
                }}
            />
        </motion.a>
    );
}
