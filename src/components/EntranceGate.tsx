import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EntranceGateProps {
    onUnlock: () => void;
}

const EntranceGate: React.FC<EntranceGateProps> = ({ onUnlock }) => {
    const [passcode, setPasscode] = useState('');
    const [error, setError] = useState(false);
    const [isUnlocked, setIsUnlocked] = useState(false);

    // Hardcoded for demo - in real app, maybe environment variable or hash
    const CORRECT_CODE = "love";

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (passcode.toLowerCase() === CORRECT_CODE) {
            setIsUnlocked(true);
            setTimeout(() => {
                onUnlock();
            }, 1000); // Wait for unlock animation
        } else {
            setError(true);
            setTimeout(() => setError(false), 500);
        }
    };

    if (isUnlocked) {
        return (
            <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-cream)]"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 1 }}
                onAnimationComplete={() => onUnlock()}
            >
                <motion.div
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-8xl"
                >
                    🔓
                </motion.div>
            </motion.div>
        )
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden z-40">
            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -left-20 w-96 h-96 bg-[var(--color-soft-rose)] rounded-full blur-[100px] opacity-50"></div>
                <div className="absolute top-1/2 -right-20 w-80 h-80 bg-[var(--color-sage)] rounded-full blur-[100px] opacity-40"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="paper-texture p-10 rounded-3xl shadow-xl w-full max-w-md text-center border-white/40 relative z-10"
            >
                <div className="text-6xl mb-6 animate-breathe">🔒</div>
                <h2 className="text-4xl font-display text-[var(--color-deep-rose)] mb-2 drop-shadow-sm">Our Secret World</h2>
                <p className="text-[#7A6E6E] mb-8 font-body text-xl italic">Enter the magic word to unlock our memories.</p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="relative">
                        <motion.input
                            type="text"
                            placeholder="What's the magic word?"
                            value={passcode}
                            onChange={(e) => setPasscode(e.target.value)}
                            className={`w-full px-6 py-3 rounded-full border border-white/60 focus:outline-none focus:border-[var(--color-dusty-pink)] font-body text-lg bg-white/40 transition-colors placeholder:text-gray-400 text-[var(--color-deep-rose)] ${error ? 'border-red-300 bg-red-50/50' : ''}`}
                            animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-3 bg-[var(--color-deep-rose)] text-white rounded-full font-bold shadow-md hover:bg-[var(--color-dusty-pink)] transition-all font-body text-lg uppercase tracking-widest"
                    >
                        Unlock Love
                    </motion.button>
                </form>

                {error && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-red-400 mt-4 font-body"
                    >
                        Hint: It's what makes the world go round... (love)
                    </motion.p>
                )}
            </motion.div>
        </div>
    );
};

export default EntranceGate;
