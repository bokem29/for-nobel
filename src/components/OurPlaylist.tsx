import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WavyUnderline, HeartDoodle } from './Doodles';

import cryAudio from '../assets/music/Cry.mp3';
import homesickAudio from '../assets/music/homesick.mp3';
import dontTalkAudio from '../assets/music/We Don\'t Talk Anymore (feat. Selena Gomez).mp3';
import laufeyAudio from '../assets/music/Let You Break My Heart Again.mp3';
import multoAudio from '../assets/music/Multo.mp3';

interface Song {
    title: string;
    artist: string;
    label: string;
    gradient: string;
    vinylColor: string;
    audio: string;
}

const songs: Song[] = [
    // GANTI DENGAN LAGU KALIAN
    { title: "Cry", artist: "Cigarettes After Sex", label: "lagu kamu", gradient: "from-rose-300 to-pink-400", vinylColor: "#E8A0B4", audio: cryAudio },
    { title: "homesick", artist: "Wave to Earth", label: "lagu aku", gradient: "from-emerald-300 to-teal-400", vinylColor: "#A0C8B8", audio: homesickAudio },
    { title: "We Don't Talk Anymore", artist: "Charlie Puth", label: "lagu kita", gradient: "from-amber-200 to-orange-300", vinylColor: "#D8C8A0", audio: dontTalkAudio },
    { title: "Let You Break My Heart Again", artist: "Laufey", label: "lagu kamu", gradient: "from-violet-300 to-purple-400", vinylColor: "#C0A8D8", audio: laufeyAudio },
    { title: "Multo", artist: "Cup of Joe", label: "lagu aku", gradient: "from-sky-300 to-blue-400", vinylColor: "#A0C0D8", audio: multoAudio },
];

// Equalizer bars component
const Equalizer: React.FC<{ isPlaying: boolean }> = ({ isPlaying }) => (
    <div className="flex items-end gap-[3px] h-5">
        {[0, 1, 2, 3, 4].map(i => (
            <motion.div
                key={i}
                className="w-[3px] rounded-full bg-pink"
                animate={isPlaying ? {
                    height: [4, 12 + Math.random() * 8, 6, 16 + Math.random() * 4, 4],
                } : { height: 4 }}
                transition={isPlaying ? {
                    duration: 0.8 + Math.random() * 0.4,
                    repeat: Infinity,
                    repeatType: "mirror",
                    delay: i * 0.1,
                } : { duration: 0.3 }}
            />
        ))}
    </div>
);

const OurPlaylist: React.FC = () => {
    const [activeSong, setActiveSong] = useState<number | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        if (activeSong !== null) {
            if (audioRef.current) {
                audioRef.current.pause();
            }
            audioRef.current = new Audio(songs[activeSong].audio);
            audioRef.current.loop = true;
            audioRef.current.play().catch(err => console.log("Audio play failed:", err));
        } else {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        }

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, [activeSong]);

    return (
        <motion.section
            className="py-24 px-6 relative overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Dark ambient background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1E1E1E] via-[#252220] to-[#1E1E1E]" />

            {/* Subtle grain texture */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
                }}
            />

            <div className="relative z-10 max-w-5xl mx-auto">
                {/* Title */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2
                        className="text-5xl md:text-7xl text-cream mb-3"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                        fav song
                    </h2>
                    <WavyUnderline className="text-sage mx-auto" width={160} />
                    <p className="text-sm text-[var(--color-cream)]/40 mt-4 tracking-widest uppercase">
                        lagu-lagu kesukaanmu maybe
                    </p>
                </motion.div>

                {/* Main content: Vinyl + Playlist */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

                    {/* Vinyl player side */}
                    <motion.div
                        className="flex-shrink-0 relative"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Turntable base */}
                        <div className="w-72 h-72 md:w-80 md:h-80 rounded-2xl bg-gradient-to-br from-[#2A2826] to-[#1A1816] shadow-2xl flex items-center justify-center relative border border-white/5">

                            {/* Vinyl record */}
                            <motion.div
                                className="w-56 h-56 md:w-64 md:h-64 rounded-full relative"
                                animate={activeSong !== null ? { rotate: 360 } : { rotate: 0 }}
                                transition={activeSong !== null ? {
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "linear",
                                } : { duration: 0.5 }}
                            >
                                {/* Vinyl grooves */}
                                <div className="absolute inset-0 rounded-full bg-[#111] shadow-inner">
                                    {[...Array(8)].map((_, i) => (
                                        <div
                                            key={i}
                                            className="absolute rounded-full border border-white/[0.04]"
                                            style={{
                                                inset: `${12 + i * 8}px`,
                                            }}
                                        />
                                    ))}
                                </div>

                                {/* Album art center */}
                                <div className="absolute inset-[25%] rounded-full overflow-hidden shadow-lg">
                                    <AnimatePresence mode="wait">
                                        {activeSong !== null ? (
                                            <motion.div
                                                key={activeSong}
                                                className={`w-full h-full bg-gradient-to-br ${songs[activeSong].gradient}`}
                                                initial={{ scale: 0.5, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0.5, opacity: 0 }}
                                                transition={{ duration: 0.4 }}
                                            />
                                        ) : (
                                            <motion.div
                                                className="w-full h-full bg-gradient-to-br from-[#333] to-[#222] flex items-center justify-center"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                            >
                                                <HeartDoodle className="w-6 h-6 text-cream/20" delay={0} />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Spindle hole */}
                                <div className="absolute inset-[47%] rounded-full bg-[#1A1816] z-10 shadow-inner" />
                            </motion.div>

                            {/* Tonearm */}
                            <motion.div
                                className="absolute top-4 right-6 origin-top-right"
                                animate={activeSong !== null ? { rotate: 22 } : { rotate: 0 }}
                                transition={{ duration: 0.8, type: "spring" }}
                            >
                                {/* Arm pivot */}
                                <div className="w-4 h-4 rounded-full bg-[#444] border border-white/10 shadow-md" />
                                {/* Arm */}
                                <div className="w-[3px] h-28 bg-gradient-to-b from-[#555] to-[#333] ml-[6px] -mt-1 rounded-b-full origin-top">
                                    {/* Cartridge */}
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-5 bg-[#444] rounded-sm" />
                                </div>
                            </motion.div>

                            {/* Speed label */}
                            <div className="absolute bottom-3 right-4 text-[10px] text-white/15 tracking-widest font-mono">
                                33 RPM
                            </div>
                        </div>

                        {/* Now playing info */}
                        <AnimatePresence>
                            {activeSong !== null && (
                                <motion.div
                                    className="text-center mt-6"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <div className="flex items-center justify-center gap-3 mb-2">
                                        <Equalizer isPlaying={true} />
                                        <span className="text-xs text-cream/40 tracking-widest uppercase">sedang diputar</span>
                                        <Equalizer isPlaying={true} />
                                    </div>
                                    <p
                                        className="text-xl text-cream font-medium"
                                        style={{ fontFamily: 'Playfair Display, serif' }}
                                    >
                                        {songs[activeSong].title}
                                    </p>
                                    <p className="text-sm text-cream/50 mt-1">
                                        {songs[activeSong].artist}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Playlist side */}
                    <motion.div
                        className="flex-1 w-full max-w-md"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="space-y-3">
                            {songs.map((song, i) => {
                                const isActive = activeSong === i;
                                return (
                                    <motion.button
                                        key={i}
                                        className={`w-full flex items-center gap-4 p-3 rounded-xl transition-colors duration-300 text-left group ${isActive
                                            ? 'bg-white/10'
                                            : 'bg-white/[0.03] hover:bg-white/[0.07]'
                                            }`}
                                        onClick={() => setActiveSong(isActive ? null : i)}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + i * 0.08 }}
                                        whileHover={{ x: 4 }}
                                    >
                                        {/* Album cover thumbnail */}
                                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${song.gradient} flex-shrink-0 shadow-md relative overflow-hidden`}>
                                            {isActive && (
                                                <motion.div
                                                    className="absolute inset-0 bg-black/30 flex items-center justify-center"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                >
                                                    <Equalizer isPlaying={true} />
                                                </motion.div>
                                            )}
                                        </div>

                                        {/* Song info */}
                                        <div className="flex-1 min-w-0">
                                            <p className={`text-base font-medium truncate ${isActive ? 'text-cream' : 'text-cream/70'
                                                }`}
                                                style={{ fontFamily: 'Playfair Display, serif' }}
                                            >
                                                {song.title}
                                            </p>
                                            <p className="text-xs text-cream/35 mt-0.5 truncate">
                                                {song.artist}
                                            </p>
                                        </div>

                                        {/* Label tag */}
                                        <span className={`text-[10px] tracking-wider uppercase px-2 py-1 rounded-full flex-shrink-0 ${song.label === 'lagu kamu'
                                            ? 'bg-pink/20 text-pink'
                                            : song.label === 'lagu aku'
                                                ? 'bg-sage/20 text-sage'
                                                : 'bg-white/10 text-cream/50'
                                            }`}>
                                            {song.label}
                                        </span>
                                    </motion.button>
                                );
                            })}
                        </div>

                        {/* Footer hint */}
                        <motion.p
                            className="text-center text-xs text-cream/20 mt-8 tracking-wider"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 1 }}
                        >
                            ketuk lagu untuk "memutar"
                        </motion.p>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
};

export default OurPlaylist;
