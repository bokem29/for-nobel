import React from 'react';
import { motion } from 'framer-motion';
import { HeartDoodle, StarDoodle, FlowerDoodle, WavyUnderline } from './Doodles';
import TypewriterText from './TypewriterText';
import cameraImg from '../assets/images/camera.png';
import foto1 from '../assets/images/foto1.jpeg';
import foto2 from '../assets/images/foto2.jpeg';
import foto3 from '../assets/images/foto3.jpeg';
import foto4 from '../assets/images/foto4.jpeg';
import foto5 from '../assets/images/foto5.jpeg';
import foto6 from '../assets/images/foto6.jpeg';
import foto7 from '../assets/images/foto7.jpeg';
import foto8 from '../assets/images/foto8.jpeg';
import foto9 from '../assets/images/foto9.jpeg';
import foto10 from '../assets/images/foto10.jpeg';
import foto11 from '../assets/images/foto11.jpeg';



const photos = [
    { id: 1, src: foto1, caption: "fotbar terbaru kita", rotate: -2.5, position: 'left' as const },
    { id: 2, src: foto2, caption: "cakeppnya waktu itu", rotate: 1.8, position: 'right' as const },
    { id: 3, src: foto3, caption: "first pap nih keknya", rotate: -1.2, position: 'left' as const },
    { id: 4, src: foto4, caption: "kesannya charming, imut", rotate: 2.5, position: 'right' as const },
    { id: 5, src: foto5, caption: "first date", rotate: -2, position: 'left' as const },
    { id: 6, src: foto6, caption: "bouquet pertama", rotate: 1.5, position: 'right' as const },
    { id: 7, src: foto7, caption: "photobooth", rotate: -2, position: 'left' as const },
    { id: 8, src: foto8, caption: "manisssnyaa", rotate: 2, position: 'right' as const },
    { id: 9, src: foto9, caption: "siap bu polwan", rotate: -2, position: 'left' as const },
    { id: 10, src: foto10, caption: "manyunn uy", rotate: 2, position: 'right' as const },
    { id: 11, src: foto11, caption: "dp mall", rotate: -2, position: 'left' as const },
];

const stickyNotes = [
    {
        text: "sorry belum kasi feedback banyak",
        color: "bg-[var(--color-pink-light)]",
        rotate: 2
    },
    {
        text: "semoga wishlistmu cepet kesampaian",
        color: "bg-[var(--color-sage-light)]",
        rotate: -2.5
    },
    {
        text: "kuliah yang rajin dan di jaga ipk nya",
        color: "bg-[var(--color-pink-light)]",
        rotate: 1.5
    },
];

const ScrapbookSection: React.FC = () => {
    return (
        <section className="py-20 px-6 md:px-12 max-w-5xl mx-auto relative">
            {/* Section heading - handwritten */}
            <motion.div
                className="mb-16 ml-2 md:ml-8"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <div className="flex items-center gap-4">
                    <h2
                        className="text-5xl md:text-7xl text-[var(--color-ink)] mb-3"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                        halaman kita
                    </h2>
                    <motion.img
                        src={cameraImg.src}
                        alt="camera"
                        className="w-12 h-12 md:w-30 md:h-30 object-contain"
                        style={{ transform: 'rotate(8deg)' }}
                        initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                        whileInView={{ opacity: 0.6, scale: 1, rotate: 8 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    />
                </div>
                <WavyUnderline className="text-[var(--color-sage)]" width={200} />
                <p className="text-lg md:text-xl text-[var(--color-ink-light)] mt-4 max-w-md"
                    style={{ fontFamily: 'Playfair Display, serif' }}>
                    kumpulan momen
                </p>
            </motion.div>

            {/* Photos - asymmetric */}
            <div className="space-y-8 md:space-y-12">
                {photos.map((photo, index) => (
                    <motion.div
                        key={photo.id}
                        className={`flex ${photo.position === 'right' ? 'justify-end md:mr-8' : 'justify-start md:ml-8'}`}
                        initial={{ opacity: 0, y: 50, rotate: photo.rotate * 1.5 }}
                        whileInView={{ opacity: 1, y: 0, rotate: photo.rotate }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                    >
                        <div className="relative group max-w-sm">
                            {/* Washi tape */}
                            <div
                                className="absolute -top-3 z-10"
                                style={{
                                    left: `${30 + Math.random() * 30}%`,
                                    width: `${55 + Math.random() * 20}px`,
                                    height: '20px',
                                    background: index % 2 === 0 ? 'var(--color-sage-light)' : 'var(--color-pink-light)',
                                    opacity: 0.65,
                                    transform: `rotate(${-3 + Math.random() * 6}deg)`,
                                }}
                            />

                            {/* Polaroid frame */}
                            <div
                                className="bg-[var(--color-paper)] shadow-md hover:shadow-lg transition-shadow duration-500 overflow-hidden"
                                style={{ padding: '14px 14px 50px 14px' }}
                            >
                                {/* Photo image */}
                                <div className="w-64 h-64 md:w-72 md:h-72 bg-gradient-to-br from-[var(--color-sage-light)]/60 to-[var(--color-pink-light)]/60 relative overflow-hidden flex items-center justify-center">
                                    {photo.src ? (
                                        <motion.img
                                            src={photo.src!.src}
                                            alt={photo.caption}
                                            className="w-full h-full object-cover"
                                            initial={{ scale: 1.2, opacity: 0 }}
                                            whileInView={{ scale: 1, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1.2, ease: "easeOut" }}
                                        />
                                    ) : (
                                        <div className="text-ink-faint text-xs tracking-widest uppercase opacity-40">
                                            coming soon
                                        </div>
                                    )}
                                    {/* Corner fold effect */}
                                    <div className="absolute bottom-0 right-0 w-8 h-8 bg-[var(--color-paper)]/80"
                                        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }} />
                                </div>

                                {/* Caption under photo - handwritten */}
                                <p
                                    className="mt-3 text-lg md:text-xl text-[var(--color-ink)] leading-relaxed"
                                    style={{ fontFamily: 'Playfair Display, serif' }}
                                >
                                    {photo.caption}
                                </p>
                            </div>

                            {/* Doodle near some photos */}
                            {index === 0 && (
                                <motion.div
                                    className="absolute -right-10 top-8 text-[var(--color-pink)] hidden md:block"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 0.4 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <HeartDoodle delay={0.5} className="w-10 h-10" />
                                </motion.div>
                            )}
                            {index === 2 && (
                                <motion.div
                                    className="absolute -left-12 bottom-12 text-[var(--color-sage)] hidden md:block"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 0.35 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 }}
                                >
                                    <FlowerDoodle delay={0.4} className="w-10 h-10" />
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Handwritten interlude text */}
            <motion.div
                className="my-20 md:my-28 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                <p className="text-3xl md:text-4xl text-[var(--color-ink)] leading-relaxed"
                    style={{ fontFamily: 'Playfair Display, serif' }}>
                    masih banyak sih sebenernya
                </p>
                <motion.div className="flex justify-center mt-4 gap-3">
                    <StarDoodle className="text-[var(--color-sage)] w-5 h-5" delay={0.3} />
                    <StarDoodle className="text-[var(--color-pink)] w-4 h-4" delay={0.5} />
                    <StarDoodle className="text-[var(--color-sage)] w-3 h-3" delay={0.7} />
                </motion.div>
            </motion.div>

            {/* Sticky notes */}
            <motion.div
                className="mb-8 ml-2 md:ml-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <h3 className="text-3xl md:text-4xl text-[var(--color-ink)] mb-8"
                    style={{ fontFamily: 'Playfair Display, serif' }}>
                    catatan kecil buat kamu
                </h3>
            </motion.div>

            <div className="flex flex-wrap gap-6 md:gap-10 justify-center mb-20">
                {stickyNotes.map((note, i) => (
                    <motion.div
                        key={i}
                        className={`${note.color} p-6 md:p-7 w-56 md:w-60 shadow-sm relative cursor-default`}
                        style={{ rotate: `${note.rotate}deg` }}
                        initial={{ opacity: 0, scale: 0.8, y: 40 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: i * 0.15 }}
                        whileHover={{ rotate: 0, scale: 1.06, y: -4, transition: { duration: 0.3 } }}
                    >
                        {/* Tape */}
                        <div className="absolute -top-2.5 left-5 w-12 h-4 bg-white/40"
                            style={{ transform: `rotate(${-2 + Math.random() * 4}deg)` }} />

                        <p
                            className="text-base md:text-lg text-[var(--color-ink)] leading-relaxed"
                            style={{ fontFamily: 'Playfair Display, serif' }}
                        >
                            {note.text}
                        </p>
                    </motion.div>
                ))}
            </div>




            {/* Scattered margin doodles */}
            <motion.div
                className="absolute top-[20%] -right-2 md:right-4 text-[var(--color-sage)] opacity-0"
                whileInView={{ opacity: 0.2 }}
                viewport={{ once: true }}
            >
                <StarDoodle delay={0.5} className="w-8 h-8" />
            </motion.div>
            <motion.div
                className="absolute top-[55%] -left-1 md:left-4 text-[var(--color-pink)] opacity-0"
                whileInView={{ opacity: 0.2 }}
                viewport={{ once: true }}
            >
                <FlowerDoodle delay={0.3} className="w-9 h-9" />
            </motion.div>
            <motion.div
                className="absolute bottom-[15%] -right-1 md:right-6 text-[var(--color-pink)] opacity-0"
                whileInView={{ opacity: 0.25 }}
                viewport={{ once: true }}
            >
                <HeartDoodle delay={0.4} className="w-8 h-8" />
            </motion.div>
        </section>
    );
};

export default ScrapbookSection;
