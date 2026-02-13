import React from 'react';
import { motion } from 'framer-motion';

interface FlowerProps {
    isWatered: boolean;
    onBloom: () => void;
}

const Flower: React.FC<FlowerProps> = ({ isWatered, onBloom }) => {
    return (
        <div className="relative flex flex-col items-center justify-end h-64 w-32">
            {/* Stem */}
            <motion.div
                className="w-1.5 bg-[#8FA893] rounded-full origin-bottom opacity-90"
                initial={{ height: 0 }}
                animate={{ height: isWatered ? 150 : 0 }}
                transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
            />

            {/* Leaves */}
            <motion.div
                className="absolute bottom-10 left-1 w-8 h-4 bg-[#8FA893] rounded-tr-full rounded-bl-full origin-bottom-left opacity-90"
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: isWatered ? 1 : 0 }}
                transition={{ duration: 1, delay: 1.5 }}
            />
            <motion.div
                className="absolute bottom-16 right-1 w-8 h-4 bg-[#8FA893] rounded-tl-full rounded-br-full origin-bottom-right opacity-90"
                initial={{ scale: 0, rotate: 45 }}
                animate={{ scale: isWatered ? 1 : 0 }}
                transition={{ duration: 1, delay: 1.8 }}
            />

            {/* Flower Head */}
            <motion.div
                className="absolute top-0"
                initial={{ scale: 0 }}
                animate={{ scale: isWatered ? 1 : 0 }}
                transition={{ duration: 1, delay: 2.5, type: "spring" }}
                onAnimationComplete={() => {
                    if (isWatered) onBloom();
                }}
            >
                <div className="relative w-20 h-20">
                    {/* Petals */}
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                        <motion.div
                            key={deg}
                            className="absolute top-1/2 left-1/2 w-8 h-12 bg-[#F4C2C2] border border-white/20 rounded-full origin-bottom shadow-sm"
                            style={{ rotate: deg, x: '-50%', y: '-100%' }}
                            initial={{ scale: 0 }}
                            animate={{ scale: isWatered ? 1 : 0 }}
                            transition={{ duration: 0.5, delay: 2.5 + Math.random() * 0.5 }}
                        />
                    ))}
                    {/* Center */}
                    <div className="absolute top-1/2 left-1/2 w-5 h-5 bg-[#FFE5B4] rounded-full -translate-x-1/2 -translate-y-1/2 z-10 shadow-inner" />
                </div>
            </motion.div>
        </div>
    );
};

export default Flower;
