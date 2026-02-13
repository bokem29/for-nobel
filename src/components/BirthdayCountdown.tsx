import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HeartDoodle, StarDoodle, WavyUnderline } from './Doodles';

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

const BirthdayCountdown: React.FC = () => {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [isBirthday, setIsBirthday] = useState(false);

    useEffect(() => {
        const calcTimeLeft = () => {
            const now = new Date();
            let targetYear = now.getFullYear();
            let birthday = new Date(targetYear, 2, 3); // March 3 (month is 0-indexed)

            // If birthday already passed this year, target next year
            if (now > birthday) {
                birthday = new Date(targetYear + 1, 2, 3);
            }

            const diff = birthday.getTime() - now.getTime();

            if (diff <= 0) {
                setIsBirthday(true);
                return;
            }

            setTimeLeft({
                days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((diff % (1000 * 60)) / 1000),
            });
        };

        calcTimeLeft();
        const timer = setInterval(calcTimeLeft, 1000);
        return () => clearInterval(timer);
    }, []);

    const timeUnits = [
        { value: timeLeft.days, label: 'hari' },
        { value: timeLeft.hours, label: 'jam' },
        { value: timeLeft.minutes, label: 'menit' },
        { value: timeLeft.seconds, label: 'detik' },
    ];

    return (
        <motion.section
            className="py-24 px-6 relative overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Soft gradient bg */}
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-paper)] via-[var(--color-pink-light)]/30 to-[var(--color-paper)]" />

            {/* Floating particles */}
            {[...Array(12)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full"
                    style={{
                        left: `${8 + Math.random() * 84}%`,
                        top: `${10 + Math.random() * 80}%`,
                        background: i % 2 === 0 ? 'var(--color-pink)' : 'var(--color-sage)',
                        opacity: 0.15,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.1, 0.25, 0.1],
                    }}
                    transition={{
                        duration: 4 + Math.random() * 3,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                    }}
                />
            ))}

            <div className="relative z-10 max-w-3xl mx-auto text-center">
                {/* Stars deco */}
                <motion.div
                    className="flex justify-center gap-3 mb-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <StarDoodle className="text-[var(--color-sage)] w-4 h-4" delay={0.2} />
                    <StarDoodle className="text-[var(--color-pink)] w-5 h-5" delay={0.4} />
                    <StarDoodle className="text-[var(--color-sage)] w-4 h-4" delay={0.6} />
                </motion.div>

                {isBirthday ? (
                    /* Birthday message */
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <h2
                            className="text-5xl md:text-7xl text-[var(--color-ink)] mb-6"
                            style={{ fontFamily: 'Playfair Display, serif' }}
                        >
                            selamat ulang tahun!
                        </h2>
                        <p
                            className="text-2xl md:text-3xl text-[var(--color-ink-light)] leading-relaxed"
                            style={{ fontFamily: 'Playfair Display, serif' }}
                        >
                            semoga hari ini seindah senyum kamu.
                        </p>
                        <motion.div className="mt-8">
                            <HeartDoodle className="w-12 h-12 text-[var(--color-pink)] mx-auto" delay={0.5} />
                        </motion.div>
                    </motion.div>
                ) : (
                    <>
                        {/* Title */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <p className="text-sm text-[var(--color-ink-faint)] tracking-[0.3em] uppercase mb-4">
                                menghitung mundur menuju
                            </p>
                            <h2
                                className="text-4xl md:text-6xl text-[var(--color-ink)] mb-2"
                                style={{ fontFamily: 'Playfair Display, serif' }}
                            >
                                ur birthday
                            </h2>
                            <WavyUnderline className="text-[var(--color-pink)] mx-auto" width={140} />
                            <p
                                className="text-lg text-[var(--color-ink-light)] mt-4"
                                style={{ fontFamily: 'Playfair Display, serif' }}
                            >
                                3 Maret
                            </p>
                        </motion.div>

                        {/* Countdown boxes */}
                        <motion.div
                            className="flex justify-center gap-4 md:gap-6 mt-14"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            {timeUnits.map((unit, i) => (
                                <motion.div
                                    key={unit.label}
                                    className="flex flex-col items-center"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + i * 0.1 }}
                                >
                                    <div className="w-16 h-20 md:w-22 md:h-28 bg-[var(--color-paper)] rounded-xl shadow-md border border-[var(--color-sage-light)]/30 flex items-center justify-center relative overflow-hidden">
                                        {/* Subtle gradient overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent" />

                                        <motion.span
                                            key={unit.value}
                                            className="text-3xl md:text-5xl text-[var(--color-ink)] font-light relative z-10"
                                            style={{ fontFamily: 'Quicksand, sans-serif' }}
                                            initial={{ y: -10, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {String(unit.value).padStart(2, '0')}
                                        </motion.span>
                                    </div>
                                    <span className="text-xs md:text-sm text-[var(--color-ink-faint)] mt-2 tracking-wider">
                                        {unit.label}
                                    </span>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Sweet message */}
                        <motion.p
                            className="text-xl md:text-2xl text-[var(--color-ink)] mt-14 leading-relaxed"
                            style={{ fontFamily: 'Playfair Display, serif' }}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 }}
                        >
                            waktu ultah web nya dibuka yaw ♡
                        </motion.p>
                    </>
                )}
            </div>
        </motion.section>
    );
};

export default BirthdayCountdown;
