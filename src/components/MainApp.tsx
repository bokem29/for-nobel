import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LilyBloom from './LilyBloom';
import InkFlow from './InkFlow';
import ScrapbookSection from './ScrapbookSection';
import FogReveal from './FogReveal';
import OurPlaylist from './OurPlaylist';
import MessageBottle from './MessageBottle';
import BirthdayCountdown from './BirthdayCountdown';
import ClosingSection from './ClosingSection';

const MainApp: React.FC = () => {
    const [lilyDone, setLilyDone] = useState(false);

    return (
        <div className="relative">
            <AnimatePresence mode="wait">
                {!lilyDone && (
                    <LilyBloom key="lily" onComplete={() => setLilyDone(true)} />
                )}
            </AnimatePresence>

            {lilyDone && (
                <>
                    {/* Opening text */}
                    <InkFlow onComplete={() => { }} />

                    {/* Divider */}
                    <div className="flex justify-center py-4">
                        <div className="w-[1px] h-16 bg-[var(--color-sage)] opacity-30" />
                    </div>

                    {/* Scrapbook photos & sticky notes */}
                    <ScrapbookSection />


                    {/* Fog wipe reveal */}
                    <FogReveal />

                    {/* Our playlist */}
                    <OurPlaylist />

                    {/* Divider */}
                    <div className="flex justify-center py-4">
                        <div className="w-[1px] h-16 bg-[var(--color-sage)] opacity-20" />
                    </div>

                    {/* Message in a bottle */}
                    <MessageBottle />

                    {/* Birthday countdown */}
                    <BirthdayCountdown />

                    {/* Closing - days counter */}
                    <ClosingSection />
                </>
            )}
        </div>
    );
};

export default MainApp;
