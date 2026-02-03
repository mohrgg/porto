import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-surface border-t border-white/5 py-12 relative z-10">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="text-muted text-sm font-mono">
                    © {new Date().getFullYear()} COSMIC_PORTFOLIO. All terminals secured.
                </p>

                <div className="flex items-center gap-6">
                    <Link href="#" className="text-muted hover:text-primary transition-colors">
                        <Github size={20} />
                    </Link>
                    <Link href="#" className="text-muted hover:text-primary transition-colors">
                        <Twitter size={20} />
                    </Link>
                    <Link href="#" className="text-muted hover:text-primary transition-colors">
                        <Linkedin size={20} />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
