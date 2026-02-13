import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartDoodle, WavyUnderline } from './Doodles';

interface Bottle {
    id: number;
    message: string;
    x: number;
    delay: number;
    size: number;
}

const bottles: Bottle[] = [
    { id: 1, message: "Mencintai berarti memberi ruang untuk tumbuh", x: 15, delay: 0, size: 1 },
    { id: 2, message: "Bersama tanpa kehilangan diri sendiri.", x: 45, delay: 1.5, size: 0.9 },
    { id: 3, message: "Semoga hubungan kita bisa lebih baik kedepannya ya", x: 75, delay: 0.8, size: 1.05 },
    { id: 4, message: "Semoga kamu sehat selalu beserta keluargamu", x: 30, delay: 2.2, size: 0.95 },
    { id: 5, message: "I hope you know how important you are to me.", x: 60, delay: 1.2, size: 1 },
];

// SVG Bottle
const BottleSVG: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
    <svg width={32 * scale} height={56 * scale} viewBox="0 0 32 56" fill="none">
        {/* Bottle body */}
        <path
            d="M8 20C8 20 4 24 4 36C4 48 8 50 16 50C24 50 28 48 28 36C28 24 24 20 24 20"
            fill="rgba(200, 220, 200, 0.3)"
            stroke="rgba(200, 220, 200, 0.6)"
            strokeWidth="1.2"
        />
        {/* Bottle neck */}
        <path
            d="M12 20L12 10C12 8 13 6 16 6C19 6 20 8 20 10L20 20"
            fill="rgba(200, 220, 200, 0.25)"
            stroke="rgba(200, 220, 200, 0.6)"
            strokeWidth="1.2"
        />
        {/* Cork */}
        <rect x="13" y="4" width="6" height="4" rx="1" fill="rgba(180, 150, 100, 0.7)" />
        {/* Water inside */}
        <path
            d="M6 38C6 38 10 36 16 37C22 38 26 36 26 36L26 44C26 48 22 49 16 49C10 49 6 48 6 44Z"
            fill="rgba(140, 180, 200, 0.3)"
        />
        {/* Paper scroll inside */}
        <rect x="12" y="28" width="8" height="10" rx="1" fill="rgba(240, 230, 210, 0.6)" />
        {/* Shine */}
        <path
            d="M10 24C10 24 9 30 9 36"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="1"
            strokeLinecap="round"
        />
    </svg>
);

// Wave component
const Waves: React.FC = () => (
    <div className="absolute bottom-0 left-0 right-0 h-40 overflow-hidden">
        {[0, 1, 2].map(i => (
            <motion.div
                key={i}
                className="absolute left-0 right-0"
                style={{
                    bottom: `${i * 8}px`,
                    height: '60px',
                    opacity: 0.08 - i * 0.02,
                }}
                animate={{ x: [0, -80, 0] }}
                transition={{
                    duration: 6 + i * 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.5,
                }}
            >
                <svg width="200%" height="60" viewBox="0 0 1440 60" preserveAspectRatio="none">
                    <path
                        d="M0 30 C240 10 480 50 720 30 C960 10 1200 50 1440 30 L1440 60 L0 60Z"
                        fill="var(--color-sage)"
                    />
                </svg>
            </motion.div>
        ))}
    </div>
);

const MessageBottle: React.FC = () => {
    const [openedBottle, setOpenedBottle] = useState<number | null>(null);
    const [opened, setOpened] = useState<Set<number>>(new Set());

    const handleOpen = (id: number) => {
        setOpenedBottle(id);
        setOpened(prev => new Set(prev).add(id));
    };

    const allOpened = opened.size >= bottles.length;

    return (
        <motion.section
            className="py-24 px-6 relative overflow-hidden min-h-[90vh] flex flex-col"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Ocean gradient background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#E8E0D4] via-[#D4DDE4] to-[#B8C8D4]" />

            {/* Subtle sparkle dots */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-white"
                    style={{
                        left: `${5 + Math.random() * 90}%`,
                        top: `${10 + Math.random() * 50}%`,
                    }}
                    animate={{ opacity: [0, 0.4, 0] }}
                    transition={{
                        duration: 2 + Math.random() * 3,
                        repeat: Infinity,
                        delay: Math.random() * 4,
                    }}
                />
            ))}

            <div className="relative z-10 max-w-4xl mx-auto flex-1 flex flex-col">
                {/* Title */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2
                        className="text-4xl md:text-6xl text-[var(--color-ink)] mb-3"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                        pesan di dalam botol
                    </h2>
                    <WavyUnderline className="text-[var(--color-sage)] mx-auto" width={160} />
                    <p className="text-sm text-[var(--color-ink-faint)] mt-4 tracking-wider">
                        ( ketuk botol yang mengapung )
                    </p>
                </motion.div>

                {/* Bottles floating area */}
                <div className="relative flex-1 min-h-[350px]">
                    {bottles.map((bottle) => {
                        const isThisOpened = opened.has(bottle.id);
                        return (
                            <motion.div
                                key={bottle.id}
                                className="absolute cursor-pointer"
                                style={{
                                    left: `${bottle.x}%`,
                                    top: `${20 + (bottle.id % 3) * 20}%`,
                                    transform: `translate(-50%, -50%)`,
                                }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: bottle.delay * 0.3, duration: 0.8 }}
                                onClick={() => handleOpen(bottle.id)}
                            >
                                {/* Bobbing animation */}
                                <motion.div
                                    animate={{
                                        y: [0, -8, 0, -4, 0],
                                        rotate: [-3, 3, -2, 4, -3],
                                    }}
                                    transition={{
                                        duration: 4 + bottle.delay,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                    whileHover={{ scale: 1.15, y: -12 }}
                                    className="relative"
                                >
                                    <BottleSVG scale={bottle.size} />

                                    {/* Glow when not opened */}
                                    {!isThisOpened && (
                                        <motion.div
                                            className="absolute inset-0 rounded-full"
                                            style={{
                                                background: 'radial-gradient(circle, rgba(200,180,140,0.3) 0%, transparent 70%)',
                                                transform: 'scale(2)',
                                            }}
                                            animate={{ opacity: [0.3, 0.6, 0.3] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                    )}

                                    {/* Check mark if opened */}
                                    {isThisOpened && (
                                        <motion.div
                                            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[var(--color-sage)] flex items-center justify-center"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                        >
                                            <svg width="10" height="10" viewBox="0 0 12 12">
                                                <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                                            </svg>
                                        </motion.div>
                                    )}
                                </motion.div>

                                {/* Ripples */}
                                <motion.div
                                    className="absolute -bottom-3 left-1/2 -translate-x-1/2"
                                    animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.15, 0.05, 0.15] }}
                                    transition={{ duration: 3, repeat: Infinity, delay: bottle.delay * 0.2 }}
                                >
                                    <div className="w-12 h-3 rounded-full border border-[var(--color-sage)]/20" />
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Opened count */}
                <motion.div className="text-center mt-8">
                    <p className="text-sm text-[var(--color-ink-faint)]">
                        {opened.size} / {bottles.length} pesan ditemukan
                    </p>
                </motion.div>

                {/* All opened message */}
                {allOpened && (
                    <motion.div
                        className="text-center mt-6"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <p
                            className="text-2xl md:text-3xl text-[var(--color-ink)]"
                            style={{ fontFamily: 'Playfair Display, serif' }}
                        >
                            semua pesan sudah kamu temukan ♡
                        </p>
                    </motion.div>
                )}
            </div>

            {/* Waves at bottom */}
            <Waves />

            {/* Message modal */}
            <AnimatePresence>
                {openedBottle !== null && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center px-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpenedBottle(null)}
                    >
                        {/* Backdrop */}
                        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />

                        {/* Paper/scroll */}
                        <motion.div
                            className="relative bg-[var(--color-paper)] rounded-xl shadow-2xl p-8 md:p-10 max-w-sm w-full"
                            initial={{ scale: 0.5, y: 50, rotate: -5 }}
                            animate={{ scale: 1, y: 0, rotate: 0 }}
                            exit={{ scale: 0.5, y: 50, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 200 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Decorative tape */}
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-[var(--color-sage-light)] opacity-60"
                                style={{ transform: 'translateX(-50%) rotate(-2deg)' }}
                            />

                            {/* Notebook lines */}
                            <div className="absolute inset-0 pointer-events-none opacity-[0.04] rounded-xl overflow-hidden"
                                style={{
                                    backgroundImage: `repeating-linear-gradient(transparent, transparent 27px, var(--color-sage) 27px, var(--color-sage) 28px)`,
                                    backgroundPositionY: '12px',
                                }}
                            />

                            {/* Message */}
                            <motion.p
                                className="text-xl md:text-2xl text-[var(--color-ink)] text-center leading-relaxed relative z-10"
                                style={{ fontFamily: 'Playfair Display, serif' }}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                {bottles.find(b => b.id === openedBottle)?.message}
                            </motion.p>

                            {/* Heart */}
                            <motion.div
                                className="flex justify-center mt-6"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                            >
                                <HeartDoodle className="w-6 h-6 text-[var(--color-pink)]" delay={0.6} />
                            </motion.div>

                            {/* Close hint */}
                            <p className="text-xs text-[var(--color-ink-faint)] text-center mt-4">
                                ketuk di mana saja untuk tutup
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.section>
    );
};

export default MessageBottle;
