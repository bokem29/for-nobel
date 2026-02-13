import React from 'react';
import { motion } from 'framer-motion';

interface TypewriterTextProps {
    text: string;
    className?: string;
    delay?: number;
    speed?: number;
}

const TypewriterText: React.FC<TypewriterTextProps> = ({
    text,
    className = '',
    delay = 0,
    speed = 0.05,
}) => {
    return (
        <span className={className}>
            {text.split('').map((char, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.08, delay: delay + i * speed }}
                >
                    {char}
                </motion.span>
            ))}
        </span>
    );
};

export default TypewriterText;
