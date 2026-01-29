"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    highlight?: string;
    index: number;
}

export default function ProjectCard({
    title,
    description,
    tags,
    highlight,
    index,
}: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl sm:rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 hover:bg-white/10 cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-white/5"
        >
            {/* Gradient glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl sm:rounded-2xl" />

            {/* Content */}
            <div className="relative z-10">
                {/* Highlight badge */}
                {highlight && (
                    <span className="inline-block px-2.5 sm:px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-xs font-semibold mb-3 sm:mb-4">
                        {highlight}
                    </span>
                )}

                {/* Title with icon */}
                <div className="flex items-start justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white group-hover:text-white transition-all duration-300">
                        {title}
                    </h3>
                    <ExternalLink
                        size={18}
                        className="flex-shrink-0 text-white/50 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1 hidden sm:block"
                    />
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-[#a1a1aa] mb-4 sm:mb-6 leading-relaxed line-clamp-3">
                    {description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {tags.map((tag, idx) => (
                        <span
                            key={idx}
                            className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/10 border border-white/10 text-xs font-medium text-[#d1d1d1]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Corner glow decoration */}
            <div className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>
    );
}
