import React, { useEffect } from 'react';
import { Icon } from '@iconify/react';
import { useLanguage } from '../contexts/LanguageContext';
import { CatchNotesCarousel } from '../components/CatchNotesCarousel';

export const CatchNotesPage: React.FC = () => {
    const { t } = useLanguage();

    const handleMicrosoftClick = () => {
        alert(t('catch_notes.alert_ms'));
    };

    const handleAppleClick = () => {
        alert(t('catch_notes.alert_apple'));
    };

    // Scroll-reveal observer
    useEffect(() => {
        const els = document.querySelectorAll('[data-anim]');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="w-full bg-[#f8f9ff] text-[#0b1c30] selection:bg-[#004ac6]/20 overflow-x-hidden font-sans">
            
            {/* --- Hero Section --- */}
            <section className="relative min-h-[90vh] flex items-center bg-[#6B99FE] overflow-hidden px-8 py-20">
                {/* Background Large Arrow Pattern */}
                <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[70%] h-full opacity-20 pointer-events-none select-none">
                    <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
                        <path d="M0,45 L70,45 L70,25 L100,50 L70,75 L70,55 L0,55 Z" />
                    </svg>
                </div>

                <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                    {/* Left: Huge Text & Action Buttons */}
                    <div className="text-white space-y-8 animate-fade-in-up flex flex-col justify-center lg:max-w-[45%]">
                        <div className="space-y-1">
                            <h1 className="text-5xl md:text-6xl lg:text-[8.5rem] font-black leading-[0.9] tracking-tighter mix-blend-overlay">
                                {t('catch_notes.hero_text_1')}<br />
                                {t('catch_notes.hero_text_2')}<br />
                                {t('catch_notes.hero_text_3')}<br />
                            </h1>
                            <h2 
                                className="text-3xl md:text-4xl lg:text-[4.2rem] font-black tracking-tight pt-4"
                                style={{ lineHeight: '1.3' }}
                            >
                                {t('catch_notes.hero_text_4')}<br />
                                {t('catch_notes.hero_text_5')}
                            </h2>
                        </div>

                        {/* Store Download Badges */}
                        <div className="flex flex-wrap gap-4 pt-2">
                             {/* Google Play Store Badge */}
                             <a 
                                 href="https://play.google.com/store/apps/details?id=com.bksoft.catchnotes&hl=ko" 
                                 target="_blank" 
                                 rel="noopener noreferrer"
                                 className="bg-slate-900/40 backdrop-blur-xl border border-white/20 px-6 py-3 rounded-2xl flex items-center gap-3 cursor-pointer hover:bg-slate-900/60 transition-colors shadow-lg shrink-0"
                             >
                                 <Icon icon="simple-icons:googleplay" className="text-white text-2xl" />
                                 <div className="text-left">
                                     <p className="text-[8px] font-bold text-white/50 uppercase leading-none">Get it on</p>
                                     <p className="text-sm font-black text-white leading-tight">Google Play</p>
                                 </div>
                             </a>
                             
                             {/* Microsoft Store Badge */}
                             <div 
                                 onClick={handleMicrosoftClick}
                                 className="bg-slate-900/40 backdrop-blur-xl border border-white/20 px-6 py-3 rounded-2xl flex items-center gap-3 cursor-pointer hover:bg-slate-900/60 transition-colors shadow-lg shrink-0"
                             >
                                 <Icon icon="simple-icons:windows" className="text-white text-2xl" />
                                 <div className="text-left">
                                     <p className="text-[8px] font-bold text-white/50 uppercase leading-none">Get it from</p>
                                     <p className="text-sm font-black text-white leading-tight">Microsoft Store</p>
                                 </div>
                             </div>

                             {/* App Store Badge */}
                             <div 
                                 onClick={handleAppleClick}
                                 className="bg-slate-900/40 backdrop-blur-xl border border-white/20 px-6 py-3 rounded-2xl flex items-center gap-3 cursor-pointer hover:bg-slate-900/60 transition-colors shadow-lg shrink-0"
                             >
                                 <Icon icon="solar:apple-bold" className="text-white text-2xl" />
                                 <div className="text-left">
                                     <p className="text-[8px] font-bold text-white/50 uppercase leading-none">Download on the</p>
                                     <p className="text-sm font-black text-white leading-tight">App Store</p>
                                 </div>
                             </div>
                        </div>
                    </div>

                    {/* Center: Floating PC & Mobile Devices */}
                    <div className="relative flex items-center justify-center h-[500px] md:h-[700px] w-full max-w-2xl lg:max-w-[50%]">
                        {/* Rear PC Browser Mockup */}
                        <div className="absolute left-4 top-12 md:top-20 transform -rotate-2 animate-float" style={{ animationDelay: '0.5s' }}>
                            <div className="w-[340px] md:w-[480px] lg:w-[540px] aspect-[16/10] bg-slate-900 rounded-2xl p-[2px] border-[1.5px] border-slate-700 shadow-2xl flex flex-col overflow-hidden">
                                <div className="w-full h-full bg-[#1A1A1A] rounded-xl overflow-hidden relative">
                                    <img 
                                        src="/img/diary_pc_main.jpg" 
                                        alt="CatchNotes PC UI" 
                                        className="w-full h-full object-cover object-top"
                                        draggable={false}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Front Mobile Phone Mockup */}
                        <div className="absolute right-[-45px] md:right-[-75px] bottom-8 md:bottom-16 transform rotate-[10deg] animate-float-slow z-20">
                            <div className="w-[175px] md:w-[230px] lg:w-[250px] aspect-[9/19.5] bg-black rounded-[1.25rem] p-[2px] border-[1.5px] border-slate-800 shadow-2xl">
                                <div className="w-full h-full bg-[#F5F5F5] rounded-[0.9rem] overflow-hidden relative">
                                    <img 
                                        src="/img/diary_main.png" 
                                        alt="CatchNotes Mobile UI" 
                                        className="w-full h-full object-cover"
                                        draggable={false}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Transition Wave 1 */}
            <div className="relative h-24 w-full -mt-24 pointer-events-none">
                <svg className="absolute bottom-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 120" fill="white">
                    <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
                </svg>
            </div>

            {/* --- Section 1: All-in-one Diary (Overview Style) --- */}
            <section className="py-32 px-6 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col items-center">
                    {/* Top: Storytelling Text */}
                    <div className="text-center space-y-8 mb-8 max-w-4xl mx-auto">
                        <div className="space-y-4">
                            <span data-anim="fade-down" className="text-[#6B99FE] font-black text-xl uppercase tracking-widest block">Overview</span>
                            <h2 data-anim="fade-up" data-delay="100" className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
                                {t('catch_notes.feat_1_title')}
                            </h2>
                        </div>
                        <p data-anim="fade-up" data-delay="200" className="text-xl text-slate-600 leading-relaxed font-medium">
                            {t('catch_notes.feat_1_desc')}
                        </p>
                    </div>

                    {/* Bottom: Full Width 3D Carousel Area */}
                    <div className="relative w-full min-h-[620px] flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent rounded-[5rem]" />
                        <div className="absolute w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[120px] -z-10" />
                        
                        <div className="relative w-full z-10 px-4">
                            <CatchNotesCarousel />
                        </div>
                    </div>

                    {/* Feature Points below Carousel */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-20 w-full">
                        {[
                            {icon: "solar:magic-stick-3-bold-duotone", title: t('catch_notes.feat_1_item1_title'), desc: t('catch_notes.feat_1_item1_desc')},
                            {icon: "solar:calendar-minimalistic-bold-duotone", title: t('catch_notes.feat_1_item2_title'), desc: t('catch_notes.feat_1_item2_desc')},
                            {icon: "solar:graph-up-bold-duotone", title: t('catch_notes.feat_1_item3_title'), desc: t('catch_notes.feat_1_item3_desc')},
                            {icon: "solar:emoji-funny-circle-bold-duotone", title: t('catch_notes.feat_1_item4_title'), desc: t('catch_notes.feat_1_item4_desc')}
                        ].map((item, i) => (
                            <div key={i} data-anim="fade-up" data-delay={String((i + 1) * 100)} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all text-center space-y-4">
                                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-[#6B99FE] mx-auto">
                                    <Icon icon={item.icon} className="text-2xl" />
                                </div>
                                <h4 className="text-lg font-black text-slate-800">{item.title}</h4>
                                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Transition Wave 2 */}
            <div className="relative h-24 w-full -mt-24 pointer-events-none z-10">
                <svg className="absolute bottom-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 120" fill="#FEE500">
                    <path d="M0,32L60,42.7C120,53,240,75,360,74.7C480,75,600,53,720,48C840,43,960,53,1080,53.3C1200,53,1320,43,1380,37.3L1440,32L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z"></path>
                </svg>
            </div>

            {/* --- Section 2: Chat Notes --- */}
            <section className="py-40 px-6 bg-[#FEE500] relative overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        
                        {/* Left: Text Info */}
                        <div data-anim="fade-left" className="space-y-8">
                            <div className="space-y-4">
                                <div className="p-3 bg-white rounded-2xl w-fit shadow-sm">
                                    <Icon icon="solar:chat-line-bold-duotone" className="text-4xl text-[#3C1E1E]" />
                                </div>
                                <span className="text-[#3C1E1E]/50 font-black text-sm uppercase tracking-widest block">CHAT NOTES</span>
                                <h2 className="text-4xl lg:text-5xl font-black text-[#3C1E1E] leading-tight">
                                    {t('catch_notes.feat_2_title')}
                                </h2>
                            </div>
                            <p className="text-base text-[#3C1E1E]/70 leading-relaxed font-medium">
                                {t('catch_notes.chat_sub_desc')}
                            </p>
                            
                            <div className="grid grid-cols-1 gap-5 pt-2">
                                {[
                                    {
                                        icon: "solar:chat-round-like-bold-duotone",
                                        badge: "01",
                                        title: t('catch_notes.chat_item1_title'),
                                        sub: "Zero-Friction Chat UI",
                                        desc: t('catch_notes.chat_item1_desc')
                                    },
                                    {
                                        icon: "solar:timeline-bold-duotone",
                                        badge: "02",
                                        title: t('catch_notes.chat_item2_title'),
                                        sub: "Auto-Timestamp Timeline",
                                        desc: t('catch_notes.chat_item2_desc')
                                    },
                                    {
                                        icon: "solar:microphone-bold-duotone",
                                        badge: "03",
                                        title: t('catch_notes.chat_item3_title'),
                                        sub: "Instant Media & Audio Notes",
                                        desc: t('catch_notes.chat_item3_desc')
                                    }
                                
                                ].map((item, i) => (
                                    <div
                                        key={i}
                                        className="bg-white border border-[#3C1E1E]/5 p-6 rounded-[2rem] shadow-[0_15px_30px_rgba(60,30,30,0.06)] hover:shadow-[0_20px_40px_rgba(60,30,30,0.1)] hover:-translate-y-0.5 transition-all duration-300 flex gap-5 items-start"
                                    >
                                        <div className="flex-shrink-0 flex flex-col items-center gap-2">
                                            <div className="w-12 h-12 rounded-2xl bg-[#3C1E1E] shadow-sm flex items-center justify-center">
                                                <Icon icon={item.icon} className="text-[#FEE500] text-2xl" />
                                            </div>
                                            <span className="text-[9px] font-black text-[#3C1E1E]/30 tracking-widest">{item.badge}</span>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black text-[#3C1E1E]/40 tracking-widest uppercase">{item.sub}</p>
                                            <h4 className="text-base font-black text-[#3C1E1E] tracking-tight leading-snug">{item.title}</h4>
                                            <p className="text-[#3C1E1E]/65 text-sm leading-relaxed font-medium">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Unclipped Direct Showcase Image */}
                        <div data-anim="fade-right" data-delay="200" className="relative w-full max-w-xl mx-auto flex items-center justify-center">
                            <div className="relative z-20 transform -rotate-1 hover:rotate-0 hover:scale-102 transition-all duration-500 w-full max-w-[560px] mx-auto">
                                <img 
                                    src="/img/chat_note.png" 
                                    alt="CatchNotes Mobile UI" 
                                    className="w-full h-auto rounded-[2rem] shadow-[0_20px_50px_rgba(60,30,30,0.12)] border border-[#3C1E1E]/10"
                                    draggable={false}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Transition Wave 3 (Bottom) */}
                <div className="absolute bottom-0 left-0 w-full h-24 overflow-hidden leading-[0] pointer-events-none">
                    <svg className="relative block w-[calc(100%+1.3px)] h-full" preserveAspectRatio="none" viewBox="0 0 1440 120" fill="white">
                        <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
                    </svg>
                </div>
            </section>

            {/* --- Section 3: My Routine --- */}
            <section className="py-32 px-6 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        
                        {/* Left: Background Circle & Static Mockup */}
                        <div data-anim="fade-left" data-delay="200" className="relative flex items-center justify-center h-[500px] md:h-[650px] order-2 lg:order-1">
                            <div className="absolute left-[-100px] md:left-[-150px] w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-blue-50 rounded-full" />
                            
                            <div className="relative w-full max-w-[560px] mx-auto">
                                <img 
                                    src="/img/rt.png" 
                                    alt="Routine management" 
                                    className="w-full h-auto rounded-[2rem]" 
                                />
                                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-blue-50">
                                    <Icon icon="twemoji:check-mark-button" width="48" />
                                </div>
                            </div>
                        </div>

                        {/* Right: Storytelling Text */}
                        <div data-anim="fade-right" className="space-y-8 order-1 lg:order-2">
                            <div className="space-y-4">
                                <span className="text-[#004ac6] font-black text-xl uppercase tracking-widest block">ROUTINE</span>
                                <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                                    {t('catch_notes.feat_3_title')}
                                </h2>
                            </div>
                            <p className="text-xl text-slate-600 leading-relaxed max-w-xl font-medium">
                                {t('catch_notes.feat_3_desc')}
                            </p>
                            
                            <div className="space-y-8 pt-4">
                                {[
                                    {icon: "solar:calendar-date-bold-duotone", title: t('catch_notes.feat_3_item1_title'), desc: t('catch_notes.feat_3_item1_desc')},
                                    {icon: "solar:magic-stick-bold-duotone", title: t('catch_notes.feat_3_item2_title'), desc: t('catch_notes.feat_3_item2_desc')},
                                    {icon: "solar:graph-bold-duotone", title: t('catch_notes.feat_3_item3_title'), desc: t('catch_notes.feat_3_item3_desc')}
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-5">
                                        <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0 mt-1">
                                            <Icon icon={item.icon} className="text-[#004ac6] text-2xl" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-black text-slate-800 tracking-tight">{item.title}</h4>
                                            <p className="text-slate-600 leading-relaxed mt-2">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="mt-10 p-6 bg-slate-50 rounded-3xl border-l-8 border-[#004ac6]">
                                <p className="text-slate-700 font-bold leading-relaxed italic">
                                    " {t('catch_notes.feat_3_highlight')} "
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Transition Wave 4 (Top of Todo Board) */}
            <div className="relative h-24 w-full -mt-24 pointer-events-none z-10">
                <svg className="absolute bottom-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 120" fill="#FCE4EC">
                    <path d="M0,32L60,42.7C120,53,240,75,360,74.7C480,75,600,53,720,48C840,43,960,53,1080,53.3C1200,53,1320,43,1380,37.3L1440,32L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z"></path>
                </svg>
            </div>

            {/* --- Section 4: Todo Board --- */}
            <section className="py-40 px-6 bg-gradient-to-b from-[#FCE4EC] to-[#FFF1F3] relative overflow-hidden">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    
                    {/* Left: Text Content */}
                    <div data-anim="fade-left" className="space-y-10 order-1">
                        <div className="space-y-4">
                            <div className="p-3 bg-white/80 rounded-2xl w-fit shadow-sm">
                                <Icon icon="solar:clipboard-list-bold-duotone" className="text-4xl text-[#C2185B]" />
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
                                {t('catch_notes.feat_4_title')}
                            </h2>
                        </div>
                        <p className="text-xl text-slate-700 leading-relaxed max-w-xl font-bold">
                            {t('catch_notes.feat_4_desc')}
                        </p>
                        
                        <div className="space-y-8 pt-4">
                            {[
                                {icon: "solar:widget-bold-duotone", title: t('catch_notes.feat_4_item1_title'), desc: t('catch_notes.feat_4_item1_desc')},
                                {icon: "solar:magic-stick-3-bold-duotone", title: t('catch_notes.feat_4_item2_title'), desc: t('catch_notes.feat_4_item2_desc')},
                                {icon: "solar:alarm-bold-duotone", title: t('catch_notes.feat_4_item3_title'), desc: t('catch_notes.feat_4_item3_desc')}
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-5">
                                    <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center flex-shrink-0 mt-1">
                                        <Icon icon={item.icon} className="text-[#C2185B] text-2xl" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-black text-slate-800 tracking-tight">{item.title}</h4>
                                        <p className="text-slate-700 leading-relaxed mt-2 font-medium">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Scaled Mockup */}
                    <div data-anim="fade-right" data-delay="200" className="order-2 relative">
                        <div className="absolute -inset-10 bg-[#C2185B]/10 rounded-full blur-[100px] opacity-40"></div>
                        <div className="relative w-full max-w-[560px] mx-auto">
                            <img 
                                src="/img/todo.png" 
                                srcSet=""
                                alt="Task board" 
                                className="w-full h-auto rounded-3xl" 
                            />
                        </div>
                    </div>
                </div>

                {/* Transition Wave 5 (Bottom) */}
                <div className="absolute bottom-0 left-0 w-full h-24 overflow-hidden leading-[0] pointer-events-none">
                    <svg className="relative block w-[calc(100%+1.3px)] h-full" preserveAspectRatio="none" viewBox="0 0 1440 120" fill="white">
                        <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
                    </svg>
                </div>
            </section>

            {/* --- Section 5: Security & Privacy (White Beam Concept) --- */}
            <section className="py-32 px-6 bg-gradient-to-b from-[#f8f9ff] to-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto space-y-28 relative z-10">
                    {/* Header */}
                    <div data-anim="fade-up" className="max-w-3xl mx-auto text-center space-y-6">
                        <div className="w-20 h-20 bg-blue-500/10 border border-blue-500/20 rounded-3xl flex items-center justify-center mx-auto shadow-md shadow-slate-100">
                            <Icon icon="solar:shield-check-bold-duotone" className="text-[#004ac6] text-5xl" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight tracking-tight">
                            {t('catch_notes.sec_title')}
                        </h2>
                        <p className="text-lg text-slate-500 leading-relaxed font-medium">
                            {t('catch_notes.sec_desc')}
                        </p>
                    </div>

                    {/* UX Features - Card Layout (Picture 1 style) */}
                    <div className="space-y-10">
                        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                            <Icon icon="solar:user-speak-bold-duotone" className="text-[#004ac6] text-3xl" />
                            <h3 className="text-2xl font-black text-slate-800">{t('catch_notes.sec_ux_title')}</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                {
                                    icon: "solar:lock-password-bold-duotone",
                                    badgeBg: "bg-blue-600",
                                    title: t('catch_notes.sec_ux_1_title'),
                                    desc: t('catch_notes.sec_ux_1_desc')
                                },
                                {
                                    icon: "solar:hourglass-bold-duotone",
                                    badgeBg: "bg-emerald-500",
                                    title: t('catch_notes.sec_ux_2_title'),
                                    desc: t('catch_notes.sec_ux_2_desc')
                                },
                                {
                                    icon: "solar:lock-keyhole-bold",
                                    badgeBg: "bg-amber-500",
                                    title: t('catch_notes.sec_ux_3_title'),
                                    desc: t('catch_notes.sec_ux_3_desc')
                                },
                                {
                                    icon: "solar:gallery-bold-duotone",
                                    badgeBg: "bg-purple-600",
                                    title: t('catch_notes.sec_ux_4_title'),
                                    desc: t('catch_notes.sec_ux_4_desc')
                                }
                            ].map((item, i) => (
                                <div key={i} data-anim="fade-up" data-delay={String(i * 100)} className="bg-white border border-slate-100 rounded-[2rem] p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full group">
                                    <div>
                                        <div className={`w-12 h-12 rounded-2xl ${item.badgeBg} flex items-center justify-center shadow-md shadow-slate-100 group-hover:scale-110 transition-transform`}>
                                            <Icon icon={item.icon} width="24" className="text-white" />

                                        </div>
                                        <h4 className="text-xl font-extrabold text-slate-800 mt-6 tracking-tight">{item.title}</h4>
                                        <p className="text-slate-500 text-sm mt-3 leading-relaxed font-medium">{item.desc}</p>
                                    </div>
                                    <div className="mt-8 flex items-center justify-between border-t border-slate-50 pt-4 text-[10px] font-black text-slate-400 tracking-wider uppercase">
                                        <span>PRIVACY FEATURE</span>
                                        <Icon icon="solar:arrow-right-bold" className="text-slate-300 group-hover:text-slate-500 transition-colors" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tech Features - Circular Orbit Diagram (Picture 2 style) */}
                    <div className="space-y-12">
                        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                            <Icon icon="solar:cpu-bold-duotone" className="text-[#004ac6] text-3xl" />
                            <h3 className="text-2xl font-black text-slate-800">{t('catch_notes.sec_core_title')}</h3>
                        </div>

                        {/* Mobile view: Clean List/Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
                            {[
                                {
                                    title: t('catch_notes.sec_core_1_title'),
                                    desc: t('catch_notes.sec_core_1_desc')
                                },
                                {
                                    title: t('catch_notes.sec_core_2_title'),
                                    desc: t('catch_notes.sec_core_2_desc')
                                },
                                {
                                    title: t('catch_notes.sec_core_3_title'),
                                    desc: t('catch_notes.sec_core_3_desc')
                                },
                                {
                                    title: t('catch_notes.sec_core_4_title'),
                                    desc: t('catch_notes.sec_core_4_desc')
                                },
                                {
                                    title: t('catch_notes.sec_core_5_title'),
                                    desc: t('catch_notes.sec_core_5_desc')
                                }
                            ].map((item, i) => (
                                <div key={i} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                                    <h4 className="text-lg font-black text-slate-800">{item.title}</h4>
                                    <p className="text-slate-500 text-sm leading-relaxed mt-2 font-medium">{item.desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Desktop view: Circular Orbit Diagram */}
                        <div className="hidden lg:flex relative w-full h-[650px] items-center justify-center overflow-hidden">
                            
                            {/* Outer Glowing Light Ray Orbit Circle */}
                            <svg className="absolute w-[450px] h-[450px] animate-[spin_40s_linear_infinite] z-0" viewBox="0 0 100 100">
                                <defs>
                                    <linearGradient id="beam-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#004ac6" />
                                        <stop offset="35%" stopColor="#7a00ff" />
                                        <stop offset="70%" stopColor="#00cda6" />
                                        <stop offset="100%" stopColor="#004ac6" />
                                    </linearGradient>
                                    <filter id="glow-light" x="-20%" y="-20%" width="140%" height="140%">
                                        <feGaussianBlur stdDeviation="0.8" result="blur" />
                                        <feMerge>
                                            <feMergeNode in="blur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>
                                <circle cx="50" cy="50" r="46" stroke="url(#beam-grad)" strokeWidth="0.45" fill="none" filter="url(#glow-light)" className="opacity-90" />
                            </svg>

                            {/* Inner Spinning Faint Solid Circle (Opposite spin) */}
                            <svg className="absolute w-[360px] h-[360px] animate-[spin_25s_linear_infinite] z-0" style={{ animationDirection: 'reverse' }} viewBox="0 0 100 100">
                                <defs>
                                    <linearGradient id="beam-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="#7a00ff" stopOpacity="0.4" />
                                        <stop offset="100%" stopColor="#00cda6" stopOpacity="0.4" />
                                    </linearGradient>
                                </defs>
                                <circle cx="50" cy="50" r="46" stroke="url(#beam-grad-2)" strokeWidth="0.3" fill="none" filter="url(#glow-light)" className="opacity-60" />
                            </svg>

                            {/* Spinning Colored Nodes Layer (Aligned with Outer Glowing Light Ray) */}
                            <div className="absolute w-[450px] h-[450px] rounded-full flex items-center justify-center animate-[spin_40s_linear_infinite] z-20 pointer-events-none">
                                {/* Orbit Node 1: Local Storage (Top Left - 135deg) */}
                                <div className="absolute w-5 h-5 bg-blue-600 rounded-full border-2 border-white shadow-[0_0_15px_rgba(59,130,246,0.8)]" style={{ transform: 'rotate(135deg) translate(207px)' }}>
                                    <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75" />
                                </div>
                                {/* Orbit Node 2: Google Drive Backup (Bottom Left - 225deg) */}
                                <div className="absolute w-5 h-5 bg-emerald-500 rounded-full border-2 border-white shadow-[0_0_15px_rgba(16,185,129,0.8)]" style={{ transform: 'rotate(225deg) translate(207px)' }}>
                                    <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-75" />
                                </div>
                                {/* Orbit Node 3: Hardware Encrypted (Top Right - 45deg) */}
                                <div className="absolute w-5 h-5 bg-purple-600 rounded-full border-2 border-white shadow-[0_0_15px_rgba(168,85,247,0.8)]" style={{ transform: 'rotate(45deg) translate(207px)' }}>
                                    <div className="absolute inset-0 bg-purple-400 rounded-full animate-ping opacity-75" />
                                </div>
                                {/* Orbit Node 4: Health Connect (Right Middle - 0deg) */}
                                <div className="absolute w-5 h-5 bg-indigo-500 rounded-full border-2 border-white shadow-[0_0_15px_rgba(99,102,241,0.8)]" style={{ transform: 'rotate(0deg) translate(207px)' }}>
                                    <div className="absolute inset-0 bg-indigo-400 rounded-full animate-ping opacity-75" />
                                </div>
                                {/* Orbit Node 5: Firebase rules (Bottom Right - 315deg) */}
                                <div className="absolute w-5 h-5 bg-amber-500 rounded-full border-2 border-white shadow-[0_0_15px_rgba(245,158,11,0.8)]" style={{ transform: 'rotate(315deg) translate(207px)' }}>
                                    <div className="absolute inset-0 bg-amber-400 rounded-full animate-ping opacity-75" />
                                </div>
                            </div>

                            {/* Center Glowing Sphere with Rotating Gradient Border */}
                            <div data-anim="zoom-in" className="relative w-48 h-48 flex items-center justify-center z-10">
                                {/* Rotating Outer Gradient Ring */}
                                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#004ac6] via-[#7a00ff] to-[#00cda6] animate-[spin_6s_linear_infinite] shadow-[0_15px_45px_rgba(122,0,255,0.25)]" />
                                {/* Inner Static Sphere */}
                                <div className="absolute inset-[3px] bg-[#004ac6] rounded-full flex flex-col items-center justify-center text-white overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-[#004ac6] to-[#7a00ff] opacity-95" />
                                    <div className="absolute inset-0 bg-white/10 rounded-full filter blur-md animate-pulse" />
                                    <span className="relative z-10 text-[10px] font-black tracking-widest text-white/70 uppercase">BKSOFT</span>
                                    <span className="relative z-10 text-2xl font-black mt-1">SECURITY</span>
                                </div>
                            </div>

                            {/* Left Text Block 1 (Local Storage) - Blue accent line */}
                            <div data-anim="fade-left" data-delay="100" className="absolute left-[5%] top-[15%] w-[290px] text-right space-y-2">
                                <div className="flex items-center justify-end gap-2 mb-1">
                                    <h4 className="text-[15px] font-black text-slate-800">{t('catch_notes.sec_core_1_title')}</h4>
                                    <span className="inline-block w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
                                </div>
                                <div className="border-t border-blue-400/40 pt-2">
                                    <p className="text-slate-500 text-xs leading-relaxed font-medium">
                                        {t('catch_notes.sec_core_1_desc')}
                                    </p>
                                </div>
                            </div>

                            {/* Left Text Block 2 (Google Drive Sync) - Emerald accent line */}
                            <div data-anim="fade-left" data-delay="200" className="absolute left-[5%] bottom-[15%] w-[290px] text-right space-y-2">
                                <div className="flex items-center justify-end gap-2 mb-1">
                                    <h4 className="text-[15px] font-black text-slate-800">{t('catch_notes.sec_core_2_title')}</h4>
                                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                                </div>
                                <div className="border-t border-emerald-400/40 pt-2">
                                    <p className="text-slate-500 text-xs leading-relaxed font-medium">
                                        {t('catch_notes.sec_core_2_desc')}
                                    </p>
                                </div>
                            </div>

                            {/* Right Text Block 1 (Hardware Encryption) - Purple accent line */}
                            <div data-anim="fade-right" data-delay="100" className="absolute right-[5%] top-[10%] w-[290px] text-left space-y-2">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="inline-block w-2 h-2 rounded-full bg-purple-600 flex-shrink-0" />
                                    <h4 className="text-[15px] font-black text-slate-800">{t('catch_notes.sec_core_3_title')}</h4>
                                </div>
                                <div className="border-t border-purple-400/40 pt-2">
                                    <p className="text-slate-500 text-xs leading-relaxed font-medium">
                                        {t('catch_notes.sec_core_3_desc')}
                                    </p>
                                </div>
                            </div>

                            {/* Right Text Block 2 (Health Connect) - Indigo accent line */}
                            <div data-anim="fade-right" data-delay="200" className="absolute right-[4%] top-[40%] w-[290px] text-left space-y-2">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />
                                    <h4 className="text-[15px] font-black text-slate-800">{t('catch_notes.sec_core_4_title')}</h4>
                                </div>
                                <div className="border-t border-indigo-400/40 pt-2">
                                    <p className="text-slate-500 text-xs leading-relaxed font-medium">
                                        {t('catch_notes.sec_core_4_desc')}
                                    </p>
                                </div>
                            </div>

                            {/* Right Text Block 3 (Firebase rules) - Amber accent line */}
                            <div data-anim="fade-right" data-delay="300" className="absolute right-[5%] bottom-[10%] w-[290px] text-left space-y-2">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="inline-block w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
                                    <h4 className="text-[15px] font-black text-slate-800">{t('catch_notes.sec_core_5_title')}</h4>
                                </div>
                                <div className="border-t border-amber-400/40 pt-2">
                                    <p className="text-slate-500 text-xs leading-relaxed font-medium">
                                        {t('catch_notes.sec_core_5_desc')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- Final CTA Section --- */}
            <section className="relative py-36 px-6 overflow-hidden bg-[#05071a]">
                {/* Mesh gradient glow orbs */}
                <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#004ac6]/40 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-[-60px] left-1/4 w-[400px] h-[300px] bg-[#7a00ff]/30 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute bottom-[-40px] right-1/4 w-[350px] h-[250px] bg-[#00cda6]/20 rounded-full blur-[90px] pointer-events-none" />

                {/* Subtle grid pattern */}
                <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

                <div data-anim="fade-up" className="max-w-3xl mx-auto text-center relative z-10 space-y-8">
                    {/* Top badge */}
                    <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-semibold text-white/80">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        {t('catch_notes.cta_badge')}
                    </div>

                    {/* Heading */}
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
                        {t('catch_notes.cta_title')}
                    </h2>

                    {/* Sub text */}
                    <p className="text-lg text-white/50 font-medium max-w-xl mx-auto leading-relaxed">
                        {t('catch_notes.cta_sub')}
                    </p>

                    {/* CTA Button */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                        <a
                            href="https://play.google.com/store/apps/details?id=com.bksoft.catchnotes&hl=ko"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative inline-flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-base hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)] transition-all duration-300 shadow-lg"
                        >
                            <Icon icon="simple-icons:googleplay" className="text-xl text-[#004ac6]" />
                            {t('catch_notes.cta_btn')}
                            <span className="absolute inset-0 rounded-2xl ring-1 ring-white/20 group-hover:ring-white/40 transition-all" />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};
