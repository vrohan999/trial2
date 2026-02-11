"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import clsx from "clsx";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();
    const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.85]);

    useEffect(() => {
        const unsub = scrollY.on("change", (v) => setScrolled(v > 50));
        return unsub;
    }, [scrollY]);

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 w-full z-50 transition-all duration-500",
                scrolled ? "py-3" : "py-5"
            )}
            style={{
                backdropFilter: scrolled ? "blur(20px)" : "none",
                WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
            }}
        >
            {/* Animated background layer */}
            <motion.div
                className="absolute inset-0 border-b border-pagani-gold/10"
                style={{ opacity: bgOpacity, background: "rgba(10,10,10,0.85)" }}
            />

            <div className="relative max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex items-center gap-3 group">
                    <div className="relative">
                        <div className="w-9 h-9 border border-pagani-gold/60 rotate-45 group-hover:rotate-[225deg] transition-transform duration-700" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="font-[var(--font-heading)] text-pagani-gold text-xs font-bold tracking-widest">
                                B
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-[var(--font-heading)] text-[11px] tracking-[0.35em] text-white/90 uppercase">
                            Bugatti
                        </span>
                        <span className="font-[var(--font-body)] text-[9px] tracking-[0.2em] text-pagani-gold/70 uppercase">
                            Chiron
                        </span>
                    </div>
                </a>

                {/* Nav Links – hidden on mobile */}
                <div className="hidden md:flex items-center gap-10">
                    {["Design", "Performance", "Heritage"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="font-[var(--font-body)] text-[11px] tracking-[0.25em] uppercase text-white/50 hover:text-pagani-gold transition-colors duration-300 relative group"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-px bg-pagani-gold group-hover:w-full transition-all duration-500" />
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="relative px-6 py-2.5 border border-pagani-gold/40 text-pagani-gold font-[var(--font-heading)] text-[10px] tracking-[0.3em] uppercase overflow-hidden group cursor-pointer"
                >
                    <span className="relative z-10 group-hover:text-pagani-black transition-colors duration-300">
                        Inquire
                    </span>
                    <motion.div className="absolute inset-0 bg-pagani-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </motion.button>
            </div>
        </motion.nav>
    );
}
