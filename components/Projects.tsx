"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
    {
        id: 1,
        title: "E-Commerce Rebrand",
        category: "Design System",
        description: "A complete overhaul of a retail giant's digital presence.",
        color: "bg-blue-500",
    },
    {
        id: 2,
        title: "Fintech Dashboard",
        category: "Web Application",
        description: "Real-time financial analytics platform for traders.",
        color: "bg-emerald-500",
    },
    {
        id: 3,
        title: "Art Gallery",
        category: "Immersive Web",
        description: "3D virtual gallery experience using WebGL.",
        color: "bg-purple-500",
    },
    {
        id: 4,
        title: "Health App",
        category: "Mobile Design",
        description: "Wellness tracking application with focus on accessibility.",
        color: "bg-rose-500",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 flex items-center gap-4"
                >
                    <div className="h-px flex-grow bg-primary/20"></div>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-primary tracking-tighter">PROJECT_LOGS</h2>
                    <div className="h-px flex-grow bg-primary/20"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative h-[300px] rounded-sm overflow-hidden border border-primary/20 bg-surface/40 backdrop-blur-sm hover:border-primary/60 transition-colors"
                        >
                            {/* Scanline Effect */}
                            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(6,182,212,0.05)_50%)] bg-[length:100%_4px] pointer-events-none z-10" />

                            <div className={`absolute inset-0 ${project.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />

                            <div className="absolute top-4 right-4 font-mono text-xs text-primary/50 group-hover:text-primary transition-colors">
                                ID: {String(project.id).padStart(3, '0')}
                            </div>

                            <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
                                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                    <div className="flex justify-between items-end mb-4 border-b border-primary/20 pb-4">
                                        <p className="text-accent font-mono text-xs tracking-widest uppercase">{project.category}</p>
                                        <ArrowUpRight size={20} className="text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <h3 className="text-2xl font-bold font-display text-foreground mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                                    <p className="text-muted font-mono text-sm leading-relaxed max-w-md">{project.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
