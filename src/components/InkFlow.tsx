import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HeartDoodle, FlowerDoodle, ArrowDown } from './Doodles';

const InkFlow: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [showArrow, setShowArrow] = useState(false);

    return (
        <section className="min-h-screen flex flex-col items-center justify-center relative px-8">
            {/* Dot pattern background */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `radial-gradient(circle, var(--color-ink) 1px, transparent 1px)`,
                    backgroundSize: '24px 24px'
                }}
            />

            {/* Decorative doodles scattered */}
            <motion.div
                className="absolute top-[15%] right-[10%] text-[var(--color-pink)] opacity-0"
                animate={{ opacity: 0.25 }}
                transition={{ delay: 5, duration: 2 }}
            >
                <FlowerDoodle delay={5} className="w-12 h-12" />
            </motion.div>
            <motion.div
                className="absolute bottom-[25%] left-[8%] text-[var(--color-sage)] opacity-0"
                animate={{ opacity: 0.2 }}
                transition={{ delay: 4.5, duration: 2 }}
            >
                <HeartDoodle delay={4.5} className="w-10 h-10" />
            </motion.div>

            <div className="relative z-10 max-w-2xl w-full">
                {/* Pink margin line */}
                <div className="absolute left-[-24px] md:left-[-32px] top-0 bottom-0 w-[2px] bg-[var(--color-pink)] opacity-30" />

                {/* First line - BIG */}
                <motion.h1
                    className="text-7xl md:text-9xl text-[var(--color-ink)] mb-4 leading-tight"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                >
                    {"hai Nobel,".split('').map((char, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2, delay: 0.5 + i * 0.15 }}
                        >
                            {char}
                        </motion.span>
                    ))}
                </motion.h1>

                {/* Second line */}
                <motion.h2
                    className="text-5xl md:text-7xl text-[var(--color-ink-light)] ml-6 md:ml-12 mb-6"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                >
                    {"ini byan...".split('').map((char, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.15, delay: 1.8 + i * 0.1 }}
                        >
                            {char}
                        </motion.span>
                    ))}
                </motion.h2>

                {/* Third line - extra context */}
                <motion.p
                    className="text-2xl md:text-3xl text-[var(--color-ink-faint)] ml-2 mt-8 leading-relaxed"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3.5, duration: 1.5 }}
                >
                    aku buat halaman ini buat kamu,
                </motion.p>
                <motion.p
                    className="text-2xl md:text-3xl text-[var(--color-ink-faint)] ml-10 mt-2 leading-relaxed"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 4.2, duration: 1.5 }}
                    onAnimationComplete={() => setShowArrow(true)}
                >
                    baca pelan-pelan..
                </motion.p>

                {/* Heart doodle near text */}
                <motion.div
                    className="absolute -right-8 md:-right-16 top-4 text-[var(--color-pink)]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ delay: 3, duration: 1 }}
                >
                    <HeartDoodle delay={3} className="w-12 h-12" />
                </motion.div>
            </div>

        </section>
    );
};

export default InkFlow;
