"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { experiences } from "@/lib/constants";
import { Briefcase } from "lucide-react";

export default function Experience() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const updateScrollProgress = () => {
            if (!ref.current) return;

            const section = ref.current as HTMLElement;
            const rect = section.getBoundingClientRect();
            const startPoint = window.innerHeight * 0.8;
            const progress = Math.min(
                Math.max((startPoint - rect.top) / Math.max(rect.height, 1), 0),
                1
            );

            setScrollProgress(progress);
        };

        updateScrollProgress();
        window.addEventListener("scroll", updateScrollProgress, { passive: true });
        window.addEventListener("resize", updateScrollProgress);

        return () => {
            window.removeEventListener("scroll", updateScrollProgress);
            window.removeEventListener("resize", updateScrollProgress);
        };
    }, []);

    return (
        <section id="experience" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden">
            {/* Video Background */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/path.mp4" type="video/mp4" />
                </video>
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/75" />
                {/* Gradient overlays for smooth transitions */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
            </div>

            <div className="max-w-5xl mx-auto relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    {/* Section Header */}
                    <div className="mb-10 sm:mb-12 md:mb-16 text-center">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-white">
                            Experience
                        </h2>
                        <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl mx-auto px-2">
                            My professional journey and learning experiences in the tech industry.
                        </p>
                        <div className="w-16 sm:w-20 h-1 bg-white rounded-full mx-auto mt-4 sm:mt-6" />
                    </div>

                    {/* Timeline - Simplified for mobile */}
                    <div className="relative">
                        <div className="absolute left-4 top-0 bottom-0 w-px bg-white/20 sm:left-6 md:left-1/2 md:-translate-x-1/2" />

                        <motion.div
                            aria-hidden="true"
                            className="absolute left-4 z-10 w-px bg-gradient-to-b from-[#00E5FF] via-[#00E5FF] to-transparent sm:left-6 md:left-1/2 md:-translate-x-1/2"
                            style={{ top: 0, height: "18px" }}
                            animate={{
                                height: `${18 + scrollProgress * 100}%`,
                            }}
                            transition={{ type: "spring", stiffness: 110, damping: 18, mass: 0.7 }}
                        />

                        <div className="space-y-8 sm:space-y-10 md:space-y-12">
                            {experiences.map((exp, index) => {
                                const segmentStart = index / experiences.length;
                                const itemProgress = Math.min(Math.max((scrollProgress - segmentStart) * experiences.length, 0), 1);
                                const dotVisible = itemProgress > 0.2;
                                const cardVisible = itemProgress > 0.38;
                                const fromDirection = index % 2 === 0 ? 80 : -80;
                                const dotScale = dotVisible ? 1 : 0.2;
                                const dotOpacity = dotVisible ? 1 : 0;
                                const contentX = cardVisible ? 0 : fromDirection;
                                const contentOpacity = cardVisible ? 1 : 0;

                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 30, x: fromDirection }}
                                        animate={
                                            isInView
                                                ? { opacity: contentOpacity, y: 0, x: contentX }
                                                : { opacity: 0, y: 30, x: fromDirection }
                                        }
                                        transition={{ duration: 0.65, ease: "easeOut" }}
                                        className={`relative flex flex-col items-start gap-4 md:flex-row md:gap-8 ${
                                            index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                        }`}
                                    >
                                        <div
                                            className={`flex-1 ml-10 sm:ml-14 md:ml-0 ${
                                                index % 2 === 0 ? "md:pr-12 lg:pr-16" : "md:pl-12 lg:pl-16"
                                            }`}
                                        >
                                            <div
                                                className={`rounded-xl border p-4 sm:p-5 md:p-6 sm:rounded-2xl transition-all duration-300 ${
                                                    cardVisible
                                                        ? "border-cyan-400/50 bg-white/[0.08] shadow-[0_0_18px_rgba(0,229,255,0.12)]"
                                                        : "border-white/10 bg-black/50"
                                                }`}
                                            >
                                                <span className="inline-block px-2.5 sm:px-3 py-1 rounded-full bg-[#00E5FF]/20 border border-[#00E5FF]/60 text-xs sm:text-sm font-medium mb-2 sm:mb-3 text-[#dff9ff] shadow-[0_0_16px_rgba(0,229,255,0.28)]">
                                                    {exp.year}
                                                </span>
                                                <h3 className="text-lg sm:text-xl font-bold mb-1.5 sm:mb-2 bg-gradient-to-r from-[#dff9ff] via-[#7fe7ff] to-[#00E5FF] bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(0,229,255,0.4)]">
                                                    {exp.title}
                                                </h3>
                                                <p className="text-sm sm:text-base text-left text-[#a1a1aa]">{exp.description}</p>
                                            </div>
                                        </div>

                                        <motion.div
                                            aria-hidden="true"
                                            className="absolute left-4 top-1/2 z-20 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#050505] bg-white sm:left-6 md:left-1/2"
                                            initial={{ opacity: 0, scale: 0.2 }}
                                            animate={{
                                                opacity: dotOpacity,
                                                scale: dotScale,
                                                backgroundColor: dotVisible ? "#00E5FF" : "#ffffff",
                                                boxShadow: dotVisible ? "0 0 18px rgba(0,229,255,0.7)" : "0 0 0 rgba(0,0,0,0)",
                                            }}
                                            transition={{
                                                opacity: { duration: 0.25, ease: "easeOut" },
                                                scale: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                                                backgroundColor: { duration: 0.2 },
                                                boxShadow: { duration: 0.2 },
                                            }}
                                        />

                                        <div className="hidden md:block flex-1" />
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
