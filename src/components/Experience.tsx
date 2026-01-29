"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { experiences } from "@/lib/constants";
import { Briefcase } from "lucide-react";

export default function Experience() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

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
                        {/* Timeline line - left aligned on mobile, center on desktop */}
                        <div className="absolute left-4 sm:left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/20 md:-translate-x-1/2" />

                        {/* Timeline items */}
                        <div className="space-y-8 sm:space-y-10 md:space-y-12">
                            {experiences.map((exp, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.6, delay: index * 0.2 }}
                                    className={`relative flex flex-col md:flex-row items-start gap-4 md:gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                        }`}
                                >
                                    {/* Content */}
                                    <div
                                        className={`flex-1 ml-10 sm:ml-14 md:ml-0 ${index % 2 === 0 ? "md:text-right md:pr-12 lg:pr-16" : "md:pl-12 lg:pl-16"
                                            }`}
                                    >
                                        <div className="p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-black/50 backdrop-blur-sm border border-white/10 hover-lift">
                                            <span className="inline-block px-2.5 sm:px-3 py-1 rounded-full bg-white/10 text-xs sm:text-sm font-medium mb-2 sm:mb-3 text-white">
                                                {exp.year}
                                            </span>
                                            <h3 className="text-lg sm:text-xl font-bold mb-1.5 sm:mb-2 text-white">
                                                {exp.title}
                                            </h3>
                                            <p className="text-sm sm:text-base text-[#a1a1aa]">{exp.description}</p>
                                        </div>
                                    </div>

                                    {/* Center dot */}
                                    <div className="absolute left-4 sm:left-6 md:left-1/2 transform -translate-x-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-white border-3 sm:border-4 border-[#050505] z-10" />

                                    {/* Empty space for alignment - hidden on mobile */}
                                    <div className="hidden md:block flex-1" />
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Icon decoration */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex justify-center mt-10 sm:mt-12 md:mt-16"
                    >
                        <div className="p-3 sm:p-4 rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
                            <Briefcase size={24} className="text-white sm:w-8 sm:h-8" />
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
