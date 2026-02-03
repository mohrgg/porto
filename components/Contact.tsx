"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section id="contact" className="py-24 px-6 relative">
            <div className="max-w-xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-display font-bold mb-4 tracking-tighter">INITIATE_CONTACT</h2>
                    <p className="text-muted font-mono text-sm">Send a transmission across the network.</p>
                </div>

                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-6 bg-surface/30 p-8 border border-primary/20 rounded-xl backdrop-blur-md"
                >
                    <div>
                        <label className="block text-xs font-mono text-primary mb-2 uppercase tracking-wider">Identity</label>
                        <input type="text" className="w-full px-4 py-3 bg-background/50 border border-border/20 rounded-lg text-foreground font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted/20" placeholder="ENTER_NAME" />
                    </div>
                    <div>
                        <label className="block text-xs font-mono text-primary mb-2 uppercase tracking-wider">Coordinates (Email)</label>
                        <input type="email" className="w-full px-4 py-3 bg-background/50 border border-border/20 rounded-lg text-foreground font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted/20" placeholder="ENTER_EMAIL" />
                    </div>
                    <div>
                        <label className="block text-xs font-mono text-primary mb-2 uppercase tracking-wider">Transmission (Message)</label>
                        <textarea rows={4} className="w-full px-4 py-3 bg-background/50 border border-border/20 rounded-lg text-foreground font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted/20" placeholder="TYPE_MESSAGE..."></textarea>
                    </div>
                    <button className="w-full py-4 bg-primary text-white font-mono font-bold tracking-widest rounded-lg hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                        TRANSMIT_DATA
                    </button>
                </motion.form>
            </div>
        </section>
    );
}
