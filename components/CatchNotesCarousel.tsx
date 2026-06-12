import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '@iconify/react';

const IMAGES = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDJBN9smdg6Ec4gKDnerWopPEN-n9K6vuuqoe1xVbIBdnPC0yZOLDLQKW6Rj_oQb_Tbg8HBCbGxWOi9qM5WAQpBip-w1MQTuGYvTS2XV920qOASgqjSPACkhtbW9aQescwgfkC6WQdzPaBehc2VwKv0K_LoO34RVznLZ-HhTVpvZFgiRzWq3MnsT8S8SjrSEv_FxjCuW5IOrtMf1Yms1sLZAfsspyxSMKLoCuskOg_ewR89D5h8Yemoyha9M6Mbv_ZxwUH1xzr_26fR",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDEfd8B-8cWD_peJd3vpbFvcGbgqKCDKJKdWV-8lvb0qD2prDOO05JtjP83tjW4zZ59WYBoEzMZ3E2CdoK8nJtF7cjdBZwVIeI75SqKO7tj-IEEwFT8GuxzKDxitjzTg0xz8CSBiBGFco3yBbJzUz_KpiXDTq28sziwqo1d0mK3aIxGf8GoUDvl2aLpKDrzvfGsLPUYO8DSnhhV1tmLDGh3r7FbWf6TcE6O7ngS3K9RlmCFy-S6U05naQzUoyWfbuSS-nuRUs3ajlZy",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBqI3Hxqdp6bubIoXjztYYVv6aK786S4eBJ3qlraHHcA0r06izne-raZbgC1vpXifBR0Nnqi7KxrrkJrLhbiuYtOqPvHzkpDF95Y2t_WBYAs9qkYchGM4ss8-Wqoxk9G1YKel9DDeS3R3bjh76wZFROHYKCy01gB0m1RjIRT-VIyCI1Rvk8x--WSu6VmJCfPGHUhPZ8fc_Un1Kw_1sIbpi-AC1JHjHSSTYp4uQ6D8Wd2QK8osXbBgsn04EwaA-Mn_Tv41-jP68NWtGR",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDJBN9smdg6Ec4gKDnerWopPEN-n9K6vuuqoe1xVbIBdnPC0yZOLDLQKW6Rj_oQb_Tbg8HBCbGxWOi9qM5WAQpBip-w1MQTuGYvTS2XV920qOASgqjSPACkhtbW9aQescwgfkC6WQdzPaBehc2VwKv0K_LoO34RVznLZ-HhTVpvZFgiRzWq3MnsT8S8SjrSEv_FxjCuW5IOrtMf1Yms1sLZAfsspyxSMKLoCuskOg_ewR89D5h8Yemoyha9M6Mbv_ZxwUH1xzr_26fR",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDEfd8B-8cWD_peJd3vpbFvcGbgqKCDKJKdWV-8lvb0qD2prDOO05JtjP83tjW4zZ59WYBoEzMZ3E2CdoK8nJtF7cjdBZwVIeI75SqKO7tj-IEEwFT8GuxzKDxitjzTg0xz8CSBiBGFco3yBbJzUz_KpiXDTq28sziwqo1d0mK3aIxGf8GoUDvl2aLpKDrzvfGsLPUYO8DSnhhV1tmLDGh3r7FbWf6TcE6O7ngS3K9RlmCFy-S6U05naQzUoyWfbuSS-nuRUs3ajlZy"
];

const TOTAL = IMAGES.length;

function getCardStyle(offset: number) {
    const abs = Math.abs(offset);

    // Limit visible range
    if (abs > 2) {
        return {
            opacity: 0,
            x: offset > 0 ? 600 : -600,
            rotateY: offset > 0 ? -60 : 60,
            z: -300,
            scale: 0.6,
            zIndex: 0,
            pointerEvents: 'none' as const,
        };
    }

    // Phone-optimized style calculation
    const rotateY = offset === 0 ? 0 : offset > 0 ? -45 : 45;
    const x = offset === 0 ? 0 : offset > 0 ? (abs * 140 + 60) : -(abs * 140 + 60);
    const z = offset === 0 ? 100 : -abs * 100;
    const scale = offset === 0 ? 1 : 0.85;
    const zIndex = 50 - abs * 10;
    const opacity = 1 - abs * 0.2;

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
        <div className="relative w-full h-[550px] md:h-[650px] flex items-center justify-center select-none overflow-visible">
            {/* Stage with perspective */}
            <div 
                className="relative w-full h-full flex items-center justify-center"
                style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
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
                                duration: 0.8,
                                ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={(_, info) => {
                                if (info.offset.x > 50) handlePrev();
                                else if (info.offset.x < -50) handleNext();
                            }}
                            className="absolute w-[240px] md:w-[280px] aspect-[9/19.5] cursor-grab active:cursor-grabbing"
                            style={{
                                transformStyle: 'preserve-3d',
                                backfaceVisibility: 'hidden',
                                pointerEvents: style.pointerEvents,
                            }}
                        >
                            {/* Phone Frame */}
                            <div className="w-full h-full bg-white rounded-[2.5rem] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.25)] overflow-hidden border border-slate-100 flex flex-col relative">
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

            {/* Navigation Arrows (Optional, shown on hover/large screens) */}
            <button 
                onClick={handlePrev}
                className="absolute left-[-20px] md:left-2 top-1/2 -translate-y-1/2 z-[100] w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-slate-100 flex items-center justify-center shadow-lg text-slate-400 hover:text-[#6B99FE] transition-all active:scale-95"
            >
                <Icon icon="solar:alt-arrow-left-linear" width="24" />
            </button>
            <button 
                onClick={handleNext}
                className="absolute right-[-20px] md:right-2 top-1/2 -translate-y-1/2 z-[100] w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-slate-100 flex items-center justify-center shadow-lg text-slate-400 hover:text-[#6B99FE] transition-all active:scale-95"
            >
                <Icon icon="solar:alt-arrow-right-linear" width="24" />
            </button>
        </div>
    );
};
