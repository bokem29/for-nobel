import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface EnvelopeGateProps {
    onUnlock: () => void;
}

const EnvelopeGate: React.FC<EnvelopeGateProps> = ({ onUnlock }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleOpen = () => {
        if (!isOpen) {
            setIsOpen(true);
            setTimeout(() => {
                onUnlock();
            }, 1500); // Wait for open animation
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden z-50 bg-[var(--color-cream)]">
            {/* Background Decor */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[var(--color-sage-light)] rounded-full blur-[100px] opacity-40"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[var(--color-soft-pink)] rounded-full blur-[100px] opacity-30"></div>
            </div>

            <div className="relative cursor-pointer group" onClick={handleOpen}>
                <motion.div
                    initial={{ scale: 0.9, rotate: -2 }}
                    whileHover={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring" }}
                    className="relative"
                >
                    {/* Envelope Body (Back) */}
                    <div className="w-80 h-52 bg-[var(--color-sage)] rounded-lg shadow-xl relative overflow-hidden flex items-center justify-center">

                        {/* Letter Inside */}
                        <motion.div
                            className="absolute bg-white w-[90%] h-[90%] shadow-sm rounded-sm flex items-center justify-center"
                            animate={isOpen ? { y: -100, rotate: -2, scale: 1.1 } : { y: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                        >
                            <div className="text-center p-4">
                                <p className="font-display text-2xl text-[var(--color-deep-rose)]">For You</p>
                                <p className="text-[10px] text-gray-400 mt-2 tracking-widest uppercase">Tap to open</p>
                            </div>
                        </motion.div>

                        {/* Envelope Flap (Front - Bottom) */}
                        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[var(--color-sage-dark)] z-20 clipper-triangle-bottom"></div>

                        {/* Envelope Flap (Front - Sides) */}
                        <div className="absolute top-0 left-0 w-1/2 h-full bg-[var(--color-sage)] brightness-95 z-20 clipper-triangle-left"></div>
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--color-sage)] brightness-95 z-20 clipper-triangle-right"></div>
                    </div>

                    {/* Envelope Flap (Top - The Seal) */}
                    <motion.div
                        className="absolute top-0 left-0 w-full h-1/2 bg-[var(--color-sage-dark)] origin-top z-30 flex items-end justify-center rounded-b-lg shadow-md"
                        style={{ clipPath: "polygon(0 0, 50% 100%, 100% 0)" }}
                        animate={isOpen ? { rotateX: 180, zIndex: 0 } : { rotateX: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Wax Seal */}
                        {!isOpen && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="w-12 h-12 bg-[var(--color-soft-pink)] rounded-full mb-[-24px] shadow-lg flex items-center justify-center border-2 border-white/20"
                            >
                                <span className="text-white font-display text-xl">❤️</span>
                            </motion.div>
                        )}
                    </motion.div>
                </motion.div>

                {!isOpen && (
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        delay={0.5}
                        className="text-center mt-12 font-body text-[var(--color-text-main)] animate-pulse"
                    >
                        A special message awaits...
                    </motion.p>
                )}
            </div>
        </div>
    );
};

export default EnvelopeGate;
