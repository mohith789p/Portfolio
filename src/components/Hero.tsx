"use client";

import { motion } from "framer-motion";
import { ArrowDown, Send } from "lucide-react";
import { profile } from "@/lib/constants";

export default function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen flex flex-col items-center justify-center relative px-4 sm:px-6 pt-16 sm:pt-20 overflow-hidden"
        >
            {/* Full-screen Video Background */}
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
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-black/60" />
                {/* Gradient overlay at bottom for smooth transition */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#050505]" />
            </div>

            <div className="max-w-5xl mx-auto text-center relative z-10 px-2">
                {/* Main Name with I'M */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-6 sm:mb-8"
                >
                    <h1 className="font-black tracking-[0.1em] sm:tracking-[0.2em] leading-[1.1] uppercase">
                        {/* I'M */}
                        <span className="block text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-2 sm:mb-4">
                            I&apos;M
                        </span>

                        {/* Full Name - responsive sizing */}
                        <span className="block text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl break-words">
                            {profile.firstName}
                            <br className="sm:hidden" />
                            {profile.lastName}
                        </span>
                    </h1>
                </motion.div>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-light text-white tracking-wide sm:tracking-wider mb-8 sm:mb-12 px-2"
                >
                    {profile.tagline}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
                >
                    <a
                        href="#projects"
                        className="group flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 text-sm sm:text-base w-full sm:w-auto justify-center"
                    >
                        View Work
                        <ArrowDown
                            size={18}
                            className="group-hover:translate-y-1 transition-transform"
                        />
                    </a>
                    <a
                        href="#contact"
                        className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-[#18181b] border border-[#27272a] rounded-full font-semibold text-white hover:bg-[#27272a] transition-all duration-300 text-sm sm:text-base w-full sm:w-auto justify-center"
                    >
                        <Send size={18} />
                        Contact Me
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator - hidden on very small screens */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-10 hidden sm:block"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2"
                >
                    <motion.div className="w-1.5 h-1.5 bg-white rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    );
}
