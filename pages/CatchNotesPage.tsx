
import React from 'react';
import { Icon } from '@iconify/react';
import { Button } from '../components/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { CatchNotesCarousel } from '../components/CatchNotesCarousel';

export const CatchNotesPage: React.FC = () => {
    const { t, language } = useLanguage();

    const handleMicrosoftClick = () => {
        if (language === 'ko') {
            alert("빠른 시일 내에 오픈하도록 하겠습니다.");
        } else {
            alert("Coming soon! We will open it as soon as possible.");
        }
    };

    const handleAppleClick = () => {
        if (language === 'ko') {
            alert("현재 개발 중입니다. 빠른 시일 내에 오픈하도록 하겠습니다.");
        } else {
            alert("Currently under development. We will open it as soon as possible.");
        }
    };

    return (
        <div className="w-full bg-[#f8f9ff] text-[#0b1c30] selection:bg-[#004ac6]/20 overflow-x-hidden font-sans">
            
            {/* --- Hero Section (Image Reference Style) --- */}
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
                                {/* Screen Content */}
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
                    
                    {/* Top: Storytelling Text (Centered) */}
                    <div className="text-center space-y-8 mb-8 max-w-4xl mx-auto">
                        <div className="space-y-4">
                            <span className="text-[#6B99FE] font-black text-xl uppercase tracking-widest block">Overview</span>
                            <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
                                {t('catch_notes.feat_1_title')}
                            </h2>
                        </div>
                        <p className="text-xl text-slate-600 leading-relaxed font-medium">
                            {t('catch_notes.feat_1_desc')}
                        </p>
                    </div>

                    {/* Bottom: Full Width 3D Carousel Area */}
                    <div className="relative w-full min-h-[620px] flex items-center justify-center">
                        {/* Improved Subtle Background */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent rounded-[5rem]" />
                        <div className="absolute w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[120px] -z-10" />
                        
                        {/* 3D Mobile Carousel */}
                        <div className="relative w-full z-10 px-4">
                            <CatchNotesCarousel />
                        </div>
                    </div>

                    {/* Feature Points below Carousel (Optional refinement) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-20 w-full">
                        {[
                            {icon: "solar:magic-stick-3-bold-duotone", title: t('catch_notes.feat_1_item1_title'), desc: t('catch_notes.feat_1_item1_desc')},
                            {icon: "solar:calendar-minimalistic-bold-duotone", title: t('catch_notes.feat_1_item2_title'), desc: t('catch_notes.feat_1_item2_desc')},
                            {icon: "solar:graph-up-bold-duotone", title: t('catch_notes.feat_1_item3_title'), desc: t('catch_notes.feat_1_item3_desc')},
                            {icon: "solar:emoji-funny-circle-bold-duotone", title: t('catch_notes.feat_1_item4_title'), desc: t('catch_notes.feat_1_item4_desc')}
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all text-center space-y-4">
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
                        
                        {/* Left: Premium High-Contrast Card Layout */}
                        <div className="space-y-8 animate-fade-in-up">
                            <div className="space-y-4">
                                <div className="p-3 bg-white rounded-2xl w-fit shadow-sm">
                                    <Icon icon="solar:chat-line-bold-duotone" className="text-4xl text-[#3C1E1E]" />
                                </div>
                                <h2 className="text-4xl lg:text-5xl font-black text-[#3C1E1E] leading-tight">
                                    {t('catch_notes.feat_2_title')}
                                </h2>
                            </div>
                            <p className="text-lg text-[#3C1E1E]/80 leading-relaxed max-w-xl font-medium">
                                {t('catch_notes.feat_2_desc')}
                            </p>
                            
                            <div className="grid grid-cols-1 gap-5 pt-2">
                                {[
                                    {
                                        icon: "solar:chat-line-bold-duotone", 
                                        title: t('catch_notes.feat_2_item1_title'), 
                                        desc: t('catch_notes.feat_2_item1_desc')
                                    },
                                    {
                                        icon: "solar:magic-stick-3-bold-duotone", 
                                        title: t('catch_notes.feat_2_item2_title'), 
                                        desc: t('catch_notes.feat_2_item2_desc')
                                    },
                                    {
                                        icon: "solar:emoji-funny-circle-bold-duotone", 
                                        title: t('catch_notes.feat_2_item3_title'), 
                                        desc: t('catch_notes.feat_2_item3_desc')
                                    }
                                ].map((item, i) => (
                                    <div 
                                        key={i} 
                                        className="bg-white border border-[#3C1E1E]/5 p-6 rounded-[2rem] shadow-[0_15px_30px_rgba(60,30,30,0.06)] hover:shadow-[0_20px_40px_rgba(60,30,30,0.1)] hover:-translate-y-0.5 transition-all duration-300 flex gap-5 items-start"
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-[#3C1E1E] shadow-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Icon icon={item.icon} className="text-[#FEE500] text-2xl" />
                                        </div>
                                        <div className="space-y-1">
                                            <h4 className="text-lg font-bold text-[#3C1E1E] tracking-tight">{item.title}</h4>
                                            <p className="text-[#3C1E1E]/75 text-sm leading-relaxed font-medium">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Premium Feature Showcase Canvas (iMac/Showcase Style) */}
                        <div className="relative w-full max-w-xl mx-auto h-[480px] md:h-[550px] bg-slate-50/40 border border-[#3C1E1E]/5 rounded-[3rem] shadow-[0_20px_50px_rgba(60,30,30,0.05)] overflow-hidden flex items-center justify-center">
                            
                            {/* Decorative Grid Pattern */}
                            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#3C1E1E_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

                            {/* Floating UI Card 1: Emotion Stamp (Top Left) */}
                            <div className="absolute left-4 top-8 md:left-6 md:top-12 bg-white/95 backdrop-blur border border-slate-100 p-3.5 rounded-2xl shadow-[0_8px_20px_rgba(60,30,30,0.04)] z-30 max-w-[130px] flex flex-col gap-2 hover:-translate-y-0.5 transition-transform duration-300">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">감정 분석</span>
                                <div className="flex flex-col gap-1.5">
                                    <div className="flex items-center gap-1.5 bg-[#FEE500]/20 px-2 py-0.5 rounded-full w-fit">
                                        <span className="text-sm">🤩</span>
                                        <span className="text-[10px] font-black text-[#3C1E1E]">70%</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 bg-blue-50 px-2 py-0.5 rounded-full w-fit">
                                        <span className="text-sm">😊</span>
                                        <span className="text-[10px] font-black text-[#004ac6]">20%</span>
                                    </div>
                                </div>
                            </div>

                            {/* Floating UI Card 2: AI Word Cloud (Top Right) */}
                            <div className="absolute right-4 top-14 md:right-6 md:top-18 bg-white/95 backdrop-blur border border-slate-100 p-3.5 rounded-2xl shadow-[0_8px_20px_rgba(60,30,30,0.04)] z-30 max-w-[140px] flex flex-col gap-1.5 hover:-translate-y-0.5 transition-transform duration-300">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">AI 키워드</span>
                                <div className="flex flex-wrap gap-1.5">
                                    <span className="px-2 py-0.5 bg-[#3C1E1E]/5 text-[#3C1E1E]/80 text-[10px] font-bold rounded-md">#성취</span>
                                    <span className="px-2 py-0.5 bg-[#3C1E1E]/5 text-[#3C1E1E]/80 text-[10px] font-bold rounded-md">#행복</span>
                                    <span className="px-2 py-0.5 bg-[#3C1E1E]/5 text-[#3C1E1E]/80 text-[10px] font-bold rounded-md">#운동</span>
                                </div>
                            </div>

                            {/* Center Phone Mockup */}
                            <div className="relative z-20 transform -rotate-1 hover:rotate-0 hover:scale-102 transition-all duration-500">
                                <div className="w-[150px] md:w-[180px] aspect-[9/19.5] bg-black rounded-[2rem] p-[2px] border-[1.5px] border-[#3C1E1E]/80 shadow-[0_25px_60px_-15px_rgba(60,30,30,0.25)]">
                                    <div className="w-full h-full bg-[#F5F5F5] rounded-[1.8rem] overflow-hidden relative">
                                        <img 
                                            src="/img/diary_main.png" 
                                            alt="CatchNotes Mobile UI" 
                                            className="w-full h-full object-cover"
                                            draggable={false}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Floating UI Card 3: Routine Progress (Bottom Left) */}
                            <div className="absolute left-4 bottom-12 md:left-6 md:bottom-16 bg-white/95 backdrop-blur border border-slate-100 p-3.5 rounded-2xl shadow-[0_8px_20px_rgba(60,30,30,0.04)] z-30 flex items-center gap-3 hover:-translate-y-0.5 transition-transform duration-300">
                                <div className="relative flex items-center justify-center w-10 h-10">
                                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                                        <path
                                            className="text-slate-100"
                                            strokeWidth="3.5"
                                            stroke="currentColor"
                                            fill="none"
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                        <path
                                            className="text-[#00CDA6]"
                                            strokeWidth="3.5"
                                            strokeDasharray="80, 100"
                                            strokeLinecap="round"
                                            stroke="currentColor"
                                            fill="none"
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                    </svg>
                                    <span className="absolute text-[8px] font-black text-[#3C1E1E]">80%</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-[#3C1E1E]">오늘의 루틴</span>
                                    <span className="text-[8px] text-[#00CDA6] font-black uppercase tracking-wider">성공적</span>
                                </div>
                            </div>

                            {/* Floating UI Card 4: Todo Checklist (Bottom Right) */}
                            <div className="absolute right-4 bottom-10 md:right-6 md:bottom-14 bg-white/95 backdrop-blur border border-slate-100 p-3.5 rounded-2xl shadow-[0_8px_20px_rgba(60,30,30,0.04)] z-30 max-w-[130px] flex flex-col gap-1.5 hover:-translate-y-0.5 transition-transform duration-300">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">오늘의 할 일</span>
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-1.5">
                                        <Icon icon="solar:check-circle-bold" className="text-[#00CDA6]" width="12" />
                                        <span className="text-[9px] font-bold text-slate-600 line-through">런닝 30분</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Icon icon="solar:check-circle-bold" className="text-[#00CDA6]" width="12" />
                                        <span className="text-[9px] font-bold text-slate-600 line-through">일기 쓰기</span>
                                    </div>
                                </div>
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
                        <div className="relative flex items-center justify-center h-[500px] md:h-[650px] order-2 lg:order-1">
                            {/* Large Background Circle */}
                            <div className="absolute left-[-100px] md:left-[-150px] w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-blue-50 rounded-full" />
                            
                            <div className="relative w-full max-w-lg mx-auto">
                                <img 
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEfd8B-8cWD_peJd3vpbFvcGbgqKCDKJKdWV-8lvb0qD2prDOO05JtjP83tjW4zZ59WYBoEzMZ3E2CdoK8nJtF7cjdBZwVIeI75SqKO7tj-IEEwFT8GuxzKDxitjzTg0xz8CSBiBGFco3yBbJzUz_KpiXDTq28sziwqo1d0mK3aIxGf8GoUDvl2aLpKDrzvfGsLPUYO8DSnhhV1tmLDGh3r7FbWf6TcE6O7ngS3K9RlmCFy-S6U05naQzUoyWfbuSS-nuRUs3ajlZy" 
                                    alt="Routine management" 
                                    className="w-full h-auto rounded-[2rem]" 
                                />
                                {/* Static Floating Decoration (Optional, Static) */}
                                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-blue-50">
                                    <Icon icon="twemoji:check-mark-button" width="48" />
                                </div>
                            </div>
                        </div>

                        {/* Right: Storytelling Text */}
                        <div className="space-y-8 order-1 lg:order-2">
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
                            
                            {/* Highlight Box */}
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

            {/* --- Section 4: Todo Board (Deeper Pink Gradient) --- */}
            <section className="py-40 px-6 bg-gradient-to-b from-[#FCE4EC] to-[#FFF1F3] relative overflow-hidden">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    
                    {/* Left: Text Content */}
                    <div className="space-y-10 order-1">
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

                    {/* Right: Static Image Placeholder */}
                    <div className="order-2 relative">
                        <div className="absolute -inset-10 bg-[#C2185B]/10 rounded-full blur-[100px] opacity-40"></div>
                        <div className="relative w-full max-w-lg mx-auto">
                            <img 
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqI3Hxqdp6bubIoXjztYYVv6aK786S4eBJ3qlraHHcA0r06izne-raZbgC1vpXifBR0Nnqi7KxrrkJrLhbiuYtOqPvHzkpDF95Y2t_WBYAs9qkYchGM4ss8-Wqoxk9G1YKel9DDeS3R3bjh76wZFROHYKCy01gB0m1RjIRT-VIyCI1Rvk8x--WSu6VmJCfPGHUhPZ8fc_Un1Kw_1sIbpi-AC1JHjHSSTYp4uQ6D8Wd2QK8osXbBgsn04EwaA-Mn_Tv41-jP68NWtGR" 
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

            {/* --- Section 5: Security --- */}
            <section className="py-32 px-6 bg-[#f8f9ff]">
                <div className="max-w-4xl mx-auto text-center space-y-12 animate-fade-in-up">
                    <div className="w-24 h-24 bg-blue-500/10 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
                        <Icon icon="material-symbols:lock-rounded" className="text-[#004ac6] text-6xl" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">{t('catch_notes.feat_5_title')}</h2>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        {t('catch_notes.feat_5_desc')}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12">
                        {[
                            {icon: "material-symbols:vibration-rounded", label: t('catch_notes.feat_5_item1')},
                            {icon: "material-symbols:visibility-off-rounded", label: t('catch_notes.feat_5_item2')},
                            {icon: "material-symbols:fingerprint-rounded", label: t('catch_notes.feat_5_item3')}
                        ].map((item, i) => (
                            <div key={item.label} className="p-10 bg-white rounded-3xl border border-blue-100 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 group animate-fade-in-up" style={{ animationDelay: `${0.1 * (i+1)}s` }}>
                                <Icon icon={item.icon} className="text-[#004ac6] text-4xl mb-4 group-hover:scale-110 transition-transform" />
                                <h4 className="font-bold text-lg">{item.label}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- Section 6: Data Privacy --- */}
            <section className="py-32 px-6 bg-white relative">
                <div className="max-w-4xl mx-auto p-12 md:p-20 rounded-[4rem] bg-[#f8f9ff] text-center border border-blue-100 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.05)] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px]"></div>
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#3cddc7]/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-[80px]"></div>
                    
                    <div className="relative z-10 space-y-10">
                        <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto shadow-sm">
                            <Icon icon="material-symbols:cloud-off-rounded" className="text-[#004ac6] text-5xl" />
                        </div>
                        <h2 className="text-4xl font-bold tracking-tight">{t('catch_notes.feat_6_title')}</h2>
                        <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                            {t('catch_notes.feat_6_desc')}
                        </p>
                        <div className="inline-flex items-center gap-4 bg-white px-8 py-3 rounded-full border border-blue-50 shadow-lg">
                            <Icon icon="logos:google-drive" width="24" />
                            <span className="text-[11px] font-black uppercase text-[#0b1c30] tracking-widest">{t('catch_notes.feat_6_sync_label')}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- Final CTA Section --- */}
            <section className="py-32 bg-[#004ac6] text-white text-center px-6 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <path d="M0,50 Q25,0 50,50 T100,50" fill="none" stroke="white" strokeWidth="0.5"></path>
                        <path d="M0,60 Q25,10 50,60 T100,60" fill="none" stroke="white" strokeWidth="0.5"></path>
                    </svg>
                </div>
                <div className="max-w-4xl mx-auto space-y-10 relative z-10">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                        {t('catch_notes.cta_title')}
                    </h2>
                    <button className="bg-[#62fae3] text-[#006b5f] px-16 py-6 rounded-full font-bold text-xl hover:scale-110 hover:shadow-[0_20px_50px_rgba(98,250,227,0.3)] transition-all shadow-2xl active:scale-95 border-none">
                        {t('catch_notes.cta_btn')}
                    </button>
                    <p className="text-blue-200 text-lg opacity-80 font-medium">
                        {t('catch_notes.cta_stats')}
                    </p>
                </div>
            </section>

            {/* --- Footer --- */}
            <footer className="bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-6 py-16">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                        <div className="flex flex-col items-center md:items-start gap-4">
                            <div className="text-2xl font-bold text-[#004ac6]">CatchNotes</div>
                            <p className="text-slate-400 text-sm max-w-xs text-center md:text-left font-medium">
                                {t('catch_notes.copyright_desc')}
                            </p>
                        </div>
                        <nav className="flex gap-8 flex-wrap justify-center text-sm font-bold">
                            <a className="text-slate-500 hover:text-[#004ac6] transition-colors" href="#">Privacy Policy</a>
                            <a className="text-slate-500 hover:text-[#004ac6] transition-colors" href="#">Terms of Service</a>
                            <a className="text-slate-500 hover:text-[#004ac6] transition-colors" href="#">Help Center</a>
                        </nav>
                        <div className="flex gap-4">
                            <button className="w-11 h-11 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-[#004ac6] hover:border-blue-100 transition-all">
                                <Icon icon="material-symbols:language-rounded" />
                            </button>
                            <button className="w-11 h-11 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-[#004ac6] hover:border-blue-100 transition-all">
                                <Icon icon="material-symbols:share-rounded" />
                            </button>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};
