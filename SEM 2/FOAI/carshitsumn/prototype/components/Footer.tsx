"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="relative py-20 px-6 md:px-16 lg:px-24 bg-pagani-black border-t border-pagani-gold/10">
            <div className="max-w-7xl mx-auto">
                {/* Top row */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 mb-16">
                    {/* Brand */}
                    <div>
                        <h3 className="font-[var(--font-heading)] text-2xl tracking-[0.2em] uppercase text-white mb-2">
                            Bugatti
                        </h3>
                        <p className="font-[var(--font-body)] text-xs tracking-[0.3em] uppercase text-pagani-gold/60">
                            Chiron — Since 2016
                        </p>
                    </div>

                    {/* Links */}
                    <div className="flex gap-10">
                        {["Models", "Heritage", "Configurator", "Contact"].map((link) => (
                            <a
                                key={link}
                                href="#"
                                className="font-[var(--font-body)] text-[10px] tracking-[0.3em] uppercase text-white/40 hover:text-pagani-gold transition-colors duration-300"
                            >
                                {link}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-pagani-gold/20 to-transparent mb-10" />

                {/* Bottom row */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="font-[var(--font-body)] text-[10px] tracking-[0.2em] text-white/25">
                        © {new Date().getFullYear()} BUGATTI AUTOMOBILES S.A.S. ALL RIGHTS RESERVED.
                    </p>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="font-[var(--font-body)] text-[9px] tracking-[0.25em] text-white/20"
                    >
                        CRAFTED WITH PRECISION — SCROLLYTELLING EXPERIENCE
                    </motion.p>
                </div>
            </div>
        </footer>
    );
}
