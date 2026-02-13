import React from 'react';
import { motion } from 'framer-motion';

// Hand-drawn heart SVG
export const HeartDoodle: React.FC<{ className?: string; delay?: number }> = ({ className = '', delay = 0 }) => (
    <motion.svg
        viewBox="0 0 40 36"
        fill="none"
        className={`w-8 h-8 ${className}`}
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay }}
    >
        <motion.path
            d="M20 35 C20 35 2 24 2 12 C2 5 8 2 14 2 C17 2 19 4 20 7 C21 4 23 2 26 2 C32 2 38 5 38 12 C38 24 20 35 20 35Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay }}
        />
    </motion.svg>
);

// Hand-drawn star SVG
export const StarDoodle: React.FC<{ className?: string; delay?: number }> = ({ className = '', delay = 0 }) => (
    <motion.svg
        viewBox="0 0 30 30"
        fill="none"
        className={`w-6 h-6 ${className}`}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
    >
        <motion.path
            d="M15 2 L17.5 11 L27 11 L19.5 17 L22 27 L15 21 L8 27 L10.5 17 L3 11 L12.5 11Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay }}
        />
    </motion.svg>
);

// Hand-drawn wavy underline
export const WavyUnderline: React.FC<{ className?: string; width?: number }> = ({ className = '', width = 120 }) => (
    <motion.svg
        viewBox={`0 0 ${width} 8`}
        fill="none"
        className={`${className}`}
        style={{ width: `${width}px`, height: '8px' }}
    >
        <motion.path
            d={`M0 4 Q${width * 0.1} 0 ${width * 0.2} 4 Q${width * 0.3} 8 ${width * 0.4} 4 Q${width * 0.5} 0 ${width * 0.6} 4 Q${width * 0.7} 8 ${width * 0.8} 4 Q${width * 0.9} 0 ${width} 4`}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
        />
    </motion.svg>
);

// Small flower doodle
export const FlowerDoodle: React.FC<{ className?: string; delay?: number }> = ({ className = '', delay = 0 }) => (
    <motion.svg
        viewBox="0 0 32 32"
        fill="none"
        className={`w-7 h-7 ${className}`}
        initial={{ opacity: 0, rotate: -20 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay }}
    >
        {/* Petals */}
        <motion.ellipse cx="16" cy="8" rx="4" ry="7" stroke="currentColor" strokeWidth="1" fill="none"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay }} />
        <motion.ellipse cx="16" cy="8" rx="4" ry="7" stroke="currentColor" strokeWidth="1" fill="none"
            transform="rotate(72 16 16)"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: delay + 0.1 }} />
        <motion.ellipse cx="16" cy="8" rx="4" ry="7" stroke="currentColor" strokeWidth="1" fill="none"
            transform="rotate(144 16 16)"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: delay + 0.2 }} />
        <motion.ellipse cx="16" cy="8" rx="4" ry="7" stroke="currentColor" strokeWidth="1" fill="none"
            transform="rotate(216 16 16)"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: delay + 0.3 }} />
        <motion.ellipse cx="16" cy="8" rx="4" ry="7" stroke="currentColor" strokeWidth="1" fill="none"
            transform="rotate(288 16 16)"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: delay + 0.4 }} />
        {/* Center */}
        <circle cx="16" cy="16" r="3" fill="currentColor" opacity="0.15" />
    </motion.svg>
);

// Arrow doodle pointing down
export const ArrowDown: React.FC<{ className?: string }> = ({ className = '' }) => (
    <motion.svg
        viewBox="0 0 24 40"
        fill="none"
        className={`w-5 h-8 ${className}`}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
        <path
            d="M12 2 L12 32 M6 26 L12 34 L18 26"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </motion.svg>
);
