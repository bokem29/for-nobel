import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Flower from './flower/Flower';
import Timeline from './Timeline';

const LandingPage: React.FC = () => {
    const [isWatered, setIsWatered] = useState(false);
    const [showTitle, setShowTitle] = useState(false);

    const handleWater = () => {
        if (!isWatered) {
            setIsWatered(true);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
            <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ duration: 2 }}
            >
                {/* Organic, breathing background blobs */}
                <div className="absolute w-[800px] h-[800px] bg-[var(--color-soft-rose)] rounded-full blur-[120px] -top-64 -left-64 mix-blend-multiply opacity-40 animate-pulse duration-[10s]"></div>
                <div className="absolute w-[600px] h-[600px] bg-[var(--color-sage)] rounded-full blur-[100px] top-40 -right-40 mix-blend-multiply opacity-30 animate-pulse duration-[12s] delay-1000"></div>
                <div className="absolute w-[700px] h-[700px] bg-[#E8D5C4] rounded-full blur-[100px] -bottom-32 left-1/3 mix-blend-multiply opacity-40 animate-pulse duration-[15s] delay-2000"></div>
            </motion.div>

            <div className="relative z-10 flex flex-col items-center gap-8">
                {/* Title Section - Revealed after bloom */}
                <div className="h-24 flex items-center justify-center">
                    {showTitle && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="text-center"
                        >
                            <h1 className="text-6xl md:text-8xl font-display text-[var(--color-deep-rose)] mb-4 drop-shadow-sm tracking-wide">Our Love Story</h1>
                            <p className="text-2xl font-body text-[#7A6E6E] italic font-light tracking-wide">Begins with a single bloom...</p>
                        </motion.div>
                    )}
                </div>

                {/* Flower Pot Area */}
                <div className="relative mt-10">
                    <Flower isWatered={isWatered} onBloom={() => setShowTitle(true)} />

                    {/* Soil/Pot */}
                    <motion.div
                        className="w-32 h-8 bg-amber-800/20 rounded-[50%] blur-sm mt-[-4px]"
                        animate={{ scale: isWatered ? 1.1 : 1 }}
                    />
                </div>

                {/* Interaction Area */}
                {!isWatered && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleWater}
                        className="mt-12 px-8 py-3 bg-white/40 backdrop-blur-sm border border-white/60 text-[var(--color-deep-rose)] rounded-full font-body text-lg shadow-[0_4px_14px_0_rgba(255,255,255,0.7)] hover:bg-white/60 transition-all cursor-pointer flex items-center gap-3 tracking-wider group"
                    >
                        <span className="group-hover:rotate-12 transition-transform duration-300">🚿</span>
                        <span className="font-medium">Water Me</span>
                    </motion.button>
                )}
            </div>

            {/* Floating Petals (Simple CSS Animation) */}
            {showTitle && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="w-full mt-20 z-20 relative"
                    >
                        <div className="animate-bounce text-center text-rose-400 mb-10">
                            <span className="text-sm uppercase tracking-widest">Scroll Down</span>
                            <div className="text-2xl">↓</div>
                        </div>
                        <Timeline />
                    </motion.div>

                    <div className="absolute inset-0 pointer-events-none overflow-hidden h-full">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="absolute text-2xl animate-float" style={{
                                left: `${Math.random() * 100}%`, // Random horizontal position
                                top: `${Math.random() * 100}%`, // Random vertical position
                                opacity: 0.6,
                                animationDelay: `${Math.random() * 5}s`,
                                animationDuration: `${5 + Math.random() * 5}s`
                            }}>🌸</div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default LandingPage;
