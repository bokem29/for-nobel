import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

interface ScratchRevealProps {
    hiddenText: string;
    width?: number;
    height?: number;
}

const ScratchReveal: React.FC<ScratchRevealProps> = ({
    hiddenText,
    width = 320,
    height = 100,
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const [isScratching, setIsScratching] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Fill with scratch surface
        ctx.fillStyle = '#C8D8C8';
        ctx.fillRect(0, 0, width, height);

        // Subtle text
        ctx.fillStyle = '#A8BFA8';
        ctx.font = '13px Quicksand, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('garuk di sini', width / 2, height / 2 + 5);

        // scratchy marks
        ctx.strokeStyle = '#B8CCB8';
        ctx.lineWidth = 0.5;
        for (let i = 0; i < 30; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + 6 + Math.random() * 8, y + (Math.random() - 0.5) * 4);
            ctx.stroke();
        }
    }, [width, height]);

    const scratch = useCallback((e: React.MouseEvent | React.TouchEvent) => {
        const canvas = canvasRef.current;
        if (!canvas || isRevealed) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        let x: number, y: number;

        if ('touches' in e) {
            x = e.touches[0].clientX - rect.left;
            y = e.touches[0].clientY - rect.top;
        } else {
            x = e.clientX - rect.left;
            y = e.clientY - rect.top;
        }

        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();

        // Check reveal percentage
        const imageData = ctx.getImageData(0, 0, width, height);
        const pixels = imageData.data;
        let transparent = 0;
        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] === 0) transparent++;
        }
        const ratio = transparent / (pixels.length / 4);
        if (ratio > 0.4) setIsRevealed(true);
    }, [width, height, isRevealed]);

    return (
        <motion.div
            className="relative inline-block rounded-xl overflow-hidden shadow-sm"
            style={{ width, height }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Hidden content */}
            <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-pink-light)] rounded-xl px-6">
                <p
                    className="text-center text-[var(--color-ink)] leading-relaxed"
                    style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px' }}
                >
                    {hiddenText}
                </p>
            </div>

            {/* Scratch canvas */}
            <canvas
                ref={canvasRef}
                width={width}
                height={height}
                className={`absolute inset-0 rounded-xl cursor-grab active:cursor-grabbing transition-opacity duration-700 ${isRevealed ? 'opacity-0 pointer-events-none' : ''}`}
                onMouseDown={() => setIsScratching(true)}
                onMouseUp={() => setIsScratching(false)}
                onMouseLeave={() => setIsScratching(false)}
                onMouseMove={(e) => isScratching && scratch(e)}
                onTouchStart={() => setIsScratching(true)}
                onTouchEnd={() => setIsScratching(false)}
                onTouchMove={(e) => scratch(e)}
            />
        </motion.div>
    );
};

export default ScratchReveal;
