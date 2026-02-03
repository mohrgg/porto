"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Terminal, Code, ChevronRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden pt-16">

            {/* Voyager / Space Decorative Elements */}
            <div className="absolute top-1/4 right-10 w-64 h-64 border border-primary/20 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute top-1/4 right-10 w-[260px] h-[260px] border border-dashed border-secondary/20 rounded-full animate-[spin_30s_linear_infinite_reverse]" />

            <div className="max-w-5xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">

                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-primary font-mono text-sm tracking-wider"
                    >
                        <Terminal size={16} />
                        <span>SYSTEM_READY</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-5xl md:text-7xl font-bold font-display leading-tight"
                    >
                        HELLO_WORLD <br />
                        <span className="text-secondary">I'M A CREATIVE</span> <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">DEVELOPER</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg text-muted font-mono max-w-lg leading-relaxed border-l-2 border-primary/50 pl-4"
                    >
                        Crafting digital experiences across the cosmos. Specializing in high-performance web applications and immersive interfaces.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-wrap gap-4"
                    >
                        <Link
                            href="#projects"
                            className="group relative px-8 py-3 bg-primary/10 border border-primary text-primary hover:bg-primary hover:text-white transition-all font-mono tracking-wider flex items-center gap-2 overflow-hidden"
                        >
                            <span className="relative z-10">INITIALIZE PROJECT</span>
                            <ChevronRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                            <div className="absolute inset-0 bg-primary translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
                        </Link>

                        <Link
                            href="#contact"
                            className="px-8 py-3 border border-muted/50 text-muted hover:border-white hover:text-white transition-colors font-mono tracking-wider"
                        >
                            ESTABLISH_UPLINK
                        </Link>
                    </motion.div>
                </div>

                {/* Voyager abstract representation */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="hidden md:flex items-center justify-center relative"
                >
                    <div className="relative w-80 h-80 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl absolute inset-0" />
                    <div className="relative z-10 w-64 h-64 border-2 border-primary/30 rounded-full flex items-center justify-center bg-surface/50 backdrop-blur-sm">
                        <Code size={64} className="text-white animate-pulse" />

                        {/* Orbiting elements */}
                        <div className="absolute w-full h-full animate-[spin_10s_linear_infinite]">
                            <div className="w-4 h-4 bg-accent rounded-full absolute -top-2 left-1/2 transform -translate-x-1/2 shadow-[0_0_10px_#F59E0B]" />
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
