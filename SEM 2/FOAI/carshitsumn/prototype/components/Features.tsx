"use client";

import { motion } from "framer-motion";

const features = [
    {
        title: "Aerodynamic Mastery",
        description:
            "The Chiron's adaptive rear wing deploys at 120 km/h, generating up to 350 kg of downforce at top speed. Every body line is wind-tunnel perfected — air is channelled, split, and expelled with sculptural precision to slice through the atmosphere.",
        stat: "350 kg",
        statLabel: "Downforce",
        icon: "◇",
    },
    {
        title: "Handcrafted Interior",
        description:
            "More than 150 hours of artisan labour go into each cabin. Hand-stitched leather, precision-milled aluminium, and exposed carbon fibre compose an interior where every seam is deliberate and every surface tells a story of meticulous craftsmanship.",
        stat: "150+",
        statLabel: "Hours per cabin",
        icon: "◈",
    },
    {
        title: "Quad-Turbo Engineering",
        description:
            "Four turbochargers orchestrate a two-stage sequential boost, delivering continuous, lag-free acceleration from idle to redline. The W16 inhales 60,000 litres of air per minute — a feat of thermodynamic engineering unmatched in automotive history.",
        stat: "60,000 L",
        statLabel: "Air per minute",
        icon: "◆",
    },
    {
        title: "Advanced Dynamics",
        description:
            "An intelligent all-wheel-drive system distributes torque asymmetrically across all four wheels in milliseconds, while adaptive magnetorheological dampers read the road 1,000 times per second — redefining the limits of traction and composure.",
        stat: "1,000x",
        statLabel: "Reads per second",
        icon: "◇",
    },
];

function FeatureCard({
    feature,
    index,
}: {
    feature: (typeof features)[number];
    index: number;
}) {
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, x: isEven ? -40 : 40, y: 30 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
            className="group relative"
        >
            {/* Gradient border wrapper */}
            <div className="relative p-[1px] bg-gradient-to-br from-pagani-gold/20 via-transparent to-pagani-gold/10 hover:from-pagani-gold/50 hover:to-pagani-gold/25 transition-all duration-700">
                <div className="relative bg-pagani-black/90 backdrop-blur-sm p-8 md:p-10 overflow-hidden min-h-[280px] flex flex-col">
                    {/* Hover glow layer */}
                    <div className="absolute inset-0 bg-gradient-to-br from-pagani-gold/[0.03] via-transparent to-pagani-gold/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-8 h-8">
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-pagani-gold/40 group-hover:bg-bright-gold/70 transition-colors duration-500" />
                        <div className="absolute top-0 left-0 w-[1px] h-full bg-pagani-gold/40 group-hover:bg-bright-gold/70 transition-colors duration-500" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-8 h-8">
                        <div className="absolute bottom-0 right-0 w-full h-[1px] bg-pagani-gold/20 group-hover:bg-bright-gold/40 transition-colors duration-500" />
                        <div className="absolute bottom-0 right-0 w-[1px] h-full bg-pagani-gold/20 group-hover:bg-bright-gold/40 transition-colors duration-500" />
                    </div>

                    {/* Top row: icon + number + stat */}
                    <div className="relative z-10 flex items-start justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <span className="text-pagani-gold/50 text-lg group-hover:text-bright-gold transition-colors duration-500">
                                {feature.icon}
                            </span>
                            <span className="font-[var(--font-heading)] text-[10px] tracking-[0.3em] text-white/15 group-hover:text-white/25 transition-colors duration-500">
                                0{index + 1}
                            </span>
                        </div>

                        {/* Stat badge */}
                        <div className="text-right">
                            <p className="font-[var(--font-heading)] text-xl md:text-2xl text-pagani-gold/80 font-bold tracking-wide group-hover:text-bright-gold transition-colors duration-500">
                                {feature.stat}
                            </p>
                            <p className="font-[var(--font-body)] text-[8px] tracking-[0.35em] uppercase text-white/25 group-hover:text-white/40 transition-colors duration-500">
                                {feature.statLabel}
                            </p>
                        </div>
                    </div>

                    {/* Gold accent bar */}
                    <div className="relative z-10 w-8 h-[1px] bg-pagani-gold/40 mb-5 group-hover:w-16 group-hover:bg-bright-gold/60 transition-all duration-600" />

                    {/* Title */}
                    <h3 className="relative z-10 font-[var(--font-heading)] text-base md:text-lg lg:text-xl tracking-[0.15em] uppercase text-white mb-4 group-hover:text-white transition-colors duration-500">
                        {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="relative z-10 font-[var(--font-body)] text-sm md:text-[15px] leading-[1.8] text-white/40 tracking-wide group-hover:text-white/60 transition-colors duration-500 mt-auto">
                        {feature.description}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

export default function Features() {
    return (
        <section className="relative py-32 md:py-40 px-6 md:px-16 lg:px-24 overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-pagani-black via-carbon-gray/40 to-pagani-black" />

            {/* Decorative horizontal line */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-pagani-gold/[0.04]" />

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
                        ◆&ensp;Engineering Excellence&ensp;◆
                    </p>

                    <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider uppercase">
                        <span className="bg-gradient-to-r from-white/90 via-pagani-gold to-white/90 bg-clip-text text-transparent">
                            Features
                        </span>
                    </h2>

                    <div className="flex items-center justify-center gap-3 mt-6">
                        <div className="h-px w-20 bg-gradient-to-r from-transparent to-pagani-gold/40" />
                        <div className="w-2 h-2 rotate-45 border border-pagani-gold/40" />
                        <div className="h-px w-20 bg-gradient-to-l from-transparent to-pagani-gold/40" />
                    </div>

                    <p className="mt-6 font-[var(--font-body)] text-sm md:text-base tracking-wider text-white/30 max-w-2xl mx-auto">
                        Where art meets aerodynamics — each element obsessively refined to
                        deliver an experience beyond mere transportation.
                    </p>
                </motion.div>

                {/* Feature cards */}
                <div className="grid md:grid-cols-2 gap-4 md:gap-5">
                    {features.map((feature, i) => (
                        <FeatureCard key={feature.title} feature={feature} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
