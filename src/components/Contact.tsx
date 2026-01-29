"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { profile } from "@/lib/constants";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: profile.email,
        href: `mailto:${profile.email}`,
    },
    {
        icon: Phone,
        label: "Phone",
        value: profile.phone,
        href: `tel:${profile.phone}`,
    },
    {
        icon: MapPin,
        label: "Location",
        value: profile.location,
        href: null,
    },
];

export default function Contact() {
    const ref = useRef(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    // Mouse follow glow effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                mouseX.set(e.clientX - rect.left);
                mouseY.set(e.clientY - rect.top);
            }
        };

        const container = containerRef.current;
        if (container) {
            container.addEventListener("mousemove", handleMouseMove);
            return () => container.removeEventListener("mousemove", handleMouseMove);
        }
    }, [mouseX, mouseY]);

    return (
        <section
            id="contact"
            ref={containerRef}
            className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden bg-[#050505]"
        >
            {/* Glow Mouse Follow Effect - hidden on touch devices */}
            <motion.div
                className="absolute w-[300px] sm:w-[400px] md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px] rounded-full pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300 hidden md:block"
                style={{
                    x: springX,
                    y: springY,
                    translateX: "-50%",
                    translateY: "-50%",
                    background:
                        "radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 40%, transparent 70%)",
                }}
            />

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
                            Get In Touch
                        </h2>
                        <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl mx-auto px-2">
                            Have a project in mind or want to collaborate? Feel free to reach out!
                        </p>
                        <div className="w-16 sm:w-20 h-1 bg-white rounded-full mx-auto mt-4 sm:mt-6" />
                    </div>

                    {/* Contact Cards - Stack on mobile, row on tablet+ */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
                        {contactInfo.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="group p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 text-center"
                            >
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                                    <item.icon size={20} className="text-white sm:w-6 sm:h-6" />
                                </div>
                                <p className="text-xs sm:text-sm text-[#a1a1aa] mb-1">{item.label}</p>
                                {item.href ? (
                                    <a
                                        href={item.href}
                                        className="text-white font-medium hover:text-[#00ffff] transition-colors text-sm sm:text-base break-all"
                                    >
                                        {item.value}
                                    </a>
                                ) : (
                                    <p className="text-white font-medium text-sm sm:text-base">{item.value}</p>
                                )}
                            </motion.div>
                        ))}
                    </div>

                    {/* Send Message CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex justify-center"
                    >
                        <a
                            href={`mailto:${profile.email}`}
                            className="group inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/20 text-sm sm:text-base"
                        >
                            <Send size={18} className="sm:w-5 sm:h-5" />
                            Send Message
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
