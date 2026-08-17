"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { projectThemeColors, projects } from "@/lib/constants";
import ProjectCard from "./ProjectCard";
import dynamic from "next/dynamic";

// Dynamically import particles to avoid SSR issues
const ParticlesBackground = dynamic(() => import("./ParticlesBackground"), {
    ssr: false,
});

export default function Projects() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [hoveredProjectColor, setHoveredProjectColor] = useState<string | null>(null);

    return (
        <section id="projects" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden bg-[#0a0a0a]">
            {/* Particles Background - hidden on mobile for performance */}
            <div className="absolute inset-0 z-0 overflow-hidden hidden sm:block" style={{ clipPath: "inset(0)" }}>
                <ParticlesBackground highlightLinks={!!hoveredProjectColor} accentColor={hoveredProjectColor || undefined} />
            </div>

            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] z-[1] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    {/* Section Header */}
                    <div className="mb-10 sm:mb-12 md:mb-16 text-center">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-white">
                            Projects
                        </h2>
                        <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl mx-auto px-2">
                            A collection of projects that showcase my skills and passion for building innovative solutions.
                        </p>
                        <div className="w-16 sm:w-20 h-1 rounded-full mx-auto mt-4 sm:mt-6 bg-gradient-to-r from-[#00ffff] via-[#8b5cf6] to-[#00ff88] shadow-[0_0_18px_rgba(0,255,255,0.45)]" />
                    </div>

                    {/* Projects Grid - 1 col mobile, 2 col tablet, 3 col desktop */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
                        {projects.map((project, index) => {
                            const accentColor = projectThemeColors[index % projectThemeColors.length];

                            return (
                                <ProjectCard
                                    key={index}
                                    index={index}
                                    title={project.title}
                                    description={project.description}
                                    tags={project.tags}
                                    link={project.link}
                                    accentColor={accentColor}
                                    onHoverChange={(isHovering, color) => setHoveredProjectColor(isHovering ? color || accentColor : null)}
                                />
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
