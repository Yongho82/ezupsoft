import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '@iconify/react';

const IMAGES = [
    "/img/diary_main.png",
    "/img/diary_note.png",
    "/img/catch_main.jpg",
    "/img/diary_memo.png",
    "/img/diary_scrap.png"
];

const TOTAL = IMAGES.length;

function getCardStyle(offset: number) {
    const abs = Math.abs(offset);

    // Limit visible range
    if (abs > 2) {
        return {
            opacity: 0,
            x: offset > 0 ? 700 : -700,
            rotateY: offset > 0 ? -60 : 60,
            z: -400,
            scale: 0.6,
            zIndex: 0,
            pointerEvents: 'none' as const,
        };
    }

    // Balanced spacing for full-width layout
    const rotateY = offset === 0 ? 0 : offset > 0 ? -45 : 45;
    const x = offset === 0 ? 0 : offset > 0 ? (abs * 190 + 80) : -(abs * 190 + 80);
    const z = offset === 0 ? 120 : -abs * 120;
    const scale = offset === 0 ? 1 : 0.85;
    const zIndex = 50 - abs * 10;
    const opacity = 1 - abs * 0.15;

    return {
        opacity,
        x,
        rotateY,
        z,
        scale,
        zIndex,
        pointerEvents: 'auto' as const,
    };
}

export const CatchNotesCarousel: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const startTimer = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % TOTAL);
        }, 4000);
    };

    useEffect(() => {
        startTimer();
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % TOTAL);
        startTimer();
    };

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + TOTAL) % TOTAL);
        startTimer();
    };

    return (
        <div className="relative w-full h-[650px] md:h-[800px] flex items-center justify-center select-none overflow-visible px-12 md:px-20">
            {/* Stage with perspective */}
            <div 
                className="relative w-full h-full flex items-center justify-center"
                style={{ perspective: '1500px', transformStyle: 'preserve-3d' }}
            >
                {IMAGES.map((src, idx) => {
                    let offset = idx - currentIndex;
                    if (offset > TOTAL / 2) offset -= TOTAL;
                    if (offset < -TOTAL / 2) offset += TOTAL;

                    const style = getCardStyle(offset);

                    return (
                        <motion.div
                            key={idx}
                            animate={{
                                x: style.x,
                                rotateY: style.rotateY,
                                z: style.z,
                                scale: style.scale,
                                opacity: style.opacity,
                                zIndex: style.zIndex,
                            }}
                            transition={{
                                duration: 0.85,
                                ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={(_, info) => {
                                if (info.offset.x > 50) handlePrev();
                                else if (info.offset.x < -50) handleNext();
                            }}
                            className="absolute w-[300px] md:w-[360px] aspect-[1/2] cursor-grab active:cursor-grabbing"
                            style={{
                                transformStyle: 'preserve-3d',
                                backfaceVisibility: 'hidden',
                                pointerEvents: style.pointerEvents,
                            }}
                        >
                            {/* Phone Frame - Reduced Rounding */}
                            <div className="w-full h-full bg-white rounded-[1.25rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.2)] overflow-hidden border border-slate-100 flex flex-col relative">
                                <img
                                    src={src}
                                    alt={`Preview ${idx}`}
                                    className="w-full h-full object-cover"
                                    draggable={false}
                                />
                                {/* Glass Reflection Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none" />
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Navigation Indicators */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
                {IMAGES.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => {
                            setCurrentIndex(i);
                            startTimer();
                        }}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                            currentIndex === i ? 'w-8 bg-[#6B99FE]' : 'w-2 bg-slate-200'
                        }`}
                    />
                ))}
            </div>

            {/* Navigation Arrows - Balanced Position */}
            <button 
                onClick={handlePrev}
                className="absolute left-[-20px] md:left-[-40px] lg:left-[-60px] top-1/2 -translate-y-1/2 z-[100] w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm border border-slate-100 flex items-center justify-center shadow-xl text-slate-400 hover:text-[#6B99FE] transition-all active:scale-95 group"
            >
                <Icon icon="solar:alt-arrow-left-linear" width="28" className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button 
                onClick={handleNext}
                className="absolute right-[-20px] md:right-[-40px] lg:right-[-60px] top-1/2 -translate-y-1/2 z-[100] w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm border border-slate-100 flex items-center justify-center shadow-xl text-slate-400 hover:text-[#6B99FE] transition-all active:scale-95 group"
            >
                <Icon icon="solar:alt-arrow-right-linear" width="28" className="group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
    );
};
