"use client";

import { MotionValue, motion, useTransform } from "framer-motion";
import { carData } from "@/data/carData";

interface Props {
    scrollYProgress: MotionValue<number>;
}

/* ── tiny gold line divider ── */
function GoldDivider() {
    return (
        <div className="flex items-center gap-3 my-4">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-pagani-gold/60" />
            <div className="w-1.5 h-1.5 rotate-45 border border-pagani-gold/60" />
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-pagani-gold/60" />
        </div>
    );
}

/* ──────────────────────────────────────────────────────────
   HERO PHASE  0% – 33%
   ────────────────────────────────────────────────────────── */
function HeroOverlay({ progress }: { progress: MotionValue<number> }) {
    const opacity = useTransform(progress, [0, 0.05, 0.28, 0.33], [0, 1, 1, 0]);
    const y = useTransform(progress, [0, 0.05, 0.28, 0.33], [40, 0, 0, -40]);

    return (
        <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
            style={{ opacity, y }}
        >
            {/* Top tag */}
            <motion.p className="font-[var(--font-body)] text-[10px] md:text-[11px] tracking-[0.5em] uppercase text-pagani-gold/70 mb-4">
                ◆&ensp;The Pinnacle of Automotive Art&ensp;◆
            </motion.p>

            {/* Title */}
            <h1 className="font-[var(--font-heading)] text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-wide uppercase leading-none">
                <span className="bg-gradient-to-r from-white via-pagani-gold to-white bg-clip-text text-transparent animate-shimmer">
                    {carData.hero.title}
                </span>
            </h1>

            <GoldDivider />

            {/* Price badge */}
            <div className="relative px-8 py-3 border border-pagani-gold/30 hud-corner">
                <p className="font-[var(--font-heading)] text-pagani-gold text-lg md:text-xl tracking-[0.25em] uppercase">
                    {carData.hero.price}
                </p>
            </div>

            {/* CTA */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="mt-8 px-10 py-3 bg-pagani-gold/10 border border-pagani-gold/40 text-pagani-gold font-[var(--font-heading)] text-[10px] md:text-xs tracking-[0.3em] uppercase hover:bg-pagani-gold hover:text-pagani-black transition-all duration-500 cursor-pointer"
            >
                {carData.hero.cta}
            </motion.button>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 flex flex-col items-center gap-2 animate-pulse-gold">
                <span className="font-[var(--font-body)] text-[9px] tracking-[0.4em] uppercase text-white/40">
                    Scroll to explore
                </span>
                <div className="w-px h-8 bg-gradient-to-b from-pagani-gold/60 to-transparent" />
            </div>
        </motion.div>
    );
}

/* ──────────────────────────────────────────────────────────
   DESIGN PHASE  33% – 66%
   ────────────────────────────────────────────────────────── */
function DesignOverlay({ progress }: { progress: MotionValue<number> }) {
    const opacity = useTransform(progress, [0.33, 0.38, 0.61, 0.66], [0, 1, 1, 0]);
    const x = useTransform(progress, [0.33, 0.38, 0.61, 0.66], [-60, 0, 0, 60]);

    return (
        <motion.div
            className="absolute inset-0 flex items-center px-6 md:px-16 lg:px-24"
            style={{ opacity }}
        >
            <motion.div
                className="max-w-xl"
                style={{ x }}
            >
                {/* Section tag */}
                <p className="font-[var(--font-body)] text-[10px] tracking-[0.5em] uppercase text-pagani-gold/60 mb-3">
                    02 / Design Philosophy
                </p>

                {/* Title */}
                <h2 className="font-[var(--font-heading)] text-3xl md:text-5xl lg:text-6xl font-bold tracking-wider uppercase text-white mb-2">
                    {carData.design.title}
                </h2>

                <GoldDivider />

                {/* Description card */}
                <div className="relative p-6 border border-pagani-gold/15 hud-corner bg-pagani-black/60 backdrop-blur-sm">
                    <p className="font-[var(--font-body)] text-sm md:text-base leading-relaxed text-white/70 tracking-wide">
                        {carData.design.description}
                    </p>
                </div>
            </motion.div>
        </motion.div>
    );
}

/* ──────────────────────────────────────────────────────────
   ENGINE PHASE  66% – 100%
   ────────────────────────────────────────────────────────── */
function EngineOverlay({ progress }: { progress: MotionValue<number> }) {
    const opacity = useTransform(progress, [0.66, 0.72, 0.95, 1], [0, 1, 1, 1]);
    const x = useTransform(progress, [0.66, 0.72], [60, 0]);

    return (
        <motion.div
            className="absolute inset-0 flex items-center justify-end px-6 md:px-16 lg:px-24"
            style={{ opacity }}
        >
            <motion.div
                className="text-right max-w-lg"
                style={{ x }}
            >
                {/* Section tag */}
                <p className="font-[var(--font-body)] text-[10px] tracking-[0.5em] uppercase text-pagani-gold/60 mb-3">
                    03 / Powertrain
                </p>

                <h2 className="font-[var(--font-heading)] text-3xl md:text-5xl lg:text-6xl font-bold tracking-wider uppercase text-white mb-2">
                    {carData.engine.title}
                </h2>

                <GoldDivider />

                {/* Specs list */}
                <div className="relative p-6 border border-pagani-gold/15 hud-corner bg-pagani-black/60 backdrop-blur-sm space-y-4">
                    {carData.engine.specs.map((spec) => (
                        <div
                            key={spec.label}
                            className="flex items-center justify-end gap-4"
                        >
                            <span className="font-[var(--font-body)] text-[10px] tracking-[0.3em] uppercase text-white/40">
                                {spec.label}
                            </span>
                            <span className="font-[var(--font-heading)] text-sm md:text-base tracking-wider text-pagani-gold">
                                {spec.value}
                            </span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}

/* ── MAIN EXPORT ───────────────────────────────────────── */
export default function ZondaExperience({ scrollYProgress }: Props) {
    return (
        <div className="absolute inset-0" style={{ zIndex: 10 }}>
            {/* Dark vignette overlay */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
                }}
            />

            <HeroOverlay progress={scrollYProgress} />
            <DesignOverlay progress={scrollYProgress} />
            <EngineOverlay progress={scrollYProgress} />
        </div>
    );
}
