import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

const FogReveal: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [canvasReady, setCanvasReady] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const w = container.clientWidth;
        const h = container.clientHeight;
        canvas.width = w;
        canvas.height = h;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Fog gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, h);
        gradient.addColorStop(0, '#E8E4DC');
        gradient.addColorStop(0.5, '#DDD8D0');
        gradient.addColorStop(1, '#E8E4DC');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);

        // Condensation dots
        ctx.fillStyle = 'rgba(200, 196, 188, 0.6)';
        for (let i = 0; i < 200; i++) {
            const x = Math.random() * w;
            const y = Math.random() * h;
            const r = 1 + Math.random() * 3;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Hint text in the fog
        ctx.fillStyle = 'rgba(170, 165, 155, 0.5)';
        ctx.font = '14px Quicksand, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('usap di sini...', w / 2, h / 2);

        // Finger swipe marks hints
        ctx.strokeStyle = 'rgba(190, 186, 178, 0.3)';
        ctx.lineWidth = 20;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.3, h * 0.3);
        ctx.lineTo(w * 0.35, h * 0.35);
        ctx.stroke();

        setCanvasReady(true);
    }, []);

    const wipe = useCallback((e: React.MouseEvent | React.TouchEvent) => {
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

        // Finger-like wipe with varying pressure
        ctx.beginPath();
        ctx.arc(x, y, 30, 0, Math.PI * 2);
        ctx.fill();

        // Softer edges
        ctx.beginPath();
        ctx.arc(x + 5, y - 3, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x - 5, y + 3, 20, 0, Math.PI * 2);
        ctx.fill();

        // Check reveal
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let transparent = 0;
        for (let i = 3; i < imageData.data.length; i += 16) {
            if (imageData.data[i] === 0) transparent++;
        }
        const total = imageData.data.length / 16;
        if (transparent / total > 0.35) setIsRevealed(true);
    }, [isRevealed]);

    return (
        <motion.section
            className="py-20 px-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <div className="max-w-3xl mx-auto">
                {/* Section label */}
                <motion.p
                    className="text-2xl md:text-3xl text-[var(--color-ink)] mb-8 ml-4"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    coba gosok dah
                </motion.p>

                {/* Fog window */}
                <div
                    ref={containerRef}
                    className="relative w-full h-72 md:h-80 rounded-2xl overflow-hidden shadow-inner border border-[var(--color-sage-light)]/30"
                >
                    {/* Hidden content underneath the fog */}
                    <div className={`absolute inset-0 flex items-center justify-center bg-[var(--color-paper)] p-8 transition-opacity duration-1000 ${isRevealed ? 'opacity-100' : 'opacity-100'}`}>
                        <div className="text-center max-w-md">
                            <p
                                className="text-3xl md:text-4xl text-[var(--color-ink)] leading-relaxed mb-4"
                                style={{ fontFamily: 'Playfair Display, serif' }}
                            >
                                Love is not love which alters when it alteration finds.
                            </p>
                            <motion.svg
                                viewBox="0 0 40 36" fill="none" className="w-10 h-10 mx-auto text-[var(--color-pink)]"
                                initial={{ scale: 0 }}
                                animate={isRevealed ? { scale: 1 } : {}}
                                transition={{ delay: 0.5, type: "spring" }}
                            >
                                <path
                                    d="M20 35 C20 35 2 24 2 12 C2 5 8 2 14 2 C17 2 19 4 20 7 C21 4 23 2 26 2 C32 2 38 5 38 12 C38 24 20 35 20 35Z"
                                    stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity={0.2}
                                />
                            </motion.svg>
                        </div>
                    </div>

                    {/* Fog canvas overlay */}
                    <canvas
                        ref={canvasRef}
                        className={`absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing transition-opacity duration-1000 ${isRevealed ? 'opacity-0 pointer-events-none' : ''}`}
                        onMouseDown={() => setIsDragging(true)}
                        onMouseUp={() => setIsDragging(false)}
                        onMouseLeave={() => setIsDragging(false)}
                        onMouseMove={(e) => isDragging && wipe(e)}
                        onTouchStart={() => setIsDragging(true)}
                        onTouchEnd={() => setIsDragging(false)}
                        onTouchMove={(e) => wipe(e)}
                    />
                </div>

                {!isRevealed && canvasReady && (
                    <motion.p
                        className="text-sm text-[var(--color-ink-faint)] mt-4 text-center tracking-wide"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        ( usap kaca yang berembun )
                    </motion.p>
                )}
            </div>
        </motion.section>
    );
};

export default FogReveal;
