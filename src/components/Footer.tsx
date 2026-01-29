"use client";

import { Github, Linkedin, Mail, FileText } from "lucide-react";
import { profile, socialLinks } from "@/lib/constants";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 border-t border-white/10 bg-[#050505]">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col items-center gap-6 sm:gap-8">
                    {/* Logo & Copyright */}
                    <div className="text-center">
                        <a
                            href="#home"
                            className="text-xl sm:text-2xl font-bold tracking-tight mb-2 inline-block"
                        >
                            PM<span className="text-[#a1a1aa]">.</span>
                        </a>
                        <p className="text-xs sm:text-sm text-[#a1a1aa]">
                            © {currentYear} {profile.name}. All rights reserved.
                        </p>
                    </div>

                    {/* Social Links - wrap on mobile */}
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4">
                        <a
                            href={socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 sm:p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                            aria-label="LinkedIn"
                        >
                            <Linkedin
                                size={18}
                                className="text-[#a1a1aa] group-hover:text-white transition-colors sm:w-5 sm:h-5"
                            />
                        </a>
                        <a
                            href={socialLinks.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 sm:p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                            aria-label="GitHub"
                        >
                            <Github
                                size={18}
                                className="text-[#a1a1aa] group-hover:text-white transition-colors sm:w-5 sm:h-5"
                            />
                        </a>
                        <a
                            href={`mailto:${profile.email}`}
                            className="p-2.5 sm:p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                            aria-label="Email"
                        >
                            <Mail
                                size={18}
                                className="text-[#a1a1aa] group-hover:text-white transition-colors sm:w-5 sm:h-5"
                            />
                        </a>
                        <a
                            href={socialLinks.resume}
                            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                        >
                            <FileText
                                size={16}
                                className="text-[#a1a1aa] group-hover:text-white transition-colors sm:w-[18px] sm:h-[18px]"
                            />
                            <span className="text-xs sm:text-sm font-medium text-[#a1a1aa] group-hover:text-white transition-colors">
                                Resume
                            </span>
                        </a>
                    </div>
                </div>

                {/* Tagline */}
                <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/10 text-center">
                    <p className="text-xs sm:text-sm text-[#a1a1aa]">
                        Built with <span className="text-white">Next.js</span>,{" "}
                        <span className="text-white">Tailwind CSS</span>, and{" "}
                        <span className="text-white">Framer Motion</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
