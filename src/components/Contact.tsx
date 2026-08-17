"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { profile } from "@/lib/constants";
import { Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";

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

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springX = useSpring(mouseX, { stiffness: 120, damping: 18 });
    const springY = useSpring(mouseY, { stiffness: 120, damping: 18 });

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
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -left-20 top-16 h-64 w-64 rounded-full bg-[#00E5FF]/12 blur-3xl" />
                <div className="absolute right-0 bottom-10 h-72 w-72 rounded-full bg-[#7C3AED]/12 blur-3xl" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_52%)]" />
            </div>

            <motion.div
                className="absolute hidden md:block pointer-events-none h-[420px] w-[420px] rounded-full opacity-70"
                style={{
                    x: springX,
                    y: springY,
                    translateX: "-50%",
                    translateY: "-50%",
                    background: "radial-gradient(circle, rgba(0,229,255,0.12) 0%, rgba(0,229,255,0.06) 22%, rgba(124,58,237,0.04) 38%, transparent 72%)",
                }}
            />

            <div className="max-w-5xl mx-auto relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(17,24,39,0.9),rgba(15,23,42,0.72))] p-5 sm:p-7 md:p-10 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_25px_70px_rgba(0,0,0,0.45)]"
                >
                    <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.08),transparent_20%,transparent_80%,rgba(0,229,255,0.06))]" />

                    <div className="relative z-10">
                        <div className="mb-8 sm:mb-10 text-center">
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/8 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#cdefff]">
                                <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.9)]" />
                                Available for collaboration
                            </span>

                            <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                                Let&apos;s build something remarkable
                            </h2>
                            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#a1a1aa]">
                                Have a project in mind or want to collaborate? I&apos;d love to hear about it.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
                            {contactInfo.map((item, index) => {
                                const Icon = item.icon;

                                return item.href ? (
                                    <motion.a
                                        key={index}
                                        href={item.href}
                                        target={item.href.startsWith("http") ? "_blank" : undefined}
                                        rel={item.href.startsWith("http") ? "noreferrer noopener" : undefined}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                                        transition={{ duration: 0.6, delay: index * 0.1 }}
                                        whileHover={{ y: -6, scale: 1.01 }}
                                        className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/4 p-4 sm:p-5 md:p-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:border-[#00E5FF]/40 hover:bg-[#00E5FF]/6"
                                    >
                                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,229,255,0.18),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                        <div className="relative z-10">
                                            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/6 text-[#dffafe] shadow-[0_0_18px_rgba(0,229,255,0.08)] transition-all duration-300 group-hover:scale-110 group-hover:border-[#00E5FF]/40 group-hover:text-[#00E5FF]">
                                                <Icon size={20} />
                                            </div>
                                            <p className="mb-1 text-xs sm:text-sm uppercase tracking-[0.18em] text-[#a1a1aa]">{item.label}</p>
                                            <p className="text-sm sm:text-base font-medium text-white transition-colors duration-300 group-hover:text-[#dffaff] break-all">
                                                {item.value}
                                            </p>
                                        </div>
                                    </motion.a>
                                ) : (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                                        transition={{ duration: 0.6, delay: index * 0.1 }}
                                        whileHover={{ y: -6 }}
                                        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/4 p-4 sm:p-5 md:p-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:border-[#00E5FF]/40 hover:bg-[#00E5FF]/6"
                                    >
                                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,229,255,0.18),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                        <div className="relative z-10">
                                            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/6 text-[#dffafe] shadow-[0_0_18px_rgba(0,229,255,0.08)] transition-all duration-300 group-hover:scale-110 group-hover:border-[#00E5FF]/40 group-hover:text-[#00E5FF]">
                                                <Icon size={20} />
                                            </div>
                                            <p className="mb-1 text-xs sm:text-sm uppercase tracking-[0.18em] text-[#a1a1aa]">{item.label}</p>
                                            <p className="text-sm sm:text-base font-medium text-white transition-colors duration-300 group-hover:text-[#dffaff]">{item.value}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex justify-center"
                        >
                            <motion.a
                                href={`mailto:${profile.email}`}
                                whileHover={{ scale: 1.03, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-[#00E5FF]/45 bg-[linear-gradient(135deg,#00E5FF_0%,#7C3AED_50%,#00E5FF_100%)] px-6 py-3.5 text-sm font-bold text-[#031018] shadow-[0_0_30px_rgba(0,229,255,0.35)] transition-all duration-300 sm:px-8 sm:text-base"
                            >
                                <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.55),transparent)] opacity-70 transition-transform duration-700 group-hover:translate-x-full" />
                                <Send size={18} className="relative z-10" />
                                <span className="relative z-10">Send Message</span>
                                <ArrowUpRight size={18} className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </motion.a>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
