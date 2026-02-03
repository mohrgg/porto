"use client";

import { motion } from "framer-motion";

const languages = [
    "PYTHON", "RUST", "GO", "TYPESCRIPT", "NEXT.JS", "TAILWIND", "DOCKER", "KUBERNETES", "GRAPHQL", "POSTGRESQL"
];

export default function TechStack() {
    return (
        <section className="py-12 border-y border-white/5 bg-surface/50 overflow-hidden">
            <div className="flex whitespace-nowrap">
                <motion.div
                    className="flex gap-12 text-2xl md:text-4xl font-display font-bold text-muted/20"
                    animate={{ x: [0, -1000] }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                >
                    {[...languages, ...languages, ...languages].map((lang, i) => (
                        <span key={i} className="hover:text-primary transition-colors cursor-default">
                            {lang}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
