"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/lib/constants";
import { BrainCircuit, Code2, GraduationCap, MapPin, Sparkles } from "lucide-react";

const highlights = [
    {
        icon: Code2,
        label: "Core Skills",
        value: "Python, OpenCV, Next.js",
    },
    {
        icon: BrainCircuit,
        label: "Interests",
        value: "AI, GenAI, automation",
    },
    {
        icon: GraduationCap,
        label: "Education",
        value: profile.institution,
    },
    {
        icon: MapPin,
        label: "Location",
        value: profile.location,
    },
];

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <section id="about" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden bg-[#050505]">
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-[42%_35%] bg-no-repeat"
                    style={{ backgroundImage: "url('/me.png')" }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.9)_0%,rgba(5,5,5,0.6)_32%,rgba(5,5,5,0.8)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,229,255,0.08),transparent_34%),linear-gradient(180deg,rgba(5,5,5,0.2)_0%,rgba(13,13,15,0.42)_48%,rgba(5,5,5,0.65)_100%)]" />
                <div className="absolute left-1/2 top-0 h-px w-[min(900px,90vw)] -translate-x-1/2 bg-white/15" />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <div className="mb-10 sm:mb-12 md:mb-14 text-left">
                        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-white/55 mb-3">
                            Introduction
                        </p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-white">
                            About Me
                        </h2>
                        <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl px-0">
                            A practical developer focused on turning ideas into reliable, useful software.
                        </p>
                        <div className="w-16 sm:w-20 h-1 rounded-full mt-4 sm:mt-6 bg-gradient-to-r from-white via-cyan-100 to-[#00E5FF]" />
                    </div>

                    <div className="flex flex-col justify-center text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="mb-6 sm:mb-8"
                        >
                            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-cyan-100/90 mb-5 shadow-[0_0_20px_rgba(0,229,255,0.08)]">
                                <Sparkles size={16} className="text-[#00E5FF]" />
                                Building at the intersection of AI and product engineering
                            </div>
                            <div className="space-y-4 sm:space-y-5">
                                <p className="text-base sm:text-lg text-[#d1d1d1] leading-relaxed text-left">
                                    I&apos;m a software developer with a strong interest in
                                    <span className="text-white font-medium"> artificial intelligence</span>,
                                    <span className="text-white font-medium"> generative AI</span>, and
                                    full-stack development. I enjoy working across the stack, from
                                    computer vision experiments to polished web applications.
                                </p>
                                <p className="text-base sm:text-lg text-[#d1d1d1] leading-relaxed text-left">
                                    Currently studying at
                                    <span className="text-white font-medium"> {profile.institution}</span>,
                                    I focus on building practical projects with clean interfaces,
                                    thoughtful architecture, and real-world utility.
                                </p>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-1 gap-3 text-left sm:grid-cols-2 xl:grid-cols-4 sm:gap-4">
                            {highlights.map((item, index) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.55, delay: 0.3 + index * 0.08 }}
                                    whileHover={{ y: -3 }}
                                    className="group rounded-lg border border-white/10 bg-[#0b0b0d] p-4 sm:p-5 transition-all duration-300 hover:border-cyan-400/30"
                                >
                                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#101418] text-[#00E5FF] transition-colors duration-300 group-hover:bg-[#111d24]">
                                        <item.icon size={20} className="text-[#00E5FF]" />
                                    </div>
                                    <p className="text-xs sm:text-sm text-[#a1a1aa] transition-colors duration-300 group-hover:text-cyan-100">{item.label}</p>
                                    <p className="mt-1 text-sm sm:text-base font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#dffbff]">
                                        {item.value}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
