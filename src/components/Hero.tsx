"use client";

import {
    motion,
    useMotionTemplate,
    useMotionValue,
    useReducedMotion,
    useSpring,
} from "framer-motion";
import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import {
    ArrowDown,
    BrainCircuit,
    FolderKanban,
    Layers3,
    Send,
    Sparkles,
} from "lucide-react";
import { profile, projects } from "@/lib/constants";

const heroStats = [
    { label: "Projects", value: `${projects.length}+`, icon: FolderKanban },
    { label: "Focus", value: "AI & CV", icon: BrainCircuit },
    { label: "Stack", value: "Full-Stack", icon: Layers3 },
];

export default function Hero() {
    const heroRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const smoothX = useSpring(mouseX, { stiffness: 300, damping: 30, mass: 0.2 });
    const smoothY = useSpring(mouseY, { stiffness: 300, damping: 30, mass: 0.2 });
    const cursorReveal = useMotionTemplate`radial-gradient(440px circle at ${smoothX}px ${smoothY}px, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.08) 24%, rgba(0, 0, 0, 0.58) 54%, rgba(0, 0, 0, 0.9) 100%)`;

    useEffect(() => {
        if (!heroRef.current) return;

        const rect = heroRef.current.getBoundingClientRect();
        mouseX.set(rect.width / 2);
        mouseY.set(rect.height / 2);
    }, [mouseX, mouseY]);

    const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
        if (shouldReduceMotion || !heroRef.current) return;

        const rect = heroRef.current.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
    };

    return (
        <section
            ref={heroRef}
            id="home"
            onMouseMove={handleMouseMove}
            className="min-h-screen flex flex-col items-center justify-center relative px-4 sm:px-6 pt-24 sm:pt-28 overflow-hidden"
        >
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/bg.mp4" type="video/mp4" />
                </video>
                <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 will-change-[background]"
                    style={{
                        background: shouldReduceMotion ? "rgba(0, 0, 0, 0.9)" : cursorReveal,
                    }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.58)_0%,rgba(5,5,5,0.16)_18%,rgba(5,5,5,0)_50%,rgba(5,5,5,0.16)_82%,rgba(5,5,5,0.58)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.28)_0%,rgba(5,5,5,0)_34%,rgba(5,5,5,0.72)_100%)]" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-20 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>

            <div className="absolute left-1/2 top-20 z-10 w-full max-w-6xl -translate-x-1/2 px-4 text-center sm:top-24 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="hero-glass-interactive inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs sm:text-sm font-medium text-cyan-100/85 shadow-2xl shadow-black/30 backdrop-blur-md will-change-transform"
                >
                    <Sparkles size={16} className="text-cyan-200" />
                    <span>AI-focused developer building practical digital products</span>
                </motion.div>
            </div>

            <div className="max-w-6xl mx-auto text-center relative z-10 px-2">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-5 sm:mb-6"
                >
                    <h1 className="font-black leading-[0.95] uppercase">
                        <span className="block text-cyan-100/90 text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-3 sm:mb-4">
                            I&apos;M
                        </span>

                        <span
                            className="block bg-gradient-to-r from-white via-cyan-100 to-[#00E5FF] bg-clip-text text-transparent text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl break-words"
                            style={{ textShadow: "0 18px 70px rgba(0, 229, 255, 0.12)" }}
                        >
                            <span>{profile.lastName}</span>
                        </span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mx-auto mb-8 sm:mb-10 max-w-3xl px-2 text-base font-light text-cyan-50/90 sm:text-lg md:text-xl lg:text-2xl"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                    {profile.tagline}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10"
                >
                    <a
                        href="#projects"
                        className="hero-primary-cta group flex items-center justify-center gap-2 rounded-full bg-[#00E5FF] px-7 py-3.5 text-sm sm:text-base font-bold text-black shadow-2xl shadow-cyan-500/20 transition-all duration-300 w-full sm:w-auto will-change-transform"
                    >
                        View Work
                        <ArrowDown
                            size={18}
                            className="transition-transform duration-300 ease-out group-hover:translate-x-[3px] group-hover:translate-y-[3px]"
                        />
                    </a>
                    <a
                        href="#contact"
                        className="hero-secondary-cta group flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-2xl shadow-black/30 backdrop-blur-md transition-all duration-300 w-full sm:w-auto will-change-transform"
                    >
                        <Send size={18} className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                        Contact Me
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="mx-auto grid max-w-3xl grid-cols-3 gap-3 rounded-lg text-center"
                >
                    {heroStats.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.label}
                                className={`hero-bento-card group flex min-h-28 flex-col items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-black/40 px-3 py-5 backdrop-blur-md sm:min-h-32 sm:px-6 sm:py-6 ${index > 0 ? "border-l border-white/10" : ""}`}
                            >
                                <div className="relative z-10 mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-cyan-100 transition-colors duration-300 group-hover:text-[#00E5FF] sm:h-12 sm:w-12">
                                    <Icon size={22} />
                                </div>
                                <span className="relative z-10 text-lg font-bold leading-none text-white transition-colors duration-300 group-hover:text-[#00E5FF] sm:text-2xl">
                                    {item.value}
                                </span>
                                <p className="relative z-10 mt-2 text-[11px] uppercase text-white/50 transition-colors duration-300 group-hover:text-[#00E5FF] sm:text-xs">{item.label}</p>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
