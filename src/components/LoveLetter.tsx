import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartDoodle, WavyUnderline } from './Doodles';

const letterLines = [
    "Sayang,",
    "",
    "Aku nggak tahu harus mulai dari mana.",
    "Tapi yang aku tahu, sejak kenal kamu,",
    "dunia aku jadi lebih berwarna.",
    "",
    "Kamu itu bukan cuma orang yang aku sayang,",
    "tapi kamu adalah rumah yang selalu",
    "aku rindukan setiap hari.",
    "",
    "Makasih sudah jadi kamu.",
    "Makasih sudah sabar sama aku.",
    "Makasih sudah ada di sini.",
    "",
    "Aku sayang kamu, selalu.",
];

const LoveLetter: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showContent, setShowContent] = useState(false);

    const handleOpen = () => {
        if (!isOpen) {
            setIsOpen(true);
            setTimeout(() => setShowContent(true), 800);
        }
    };

    return (
        <motion.section
            className="py-20 px-6 flex flex-col items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Title */}
            <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <h2
                    className="text-4xl md:text-5xl text-[var(--color-ink)] mb-3"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                >
                    surat kecil buat kamu
                </h2>
                <WavyUnderline className="text-[var(--color-sage)] mx-auto" width={140} />
            </motion.div>

            {/* Letter */}
            <motion.div
                className="relative cursor-pointer"
                onClick={handleOpen}
                whileHover={!isOpen ? { scale: 1.02 } : {}}
            >
                {/* Envelope - back */}
                <motion.div
                    className="w-80 md:w-96 h-52 bg-[var(--color-sage)] rounded-lg shadow-lg relative overflow-hidden"
                    animate={isOpen ? { height: 0, opacity: 0, marginBottom: -20 } : {}}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                    {/* Diamond pattern on envelope */}
                    <div className="absolute inset-0 opacity-10">
                        <svg width="100%" height="100%">
                            <pattern id="diamonds" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                                <rect width="14" height="14" x="3" y="3" fill="none" stroke="white" strokeWidth="0.5" transform="rotate(45 10 10)" />
                            </pattern>
                            <rect width="100%" height="100%" fill="url(#diamonds)" />
                        </svg>
                    </div>

                    {/* Flap */}
                    <motion.div
                        className="absolute top-0 left-0 w-full h-1/2 bg-[var(--color-sage-dark)] origin-top z-10"
                        style={{ clipPath: "polygon(0 0, 50% 100%, 100% 0)" }}
                        animate={isOpen ? { rotateX: 180 } : {}}
                        transition={{ duration: 0.5 }}
                    />

                    {/* Center seal */}
                    {!isOpen && (
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                            <motion.div
                                className="w-14 h-14 rounded-full bg-[var(--color-pink)] shadow-md flex items-center justify-center"
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <HeartDoodle className="w-7 h-7 text-white" delay={0} />
                            </motion.div>
                        </div>
                    )}

                    {/* Bottom fold */}
                    <div
                        className="absolute bottom-0 left-0 w-full h-1/2 bg-[var(--color-sage)] brightness-95 z-5"
                        style={{ clipPath: "polygon(0 100%, 50% 0, 100% 100%)" }}
                    />
                </motion.div>

                {/* Letter paper */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className="w-80 md:w-96 bg-[var(--color-paper)] rounded-lg shadow-xl p-8 md:p-10 relative"
                            initial={{ y: -60, opacity: 0, scaleY: 0.3 }}
                            animate={{ y: 0, opacity: 1, scaleY: 1 }}
                            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                            style={{ transformOrigin: 'top' }}
                        >
                            {/* Notebook lines */}
                            <div className="absolute inset-0 pointer-events-none opacity-[0.06]"
                                style={{
                                    backgroundImage: `repeating-linear-gradient(transparent, transparent 27px, var(--color-sage) 27px, var(--color-sage) 28px)`,
                                    backgroundPositionY: '44px',
                                }}
                            />

                            {/* Red margin line */}
                            <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-[var(--color-pink)] opacity-20" />

                            {/* Letter content */}
                            {showContent && (
                                <div className="relative z-10 pl-4">
                                    {letterLines.map((line, i) => (
                                        <motion.p
                                            key={i}
                                            className={`text-base md:text-lg leading-[28px] ${line === "" ? "h-7" : "text-[var(--color-ink)]"} ${i === 0 ? "text-xl md:text-2xl mb-1" : ""} ${i === letterLines.length - 1 ? "mt-1 text-lg md:text-xl" : ""}`}
                                            style={{ fontFamily: 'Playfair Display, serif' }}
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.4, delay: i * 0.15 }}
                                        >
                                            {line}
                                        </motion.p>
                                    ))}

                                    {/* Signature area */}
                                    <motion.div
                                        className="mt-6 text-right pr-4"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: letterLines.length * 0.15 + 0.5, duration: 1 }}
                                    >
                                        <p
                                            className="text-lg text-[var(--color-ink-light)] italic"
                                            style={{ fontFamily: 'Playfair Display, serif' }}
                                        >
                                            — dari aku, yang selalu sayang kamu.
                                        </p>
                                        <motion.div className="flex justify-end mt-2">
                                            <HeartDoodle delay={letterLines.length * 0.15 + 1} className="w-6 h-6 text-[var(--color-pink)]" />
                                        </motion.div>
                                    </motion.div>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Open prompt */}
                {!isOpen && (
                    <motion.p
                        className="text-center mt-6 text-sm text-[var(--color-ink-faint)] tracking-wider"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        ( ketuk amplop untuk buka )
                    </motion.p>
                )}
            </motion.div>
        </motion.section>
    );
};

export default LoveLetter;
