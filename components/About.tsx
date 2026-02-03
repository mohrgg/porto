"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-24 px-6 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="inline-block px-4 py-1 border border-primary/30 rounded-full font-mono text-xs text-primary mb-8"
                >
                    MISSION_STATEMENT
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-2xl md:text-4xl font-mono font-bold leading-tight text-foreground mb-8"
                >
                    <span className="text-muted opacity-50">&lt;</span>
                    "Design is intelligence made visible."
                    <span className="text-muted opacity-50">/&gt;</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-muted font-mono leading-relaxed max-w-2xl mx-auto bg-surface/50 p-8 border border-white/5 rounded-lg backdrop-blur-sm"
                >
                    <p>
                        As a creative developer, I bridge the gap between engineering and art.
                        I build immersive, performant, and accessible interfaces that leave a lasting impact in the digital void.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
