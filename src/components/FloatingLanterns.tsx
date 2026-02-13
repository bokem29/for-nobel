import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WavyUnderline } from './Doodles';

const wishes = [
    "semoga kita selalu begini",
    "aku mau tua bersamamu",
    "kamu rumah paling nyaman",
    "semoga sehat selalu ya",
    "aku sayang kamu, selalu",
    "makasih sudah ada",
    "kamu segalanya buat aku",
    "nggak bosen sama kamu",
];

interface Lantern {
    id: number;
    x: number;
    text: string;
    size: number;
    drift: number;
}

const FloatingLanterns: React.FC = () => {
    const [lanterns, setLanterns] = useState<Lantern[]>([]);
    const [wishIndex, setWishIndex] = useState(0);
    const allReleased = wishIndex >= wishes.length;

    const releaseLantern = () => {
        if (allReleased) return;

        const newLantern: Lantern = {
            id: Date.now(),
            x: 30 + Math.random() * 40, // 30-70% from left
            text: wishes[wishIndex],
            size: 0.8 + Math.random() * 0.4,
            drift: -30 + Math.random() * 60,
        };

        setLanterns(prev => [...prev, newLantern]);
        setWishIndex(prev => prev + 1);
    };

    return (
        <motion.section
            className="py-20 px-6 relative overflow-hidden"
            style={{ minHeight: '600px' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Dark sky background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#2C3E3A] via-[#1E2D29] to-[#2C3E3A] opacity-95" />

            {/* Stars */}
            <div className="absolute inset-0">
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 70}%`,
                        }}
                        animate={{ opacity: [0.2, 0.8, 0.2] }}
                        transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
                    />
                ))}
            </div>

            <div className="relative z-10 max-w-3xl mx-auto">
                {/* Title */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2
                        className="text-5xl md:text-6xl text-[var(--color-sage-light)] mb-3"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                        harapan kecilku
                    </h2>
                    <WavyUnderline className="text-[var(--color-sage)] mx-auto" width={140} />
                </motion.div>

                {/* Lantern display area */}
                <div className="relative h-80 md:h-96 mb-12">
                    <AnimatePresence>
                        {lanterns.map((lantern) => (
                            <motion.div
                                key={lantern.id}
                                className="absolute flex flex-col items-center"
                                style={{
                                    left: `${lantern.x}%`,
                                    bottom: '0%',
                                    transform: `scale(${lantern.size})`,
                                }}
                                initial={{ y: 0, opacity: 0.9 }}
                                animate={{
                                    y: -500,
                                    x: lantern.drift,
                                    opacity: [0.9, 1, 0.8, 0.3],
                                }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 8, ease: "easeOut" }}
                            >
                                {/* Lantern SVG */}
                                <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
                                    {/* Glow */}
                                    <circle cx="30" cy="45" r="25" fill="var(--color-sage-light)" opacity="0.15" />

                                    {/* Body */}
                                    <ellipse cx="30" cy="45" rx="18" ry="22"
                                        fill="none" stroke="var(--color-sage-light)" strokeWidth="1"
                                        opacity="0.7"
                                    />
                                    <ellipse cx="30" cy="45" rx="18" ry="22"
                                        fill="var(--color-sage-light)" opacity="0.08"
                                    />

                                    {/* Ribs */}
                                    <path d="M30 23 L30 67" stroke="var(--color-sage-light)" strokeWidth="0.5" opacity="0.3" />
                                    <path d="M15 35 Q30 50 45 35" stroke="var(--color-sage-light)" strokeWidth="0.5" opacity="0.2" />
                                    <path d="M13 45 Q30 55 47 45" stroke="var(--color-sage-light)" strokeWidth="0.5" opacity="0.2" />

                                    {/* Light inside */}
                                    <motion.circle
                                        cx="30" cy="50" r="5"
                                        fill="var(--color-pink-light)"
                                        opacity={0.6}
                                        animate={{ opacity: [0.4, 0.7, 0.4], r: [4, 6, 4] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />

                                    {/* Top ring */}
                                    <rect x="25" y="22" width="10" height="4" rx="1"
                                        fill="none" stroke="var(--color-sage-light)" strokeWidth="0.8" opacity="0.5"
                                    />
                                </svg>

                                {/* Wish text */}
                                <motion.p
                                    className="text-xs md:text-sm text-[var(--color-sage-light)] text-center mt-1 max-w-[120px] leading-snug"
                                    style={{ fontFamily: 'Playfair Display, serif', fontSize: '13px' }}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: [0, 1, 1, 0] }}
                                    transition={{ duration: 8, times: [0, 0.1, 0.6, 1] }}
                                >
                                    {lantern.text}
                                </motion.p>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Release button */}
                <div className="text-center">
                    {!allReleased ? (
                        <motion.button
                            onClick={releaseLantern}
                            className="group cursor-pointer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                        >
                            <div className="flex flex-col items-center gap-3">
                                {/* Unlit lantern icon */}
                                <svg width="40" height="50" viewBox="0 0 60 80" fill="none" className="group-hover:drop-shadow-[0_0_12px_rgba(200,216,200,0.3)] transition-all">
                                    <ellipse cx="30" cy="45" rx="18" ry="22"
                                        stroke="var(--color-sage-light)" strokeWidth="1.5" fill="none" opacity="0.5"
                                    />
                                    <rect x="25" y="22" width="10" height="4" rx="1"
                                        stroke="var(--color-sage-light)" strokeWidth="1" fill="none" opacity="0.5"
                                    />
                                    <motion.circle
                                        cx="30" cy="48" r="3"
                                        fill="var(--color-pink-light)" opacity={0.5}
                                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                    />
                                </svg>
                                <span className="text-base text-[var(--color-sage-light)] tracking-wider">
                                    ketuk untuk lepaskan harapan
                                </span>
                                <span className="text-xs text-[var(--color-sage)] opacity-50">
                                    {wishIndex} / {wishes.length}
                                </span>
                            </div>
                        </motion.button>
                    ) : (
                        <motion.p
                            className="text-xl text-[var(--color-sage-light)]"
                            style={{ fontFamily: 'Playfair Display, serif' }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1.5 }}
                        >
                            semua harapan sudah terbang...
                        </motion.p>
                    )}
                </div>
            </div>
        </motion.section>
    );
};

export default FloatingLanterns;
