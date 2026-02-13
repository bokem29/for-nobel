import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HeartDoodle, WavyUnderline, FlowerDoodle } from './Doodles';
import TypewriterText from './TypewriterText';

const ClosingSection: React.FC = () => {
    // GANTI DENGAN TANGGAL KALIAN
    const startDate = new Date('2024-12-25');
    const [days, setDays] = useState(0);

    useEffect(() => {
        const now = new Date();
        const diff = Math.floor((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
        setDays(diff);
    }, []);

    return (
        <section className="py-28 md:py-36 px-8 flex flex-col items-center justify-center relative min-h-[80vh]">
            {/* Decorative top */}
            <motion.div className="flex items-center gap-4 mb-20"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                <div className="w-12 h-[1px] bg-[var(--color-sage)]" />
                <FlowerDoodle className="text-[var(--color-sage)] w-6 h-6" delay={0.3} />
                <div className="w-12 h-[1px] bg-[var(--color-sage)]" />
            </motion.div>

            {/* Days label */}
            <motion.p
                className="text-lg md:text-xl text-[var(--color-ink-faint)] tracking-[0.35em] uppercase mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                our streak
            </motion.p>

            {/* Big number */}
            <motion.div
                className="relative mb-8"
                initial={{ opacity: 0, scale: 0.3 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3, type: "spring", bounce: 0.3 }}
            >
                <span
                    className="text-8xl md:text-[10rem] text-[var(--color-ink)] font-light block leading-none"
                    style={{ fontFamily: 'Quicksand, sans-serif' }}
                >
                    {days}
                </span>
                {/* Decorative doodle near number */}
                <motion.div
                    className="absolute -right-8 -top-4 text-[var(--color-pink)]"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 0.4, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.2 }}
                >
                    <HeartDoodle delay={1.2} className="w-8 h-8" />
                </motion.div>
            </motion.div>

            {/* Days unit */}
            <motion.p
                className="text-lg md:text-xl text-[var(--color-ink-faint)] tracking-[0.35em] uppercase mb-16"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
            >
                hari
            </motion.p>

            {/* Heart */}
            <motion.div
                className="text-[var(--color-pink)] mb-12"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 0.5, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.8 }}
            >
                <HeartDoodle delay={1} className="w-14 h-14" />
            </motion.div>

            {/* Final message - BIGGER */}
            <motion.div
                className="text-center max-w-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.5, duration: 1.5 }}
            >
                <p
                    className="text-3xl md:text-4xl text-[var(--color-ink)] leading-relaxed mb-6"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                >
                    <TypewriterText
                        text="yaa semoga tetap bersama,"
                        delay={1.8}
                        speed={0.05}
                    />
                </p>
                <p
                    className="text-3xl md:text-4xl text-[var(--color-ink)] leading-relaxed"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                >
                    <TypewriterText
                        text="selamanya i think?"
                        delay={4.5}
                        speed={0.12}
                    />
                </p>
                <motion.div
                    className="mt-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 6 }}
                >
                    <WavyUnderline className="text-[var(--color-pink)] mx-auto" width={120} />
                </motion.div>
            </motion.div>

            {/* Footer */}
            <motion.p
                className="absolute bottom-10 text-xs text-[var(--color-ink-faint)] tracking-[0.25em] uppercase"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.4 }}
                viewport={{ once: true }}
                transition={{ delay: 6.5 }}
            >
                dibuat dengan sepenuh hati
            </motion.p>
        </section>
    );
};

export default ClosingSection;
