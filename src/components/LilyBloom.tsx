import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LilyBloomProps {
    onComplete: () => void;
}

const LilyBloom: React.FC<LilyBloomProps> = ({ onComplete }) => {
    const [isWatering, setIsWatering] = useState(false);
    const [waterLevel, setWaterLevel] = useState(0);
    const [phase, setPhase] = useState<'idle' | 'growing' | 'blooming' | 'done'>('idle');
    const [drops, setDrops] = useState<{ id: number; x: number }[]>([]);

    // Water drops animation
    useEffect(() => {
        if (!isWatering) return;

        const interval = setInterval(() => {
            setDrops(prev => [
                ...prev.slice(-8),
                { id: Date.now(), x: -10 + Math.random() * 20 }
            ]);
            setWaterLevel(prev => {
                const next = Math.min(prev + 2, 100);
                if (next >= 30 && phase === 'idle') setPhase('growing');
                if (next >= 70 && phase === 'growing') setPhase('blooming');
                if (next >= 100) {
                    setPhase('done');
                    setIsWatering(false);
                }
                return next;
            });
        }, 120);

        return () => clearInterval(interval);
    }, [isWatering, phase]);

    // Auto transition after bloom
    useEffect(() => {
        if (phase === 'done') {
            const timer = setTimeout(onComplete, 2500);
            return () => clearTimeout(timer);
        }
    }, [phase, onComplete]);

    const stemHeight = phase === 'idle' ? 40 : Math.min(40 + waterLevel * 1.2, 160);
    const showLeaves = waterLevel > 25;
    const showBud = waterLevel > 45;
    const petalProgress = phase === 'blooming' || phase === 'done' ? Math.min((waterLevel - 70) / 30, 1) : 0;

    return (
        <motion.section
            className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-[var(--color-cream)]"
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
        >
            {/* Background dots */}
            <div className="absolute inset-0 opacity-[0.025]"
                style={{
                    backgroundImage: `radial-gradient(circle, var(--color-ink) 1px, transparent 1px)`,
                    backgroundSize: '28px 28px'
                }}
            />

            {/* Soft background blobs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-[var(--color-sage-light)] rounded-full blur-[120px] opacity-20" />
                <div className="absolute bottom-[10%] right-[5%] w-[350px] h-[350px] bg-[var(--color-pink-light)] rounded-full blur-[120px] opacity-15" />
            </div>

            <div className="relative z-10 flex flex-col items-center">
                {/* SVG Lily */}
                <svg width="240" height="300" viewBox="0 0 240 300" className="overflow-visible">
                    {/* Soil / ground */}
                    <motion.ellipse
                        cx="120" cy="280"
                        rx="50" ry="12"
                        fill="var(--color-sage-dark)"
                        opacity={0.3}
                        initial={{ rx: 40 }}
                        animate={{ rx: waterLevel > 10 ? 55 : 45 }}
                        transition={{ duration: 1 }}
                    />

                    {/* Stem */}
                    <motion.path
                        d={`M120 280 C120 280 ${118 + Math.sin(waterLevel * 0.05) * 3} ${280 - stemHeight * 0.5} 120 ${280 - stemHeight}`}
                        stroke="var(--color-sage-dark)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: waterLevel > 5 ? 1 : 0.3 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />

                    {/* Left leaf */}
                    {showLeaves && (
                        <motion.path
                            d={`M120 ${280 - stemHeight * 0.4} C110 ${280 - stemHeight * 0.4 - 15} 85 ${280 - stemHeight * 0.4 - 20} 80 ${280 - stemHeight * 0.4 - 8}`}
                            stroke="var(--color-sage)"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 0.8 }}
                            transition={{ duration: 1.2 }}
                        />
                    )}
                    {showLeaves && (
                        <motion.path
                            d={`M120 ${280 - stemHeight * 0.4} C110 ${280 - stemHeight * 0.4 - 12} 90 ${280 - stemHeight * 0.4 - 22} 82 ${280 - stemHeight * 0.4 - 12}`}
                            stroke="var(--color-sage)"
                            strokeWidth="1"
                            fill="var(--color-sage-light)"
                            fillOpacity={0.3}
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 0.6 }}
                            transition={{ duration: 1.2, delay: 0.2 }}
                        />
                    )}

                    {/* Right leaf */}
                    {showLeaves && waterLevel > 35 && (
                        <motion.path
                            d={`M120 ${280 - stemHeight * 0.6} C130 ${280 - stemHeight * 0.6 - 15} 155 ${280 - stemHeight * 0.6 - 18} 158 ${280 - stemHeight * 0.6 - 5}`}
                            stroke="var(--color-sage)"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 0.8 }}
                            transition={{ duration: 1 }}
                        />
                    )}

                    {/* Flower bud / petals */}
                    {showBud && (
                        <g transform={`translate(120, ${280 - stemHeight})`}>
                            {/* Bud base */}
                            <motion.ellipse
                                cx="0" cy="0"
                                rx="6" ry="10"
                                fill="var(--color-sage)"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 0.5 }}
                            />

                            {/* Petals - 6 petals blooming outward */}
                            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                                <motion.ellipse
                                    key={i}
                                    cx="0"
                                    cy={petalProgress > 0 ? -18 : -6}
                                    rx={petalProgress > 0 ? 8 : 3}
                                    ry={petalProgress > 0 ? 18 : 8}
                                    fill="var(--color-pink-light)"
                                    stroke="var(--color-pink)"
                                    strokeWidth="0.5"
                                    opacity={0.85}
                                    transform={`rotate(${angle})`}
                                    initial={{ cy: -6, rx: 3, ry: 8, opacity: 0 }}
                                    animate={{
                                        cy: petalProgress > 0 ? -20 : -6,
                                        rx: petalProgress > 0 ? 9 + i * 0.3 : 3,
                                        ry: petalProgress > 0 ? 20 : 8,
                                        opacity: petalProgress > 0 ? 0.8 : 0.4,
                                    }}
                                    transition={{ duration: 1.5, delay: i * 0.15, ease: "easeOut" }}
                                />
                            ))}

                            {/* Inner petals */}
                            {petalProgress > 0.3 && [30, 90, 150, 210, 270, 330].map((angle, i) => (
                                <motion.ellipse
                                    key={`inner-${i}`}
                                    cx="0"
                                    cy="-14"
                                    rx="5"
                                    ry="14"
                                    fill="var(--color-pink)"
                                    opacity={0.4}
                                    transform={`rotate(${angle})`}
                                    initial={{ ry: 0, opacity: 0 }}
                                    animate={{ ry: 14, opacity: 0.4 }}
                                    transition={{ duration: 1.2, delay: 0.5 + i * 0.1 }}
                                />
                            ))}

                            {/* Center */}
                            {petalProgress > 0.5 && (
                                <motion.circle
                                    cx="0" cy="0"
                                    r="5"
                                    fill="var(--color-sage-light)"
                                    stroke="var(--color-sage)"
                                    strokeWidth="1"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.6, delay: 0.8 }}
                                />
                            )}

                            {/* Stamen dots */}
                            {petalProgress > 0.7 && [0, 72, 144, 216, 288].map((angle, i) => (
                                <motion.circle
                                    key={`stamen-${i}`}
                                    cx={Math.cos(angle * Math.PI / 180) * 8}
                                    cy={Math.sin(angle * Math.PI / 180) * 8}
                                    r="1.5"
                                    fill="var(--color-pink-dark)"
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 0.7, scale: 1 }}
                                    transition={{ delay: 1 + i * 0.1, duration: 0.3 }}
                                />
                            ))}
                        </g>
                    )}

                    {/* Water drops */}
                    <AnimatePresence>
                        {drops.map(drop => (
                            <motion.circle
                                key={drop.id}
                                cx={120 + drop.x}
                                cy={80}
                                r="3"
                                fill="var(--color-sage-light)"
                                opacity={0.6}
                                initial={{ cy: 60, opacity: 0.8, r: 2.5 }}
                                animate={{ cy: 265, opacity: 0, r: 1.5 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1.2, ease: "easeIn" }}
                            />
                        ))}
                    </AnimatePresence>
                </svg>

                {/* Water button */}
                {phase !== 'done' && (
                    <motion.button
                        className="mt-10 relative select-none"
                        onMouseDown={() => setIsWatering(true)}
                        onMouseUp={() => setIsWatering(false)}
                        onMouseLeave={() => setIsWatering(false)}
                        onTouchStart={() => setIsWatering(true)}
                        onTouchEnd={() => setIsWatering(false)}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        whileTap={{ scale: 0.96 }}
                    >
                        {/* Watering can SVG icon */}
                        <div className="flex flex-col items-center gap-3">
                            <motion.svg
                                width="48" height="48" viewBox="0 0 48 48" fill="none"
                                animate={isWatering ? { rotate: [0, -15, -15], y: [0, -3, -3] } : { rotate: 0, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* Can body */}
                                <path
                                    d="M12 20 L12 38 C12 40 14 42 16 42 L32 42 C34 42 36 40 36 38 L36 20 Z"
                                    stroke="var(--color-sage-dark)"
                                    strokeWidth="2"
                                    fill="var(--color-sage-light)"
                                    fillOpacity={0.4}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                {/* Handle */}
                                <path
                                    d="M28 20 C28 12 36 12 36 20"
                                    stroke="var(--color-sage-dark)"
                                    strokeWidth="2"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                                {/* Spout */}
                                <path
                                    d="M12 24 L4 18 L2 18"
                                    stroke="var(--color-sage-dark)"
                                    strokeWidth="2"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                {/* Water line */}
                                {waterLevel > 10 && (
                                    <motion.rect
                                        x="14" y={40 - (waterLevel * 0.2)}
                                        width="20"
                                        height={waterLevel * 0.2}
                                        rx="2"
                                        fill="var(--color-sage-light)"
                                        opacity={0.5}
                                        initial={{ height: 0 }}
                                        animate={{ height: Math.max(0, 20 - waterLevel * 0.2) }}
                                    />
                                )}
                            </motion.svg>

                            <span
                                className="text-base text-[var(--color-ink-faint)] tracking-[0.2em] uppercase"
                            >
                                {phase === 'idle' && 'tekan & tahan untuk siram'}
                                {phase === 'growing' && 'terus siram...'}
                                {phase === 'blooming' && 'hampir mekar!'}
                            </span>

                            {/* Progress indicator */}
                            <div className="w-32 h-1 bg-[var(--color-sage-light)] rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-[var(--color-sage)] rounded-full"
                                    style={{ width: `${waterLevel}%` }}
                                    transition={{ duration: 0.1 }}
                                />
                            </div>
                        </div>
                    </motion.button>
                )}

                {/* Bloom complete message */}
                {phase === 'done' && (
                    <motion.div
                        className="mt-12 text-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    >
                        <p
                            className="text-3xl md:text-4xl text-[var(--color-ink)] leading-relaxed"
                            style={{ fontFamily: 'Playfair Display, serif' }}
                        >
                            cantik, kan?
                        </p>
                        <p
                            className="text-xl text-[var(--color-ink-light)] mt-2"
                            style={{ fontFamily: 'Playfair Display, serif' }}
                        >
                            sama kayak kamu.
                        </p>
                    </motion.div>
                )}
            </div>
        </motion.section>
    );
};

export default LilyBloom;
