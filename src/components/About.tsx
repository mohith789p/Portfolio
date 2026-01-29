"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/lib/constants";
import { MapPin, GraduationCap, Sparkles } from "lucide-react";

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <section id="about" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden">
            {/* Fixed Image Background - Parallax Effect (disabled on mobile for performance) */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: "url('/me.png')",
                    backgroundAttachment: "scroll",
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                }}
            >
                {/* Light overlay */}
                <div className="absolute inset-0 bg-white/20" />
                {/* Gradient overlays for smooth transitions */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
            </div>

            {/* Enable parallax on larger screens via CSS */}
            <style jsx>{`
        @media (min-width: 768px) {
          div[style*="backgroundImage"] {
            background-attachment: fixed !important;
          }
        }
      `}</style>

            <div className="max-w-5xl mx-auto relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    {/* Section Header */}
                    <div className="mb-10 sm:mb-12 md:mb-16 text-center">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
                            About Me
                        </h2>
                        <div className="w-16 sm:w-20 h-1 bg-white rounded-full mx-auto" />
                    </div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                        {/* Left - Description */}
                        <div className="space-y-4 sm:space-y-6">
                            <p className="text-base sm:text-lg text-[#d1d1d1] leading-relaxed">
                                I&apos;m a passionate software developer with a deep interest in
                                <span className="text-white font-medium"> Artificial Intelligence</span> and
                                <span className="text-white font-medium"> Generative AI</span>.
                                My journey in tech began with curiosity about how things work,
                                and has evolved into a commitment to building innovative solutions.
                            </p>
                            <p className="text-base sm:text-lg text-[#d1d1d1] leading-relaxed">
                                Currently pursuing my studies at
                                <span className="text-white font-medium"> {profile.institution}</span>,
                                I specialize in Python, OpenCV, and Full-Stack Engineering.
                                I love transforming complex ideas into elegant, functional applications.
                            </p>
                        </div>

                        {/* Right - Info Cards */}
                        <div className="space-y-3 sm:space-y-4">
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-black/50 backdrop-blur-sm border border-white/10 hover-lift"
                            >
                                <div className="flex items-center gap-3 sm:gap-4">
                                    <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-white/10">
                                        <MapPin size={20} className="text-white sm:w-6 sm:h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs sm:text-sm text-[#a1a1aa]">Location</p>
                                        <p className="font-semibold text-white text-sm sm:text-base">{profile.location}</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-black/50 backdrop-blur-sm border border-white/10 hover-lift"
                            >
                                <div className="flex items-center gap-3 sm:gap-4">
                                    <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-white/10">
                                        <GraduationCap size={20} className="text-white sm:w-6 sm:h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs sm:text-sm text-[#a1a1aa]">Education</p>
                                        <p className="font-semibold text-white text-sm sm:text-base">{profile.institution}</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-black/50 backdrop-blur-sm border border-white/10 hover-lift"
                            >
                                <div className="flex items-center gap-3 sm:gap-4">
                                    <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-white/10">
                                        <Sparkles size={20} className="text-white sm:w-6 sm:h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs sm:text-sm text-[#a1a1aa]">Focus</p>
                                        <p className="font-semibold text-white text-sm sm:text-base">AI & Full-Stack Engineering</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
