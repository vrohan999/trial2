"use client";

import { motion } from "framer-motion";
import { carData } from "@/data/carData";

/* ── Animated counter-style stat card ── */
function StatCard({
    spec,
    index,
}: {
    spec: (typeof carData.specsGrid)[number];
    index: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
            className="group relative overflow-hidden"
        >
            {/* Outer border container */}
            <div className="relative p-[1px] bg-gradient-to-br from-pagani-gold/30 via-transparent to-pagani-gold/10 hover:from-pagani-gold/60 hover:to-pagani-gold/30 transition-all duration-700">
                <div className="relative bg-pagani-black p-7 md:p-8 overflow-hidden">
                    {/* Background glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-pagani-gold/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    {/* Animated corner accent */}
                    <div className="absolute top-0 left-0 w-6 h-6">
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-pagani-gold/50 group-hover:bg-bright-gold transition-colors duration-500" />
                        <div className="absolute top-0 left-0 w-[1px] h-full bg-pagani-gold/50 group-hover:bg-bright-gold transition-colors duration-500" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-6 h-6">
                        <div className="absolute bottom-0 right-0 w-full h-[1px] bg-pagani-gold/30 group-hover:bg-bright-gold/50 transition-colors duration-500" />
                        <div className="absolute bottom-0 right-0 w-[1px] h-full bg-pagani-gold/30 group-hover:bg-bright-gold/50 transition-colors duration-500" />
                    </div>

                    {/* Index number watermark */}
                    <span className="absolute -bottom-2 -right-1 font-[var(--font-heading)] text-[4rem] md:text-[5rem] font-bold text-white/[0.03] group-hover:text-pagani-gold/[0.06] leading-none select-none transition-colors duration-700">
                        {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Content */}
                    <div className="relative z-10">
                        <p className="font-[var(--font-body)] text-[9px] md:text-[10px] tracking-[0.45em] uppercase text-white/30 group-hover:text-pagani-gold/60 transition-colors duration-500 mb-4">
                            {spec.label}
                        </p>

                        <div className="flex items-baseline gap-2">
                            <span className="font-[var(--font-heading)] text-3xl md:text-4xl lg:text-[2.75rem] text-pagani-gold font-bold tracking-wide group-hover:text-bright-gold transition-colors duration-500 leading-none">
                                {spec.value}
                            </span>
                        </div>

                        <div className="mt-3 flex items-center gap-3">
                            <div className="h-[1px] w-6 bg-pagani-gold/20 group-hover:w-10 group-hover:bg-pagani-gold/50 transition-all duration-500" />
                            <p className="font-[var(--font-body)] text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/35 group-hover:text-white/55 transition-colors duration-500">
                                {spec.unit}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default function SpecsGrid() {
    return (
        <section
            id="performance"
            className="relative py-32 md:py-40 px-6 md:px-16 lg:px-24 bg-pagani-black overflow-hidden"
        >
            {/* Decorative background lines */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-pagani-gold/[0.05] to-transparent" />
                <div className="absolute top-0 left-2/4 w-[1px] h-full bg-gradient-to-b from-transparent via-pagani-gold/[0.05] to-transparent" />
                <div className="absolute top-0 left-3/4 w-[1px] h-full bg-gradient-to-b from-transparent via-pagani-gold/[0.05] to-transparent" />
            </div>

            <div className="relative max-w-7xl mx-auto">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="mb-20 text-center"
                >
                    <p className="font-[var(--font-body)] text-[10px] tracking-[0.6em] uppercase text-pagani-gold/50 mb-4">
                        ◆&ensp;Technical Specifications&ensp;◆
                    </p>

                    <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider uppercase">
                        <span className="bg-gradient-to-r from-white/90 via-pagani-gold to-white/90 bg-clip-text text-transparent">
                            Performance Data
                        </span>
                    </h2>

                    <div className="flex items-center justify-center gap-3 mt-6">
                        <div className="h-px w-20 bg-gradient-to-r from-transparent to-pagani-gold/40" />
                        <div className="w-2 h-2 rotate-45 border border-pagani-gold/40" />
                        <div className="h-px w-20 bg-gradient-to-l from-transparent to-pagani-gold/40" />
                    </div>

                    <p className="mt-6 font-[var(--font-body)] text-sm md:text-base tracking-wider text-white/30 max-w-xl mx-auto">
                        Every number tells the story of relentless engineering — forged to
                        dominate physics itself.
                    </p>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                    {carData.specsGrid.map((spec, i) => (
                        <StatCard key={spec.label} spec={spec} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
