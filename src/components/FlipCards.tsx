import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HeartDoodle, WavyUnderline } from './Doodles';

const reasons = [
    "karena kamu selalu bikin aku ketawa",
    "karena kamu sabar banget sama aku",
    "karena senyum kamu itu obat segalanya",
    "karena kamu selalu dengerin aku",
    "karena kamu selalu support impian aku",
    "karena pelukan kamu paling hangat",
];

const cardColors = [
    { front: 'bg-[var(--color-sage-light)]', accent: 'var(--color-sage)' },
    { front: 'bg-[var(--color-pink-light)]', accent: 'var(--color-pink)' },
    { front: 'bg-[var(--color-sage-light)]', accent: 'var(--color-sage)' },
    { front: 'bg-[var(--color-pink-light)]', accent: 'var(--color-pink)' },
    { front: 'bg-[var(--color-sage-light)]', accent: 'var(--color-sage)' },
    { front: 'bg-[var(--color-pink-light)]', accent: 'var(--color-pink)' },
];

const FlipCards: React.FC = () => {
    const [flipped, setFlipped] = useState<Set<number>>(new Set());
    const allFlipped = flipped.size === reasons.length;

    const toggleFlip = (index: number) => {
        setFlipped(prev => {
            const next = new Set(prev);
            if (next.has(index)) next.delete(index);
            else next.add(index);
            return next;
        });
    };

    return (
        <motion.section
            className="py-20 px-6 md:px-12 max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Title */}
            <motion.div
                className="text-center mb-14"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <h2
                    className="text-4xl md:text-6xl text-[var(--color-ink)] mb-3"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                >
                    kenapa aku sayang kamu?
                </h2>
                <WavyUnderline className="text-[var(--color-pink)] mx-auto" width={160} />
                <p className="text-sm text-[var(--color-ink-faint)] mt-4 tracking-wider">
                    ( ketuk kartu untuk buka )
                </p>
            </motion.div>

            {/* Cards grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
                {reasons.map((reason, i) => {
                    const isFlipped = flipped.has(i);
                    return (
                        <motion.div
                            key={i}
                            className="cursor-pointer"
                            style={{ perspective: '1000px' }}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            onClick={() => toggleFlip(i)}
                        >
                            <motion.div
                                className="relative w-full h-40 md:h-48"
                                animate={{ rotateY: isFlipped ? 180 : 0 }}
                                transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                {/* Front */}
                                <div
                                    className={`absolute inset-0 ${cardColors[i].front} rounded-xl flex flex-col items-center justify-center shadow-sm`}
                                    style={{ backfaceVisibility: 'hidden' }}
                                >
                                    <span
                                        className="text-5xl md:text-6xl font-light text-[var(--color-ink)] opacity-20"
                                        style={{ fontFamily: 'Playfair Display, serif' }}
                                    >
                                        {i + 1}
                                    </span>
                                    <motion.div
                                        className="mt-2"
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={cardColors[i].accent} strokeWidth="1.5">
                                            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                                        </svg>
                                    </motion.div>
                                </div>

                                {/* Back */}
                                <div
                                    className="absolute inset-0 bg-[var(--color-paper)] rounded-xl flex items-center justify-center shadow-md px-5 border border-[var(--color-sage-light)]/30"
                                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                                >
                                    <p
                                        className="text-base md:text-lg text-[var(--color-ink)] text-center leading-relaxed"
                                        style={{ fontFamily: 'Playfair Display, serif' }}
                                    >
                                        {reason}
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>
                    );
                })}
            </div>

            {/* All revealed message */}
            {allFlipped && (
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <p
                        className="text-2xl md:text-3xl text-[var(--color-ink)]"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                        ...dan masih sejuta alasan lainnya.
                    </p>
                    <motion.div className="mt-4 flex justify-center">
                        <HeartDoodle delay={0.3} className="w-8 h-8 text-[var(--color-pink)]" />
                    </motion.div>
                </motion.div>
            )}
        </motion.section>
    );
};

export default FlipCards;
