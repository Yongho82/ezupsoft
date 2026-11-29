
import React, { useState, useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { ASSETS } from '../constants';

const TechMarquee: React.FC = () => {
    const { t } = useLanguage();

    const techItems = [
        { icon: "solar:code-bold", label: 'HTML5' },
        { icon: "solar:layers-minimalistic-bold", label: 'CSS3' },
        { icon: "solar:atom-bold", label: 'React' },
        { icon: "solar:file-code-bold", label: 'JSON' },
        { icon: "solar:file-text-bold", label: 'PDF' },
        { icon: "solar:presentation-graph-bold", label: 'PPTX' },
        { icon: "solar:bolt-circle-bold", label: 'Vite' }
    ];

    const scrollItems = [...techItems, ...techItems, ...techItems];

    return (
        <div className="w-full bg-[#6C5CE7] py-6 overflow-hidden relative z-10">
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.33%); }
                }
                .animate-marquee {
                    animation: marquee 30s linear infinite;
                    display: flex;
                    width: max-content;
                }
            ` }} />

            <div className="max-w-7xl mx-auto px-4 text-center mb-4">
                <p className="text-white/80 font-bold uppercase tracking-[0.2em] text-[10px] mb-1">
                    {t('common.reliability_privacy')}
                </p>
                <h2 className="text-xl md:text-2xl font-bold text-white max-w-2xl mx-auto leading-relaxed mb-1">
                    {t('html.tech_tagline')}
                </h2>
                <p className="text-white/70 text-xs max-w-xl mx-auto font-medium leading-relaxed">
                    {t('html.security_promise')}
                </p>
            </div>

            <div className="relative">
                <div className="animate-marquee flex gap-10 md:gap-16 items-center">
                    {scrollItems.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-white/40 grayscale hover:grayscale-0 hover:text-white transition-all duration-300">
                            <Icon icon={item.icon} width="28" />
                            <span className="text-base font-black italic tracking-tighter opacity-15 uppercase">{item.label}</span>
                        </div>
                    ))}
                </div>

                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#6C5CE7] via-transparent to-[#6C5CE7]" />
            </div>
        </div>
    );
};

const FAQBoard: React.FC = () => {
    const { t, language } = useLanguage();
    const [activeTab, setActiveTab] = useState(0);
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    useEffect(() => {
        setOpenIndex(null);
    }, [language]);

    const faqData = [
        {
            category: t('faq.html.cat1'),
            items: [
                { q: t('faq.html.q1'), a: t('faq.html.a1') },
                { q: t('faq.html.q2'), a: t('faq.html.a2') },
                { q: t('faq.html.q3'), a: t('faq.html.a3') },
                { q: t('faq.html.q4'), a: t('faq.html.a4') },
                { q: t('faq.html.q5'), a: t('faq.html.a5') },
            ]
        },
        {
            category: t('faq.html.cat2'),
            items: [
                { q: t('faq.html.q6'), a: t('faq.html.a6') },
                { q: t('faq.html.q7'), a: t('faq.html.a7') },
                { q: t('faq.html.q8'), a: t('faq.html.a8') },
                { q: t('faq.html.q9'), a: t('faq.html.a9') },
                { q: t('faq.html.q10'), a: t('faq.html.a10') },
            ]
        },
        {
            category: t('faq.html.cat3'),
            items: [
                { q: t('faq.html.q11'), a: t('faq.html.a11') },
                { q: t('faq.html.q12'), a: t('faq.html.a12') },
                { q: t('faq.html.q13'), a: t('faq.html.a13') },
                { q: t('faq.html.q14'), a: t('faq.html.a14') },
                { q: t('faq.html.q15'), a: t('faq.html.a15') },
            ]
        },
        {
            category: t('faq.html.cat4'),
            items: [
                { q: t('faq.html.q16'), a: t('faq.html.a16') },
                { q: t('faq.html.q17'), a: t('faq.html.a17') },
                { q: t('faq.html.q18'), a: t('faq.html.a18') },
                { q: t('faq.html.q19'), a: t('faq.html.a19') },
                { q: t('faq.html.q20'), a: t('faq.html.a20') },
            ]
        }
    ];

    const toggleItem = (idx: number) => {
        setOpenIndex(openIndex === idx ? null : idx);
    };

    return (
        <div className="max-w-4xl mx-auto px-4" key={language}>
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 text-[#6C5CE7] mb-4">
                    <Icon icon="solar:question-circle-bold" width="24" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">{t('common.faq_title')}</h2>
                <p className="text-slate-500 mt-2">{t('contact.subtitle')}</p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-8">
                {faqData.map((section, idx) => (
                    <button
                        key={idx}
                        onClick={() => { setActiveTab(idx); setOpenIndex(null); }}
                        className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-200 ${activeTab === idx
                            ? 'bg-[#6C5CE7] text-white shadow-lg shadow-purple-500/30 ring-2 ring-purple-200 ring-offset-2'
                            : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                            }`}
                    >
                        {section.category}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-h-[300px]">
                {faqData[activeTab] && faqData[activeTab].items.map((item, idx) => (
                    <div key={idx} className="border-b border-slate-100 last:border-0">
                        <button
                            onClick={() => toggleItem(idx)}
                            className="w-full flex items-start justify-between p-6 text-left focus:outline-none hover:bg-slate-50/50 transition-colors"
                        >
                            <div className="flex gap-4">
                                <span className={`flex-shrink-0 font-bold text-lg ${openIndex === idx ? 'text-[#6C5CE7]' : 'text-slate-400'}`}>
                                    Q.
                                </span>
                                <span className={`text-base md:text-lg font-bold transition-colors ${openIndex === idx ? 'text-[#6C5CE7]' : 'text-slate-900'}`}>
                                    {item.q}
                                </span>
                            </div>
                            {openIndex === idx ? <Icon icon="solar:alt-arrow-up-bold" className="text-[#6C5CE7] shrink-0 mt-1" width="20" /> : <Icon icon="solar:alt-arrow-down-bold" className="text-slate-400 shrink-0 mt-1" width="20" />}
                        </button>
                        <div
                            className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            <div className="px-6 pb-6 pl-14 pr-8">
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-slate-600 leading-relaxed text-sm md:text-base whitespace-pre-line">
                                    <span className="font-bold text-[#6C5CE7] mr-2">A.</span>
                                    {item.a}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const LiveHtmlPage: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="w-full pb-20 bg-white selection:bg-purple-100 selection:text-purple-900 overflow-x-hidden">

            {/* 1. Hero Section */}
            <section className="relative pt-12 pb-16 md:pt-20 md:pb-28 overflow-hidden bg-slate-50 border-b border-slate-100">
                <div className="absolute inset-0 w-full h-full pointer-events-none">
                    <div className="absolute inset-0 bg-[radial-gradient(#6C5CE7_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.05]"></div>
                    <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-purple-100 text-[#6C5CE7] text-sm font-bold mb-6 shadow-sm animate-fade-in-up">
                        <Icon icon="solar:code-square-bold" width="16" /> {t('html.badge')}
                    </div>

                    <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6 leading-snug animate-fade-in-up">
                        {t('html.title')}
                    </h1>

                    <p className="text-base md:text-lg text-slate-500 max-w-3xl mb-8 leading-relaxed mx-auto animate-fade-in-up">
                        {t('html.desc')}
                    </p>

                    <div className="animate-fade-in-up">
                        <Link to="/live-html/app">
                            <Button size="lg" className="h-14 md:h-16 px-8 md:px-12 text-lg md:text-xl shadow-xl shadow-purple-500/20 gap-3 hover:scale-105 transition-transform duration-300">
                                {t('html.start_btn')} <Icon icon="solar:arrow-right-bold" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <TechMarquee />

            {/* 2. Premium Bento Grid Section */}
            <section className="bg-[#f5f5f7] py-16 md:py-24 relative overflow-hidden">
                <style>{`
                    @keyframes html-float {
                        0%, 100% { transform: translateY(0px); }
                        50% { transform: translateY(-8px); }
                    }
                    @keyframes code-scroll {
                        0% { transform: translateY(0); }
                        100% { transform: translateY(-50%); }
                    }
                    @keyframes cursor-blink {
                        0%, 100% { opacity: 1; }
                        50% { opacity: 0; }
                    }
                    @keyframes drag-slide {
                        0% { transform: translateX(0); }
                        50% { transform: translateX(12px); }
                        100% { transform: translateX(0); }
                    }
                    @keyframes ocr-scan {
                        0% { top: 0%; }
                        50% { top: 85%; }
                        100% { top: 0%; }
                    }
                    @keyframes chart-grow {
                        0% { transform: scaleY(0); }
                        100% { transform: scaleY(1); }
                    }
                    .html-bento { transition: all 0.3s cubic-bezier(0.4,0,0.2,1); }
                    .html-bento:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.08); }
                    .code-scroll-inner { animation: code-scroll 8s linear infinite; animation-play-state: paused; }
                    .group:hover .code-scroll-inner { animation-play-state: running; }
                    .cursor-blink { animation: cursor-blink 1s step-end infinite; }
                    .drag-el { animation: drag-slide 2s ease-in-out infinite; animation-play-state: paused; }
                    .group:hover .drag-el { animation-play-state: running; }
                    .ocr-scan-line { animation: ocr-scan 2s infinite linear; animation-play-state: paused; }
                    .group:hover .ocr-scan-line { animation-play-state: running; }
                    .html-float-badge { animation: html-float 2.5s ease-in-out infinite; }
                    .html-float-badge:nth-child(2) { animation-delay: 0.5s; }
                    .html-float-badge:nth-child(3) { animation-delay: 1s; }
                `}</style>

                <div className="max-w-[1440px] mx-auto px-6 relative z-10">
                    <div className="text-center mb-16 md:mb-20">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">{t('html.feat_title')}</h2>
                        <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto">{t('html.feat_subtitle')}</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-12 gap-4 auto-rows-[minmax(150px,auto)] items-stretch">

                        {/* === ROW 1 === */}
                        {/* 1. PDF/PPTX 지능형 변환 — col-span-3 */}
                        <Link to="/live-html/app" className="html-bento col-span-1 md:col-span-3 bg-white rounded-[2rem] p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between group cursor-pointer overflow-hidden relative">
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center text-[#6C5CE7] group-hover:scale-110 transition-transform duration-300">
                                        <Icon icon="solar:layers-minimalistic-bold" width="22" />
                                    </div>
                                    <h3 className="text-base font-black text-slate-800 leading-tight">{t('html.feat_1')}</h3>
                                </div>
                                <p className="text-slate-500 text-xs font-semibold leading-relaxed">{t('html.feat_1_desc')}</p>
                            </div>
                            {/* Visual: format badges */}
                            <div className="flex gap-2 mt-4">
                                <span className="html-float-badge px-2 py-1 bg-red-50 text-red-500 text-[9px] font-black rounded-md border border-red-100">PDF</span>
                                <span className="html-float-badge px-2 py-1 bg-orange-50 text-orange-500 text-[9px] font-black rounded-md border border-orange-100">PPTX</span>
                                <span className="html-float-badge px-2 py-1 bg-purple-50 text-purple-500 text-[9px] font-black rounded-md border border-purple-100">HTML</span>
                            </div>
                            <div className="h-1 w-[70%] bg-gradient-to-r from-[#6C5CE7] to-purple-300 rounded-full mt-3 group-hover:w-full transition-all duration-700"></div>
                        </Link>

                        {/* 2. 실시간 코드 미리보기 — col-span-5 (center large) */}
                        <div className="html-bento col-span-2 md:col-span-5 bg-slate-900 rounded-[2rem] border border-slate-700 shadow-2xl flex flex-col overflow-hidden group cursor-pointer relative">
                            {/* Fake code editor header */}
                            <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-700/60 bg-slate-800/60 flex-shrink-0">
                                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                                <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                                <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
                                <span className="ml-4 text-[11px] font-mono text-slate-400">index.html</span>
                            </div>
                            {/* Scrolling code lines */}
                            <div className="flex-1 overflow-hidden px-5 py-4 relative">
                                <div className="code-scroll-inner space-y-1 font-mono text-[11px]">
                                    <div><span className="text-purple-400">&lt;div</span> <span className="text-blue-300">class</span><span className="text-white">="</span><span className="text-amber-300">slide-container</span><span className="text-white">"&gt;</span></div>
                                    <div className="pl-4"><span className="text-purple-400">&lt;h1</span> <span className="text-blue-300">style</span><span className="text-white">="</span><span className="text-green-300">color:#6C5CE7</span><span className="text-white">"&gt;</span><span className="text-slate-300">Hello!</span><span className="text-purple-400">&lt;/h1&gt;</span></div>
                                    <div className="pl-4"><span className="text-purple-400">&lt;p</span> <span className="text-blue-300">class</span><span className="text-white">="</span><span className="text-amber-300">desc</span><span className="text-white">"&gt;</span><span className="text-slate-300">{t('html.bento_live_edit')}</span><span className="text-purple-400">&lt;/p&gt;</span></div>
                                    <div className="pl-4 text-slate-500">{`/* drag & drop enabled */`}</div>
                                    <div className="pl-4"><span className="text-purple-400">&lt;img</span> <span className="text-blue-300">src</span><span className="text-white">="logo.png"</span> <span className="text-blue-300">alt</span><span className="text-white">="BKSOFT" /&gt;</span></div>
                                    <div className="pl-4"><span className="text-purple-400">&lt;button</span> <span className="text-blue-300">onclick</span><span className="text-white">="</span><span className="text-green-300">export()</span><span className="text-white">"&gt;</span><span className="text-slate-300">{t('html.bento_export_btn')}</span><span className="text-purple-400">&lt;/button&gt;</span></div>
                                    <div><span className="text-purple-400">&lt;/div&gt;</span></div>
                                    <div className="mt-2"><span className="text-slate-500">{`/* mirror above for scroll loop */`}</span></div>
                                    <div><span className="text-purple-400">&lt;div</span> <span className="text-blue-300">class</span><span className="text-white">="</span><span className="text-amber-300">slide-container</span><span className="text-white">"&gt;</span></div>
                                    <div className="pl-4"><span className="text-purple-400">&lt;h1</span><span className="text-white">&gt;</span><span className="text-slate-300">Hello!</span><span className="text-purple-400">&lt;/h1&gt;</span></div>
                                    <div className="pl-4"><span className="text-purple-400">&lt;p&gt;</span><span className="text-slate-300">{t('html.bento_live_edit')}</span><span className="text-purple-400">&lt;/p&gt;</span></div>
                                    <div><span className="text-purple-400">&lt;/div&gt;</span></div>
                                </div>
                            </div>
                            <div className="px-5 pb-4 flex-shrink-0">
                                <div className="inline-flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-1.5">
                                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{t('html.bento_live_rendering')}</span>
                                    <span className="cursor-blink text-emerald-400 font-mono text-xs">|</span>
                                </div>
                            </div>
                        </div>

                        {/* 3. Stats + PPTX 내보내기 — col-span-4 split vertically */}
                        <div className="col-span-1 md:col-span-4 flex flex-col gap-4">
                            {/* Stats row: 2 boxes side by side */}
                            <div className="flex gap-4 flex-1">
                                <div className="html-bento flex-1 bg-[#6C5CE7] rounded-[2rem] p-6 text-white flex flex-col justify-between shadow-xl group cursor-pointer relative overflow-hidden">
                                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full pointer-events-none"></div>
                                    <p className="text-3xl font-black">3.8k+</p>
                                    <p className="text-purple-200 text-[10px] font-black uppercase tracking-widest">{t('html.ui_elements')}</p>
                                </div>
                                <div className="html-bento flex-1 bg-gradient-to-br from-pink-500 to-rose-500 rounded-[2rem] p-6 text-white flex flex-col justify-between shadow-xl group cursor-pointer relative overflow-hidden">
                                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full pointer-events-none"></div>
                                    <p className="text-3xl font-black">900+</p>
                                    <p className="text-pink-100 text-[10px] font-black uppercase tracking-widest">{t('html.smart_icons')}</p>
                                </div>
                            </div>
                            {/* PPTX 내보내기 card */}
                            <Link to="/live-html/app" className="html-bento bg-white rounded-[2rem] p-6 border border-slate-200/60 shadow-sm flex items-center justify-between group cursor-pointer overflow-hidden flex-1">
                                <div>
                                    <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-1">Export</p>
                                    <h3 className="text-base font-black text-slate-800">{t('html.feat_3')}</h3>
                                    <p className="text-slate-400 text-[11px] font-semibold mt-1">{t('html.bento_pptx_sub')}</p>
                                </div>
                                {/* Visual: stacked file icons */}
                                <div className="relative w-16 h-14 flex-shrink-0">
                                    <div className="absolute left-0 top-2 w-10 h-12 bg-orange-50 border border-orange-200 rounded-lg flex items-center justify-center shadow-sm rotate-[-8deg] group-hover:-translate-x-1 transition-transform duration-300">
                                        <span className="text-[9px] font-black text-orange-500">PPT</span>
                                    </div>
                                    <div className="absolute right-0 top-0 w-10 h-12 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center shadow-md z-10 group-hover:rotate-6 transition-transform duration-300">
                                        <Icon icon="solar:presentation-graph-bold" className="text-blue-500" width="16" />
                                    </div>
                                </div>
                            </Link>
                        </div>

                        {/* === ROW 2 === */}
                        {/* 4. 드래그&드롭 노코드 편집 — col-span-2 */}
                        <Link to="/live-html/app" className="html-bento col-span-1 md:col-span-2 bg-white rounded-[2rem] p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between group cursor-pointer overflow-hidden">
                            <div>
                                <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500 mb-3 group-hover:scale-110 transition-transform duration-300">
                                    <Icon icon="solar:hand-stars-bold" width="22" />
                                </div>
                                <h3 className="text-base font-black text-slate-800 mb-1">{t('html.feat_2')}</h3>
                                <p className="text-slate-400 text-[11px] font-semibold leading-snug">{t('html.bento_nocode_sub')}</p>
                            </div>
                            {/* Visual: drag element simulation */}
                            <div className="relative h-10 mt-3 flex items-center gap-2">
                                <div className="drag-el w-8 h-8 bg-indigo-500 text-white rounded-lg flex items-center justify-center shadow-lg">
                                    <Icon icon="solar:cursor-bold" width="14" />
                                </div>
                                <div className="flex-1 h-1 bg-indigo-100 rounded-full relative">
                                    <div className="absolute left-0 h-full w-[60%] bg-indigo-400 rounded-full group-hover:w-full transition-all duration-700"></div>
                                </div>
                            </div>
                        </Link>

                        {/* 5. 더블클릭 텍스트 편집 — col-span-2 */}
                        <Link to="/live-html/app" className="html-bento col-span-1 md:col-span-2 bg-white rounded-[2rem] p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between group cursor-pointer overflow-hidden">
                            <div>
                                <div className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 mb-3 group-hover:scale-110 transition-transform duration-300">
                                    <Icon icon="solar:text-bold" width="22" />
                                </div>
                                <h3 className="text-base font-black text-slate-800 mb-1">{t('html.bento_dblclick_title')}</h3>
                                <p className="text-slate-400 text-[11px] font-semibold leading-snug">{t('html.bento_dblclick_sub')}</p>
                            </div>
                            {/* Visual: editable text line */}
                            <div className="mt-3 space-y-1.5">
                                <div className="h-2 w-20 bg-slate-100 rounded-sm"></div>
                                <div className="h-2 w-28 bg-amber-200/60 rounded-sm relative overflow-hidden">
                                    <div className="absolute inset-0 bg-amber-400/50 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 rounded-sm"></div>
                                </div>
                                <div className="h-2 w-16 bg-slate-100 rounded-sm"></div>
                            </div>
                        </Link>

                        {/* 6. Center launch card — col-span-4 */}
                        <div className="html-bento col-span-2 md:col-span-4 bg-white rounded-[3rem] p-2 shadow-xl shadow-slate-200/60 border border-white/80 relative overflow-hidden group cursor-pointer">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-gradient-to-tr from-purple-200 to-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 group-hover:scale-125 transition-transform duration-700 pointer-events-none"></div>
                            <div className="relative z-10 w-full h-full rounded-[2.8rem] flex flex-col items-center justify-center text-center p-10 md:p-12">
                                <div className="relative mb-6">
                                    <div className="absolute inset-0 rounded-[2rem] bg-purple-400 blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-500 scale-110"></div>
                                    <div className="relative w-18 h-18 w-16 h-16 rounded-[1.5rem] bg-gradient-to-br from-[#6C5CE7] to-purple-500 flex items-center justify-center text-white shadow-2xl shadow-purple-500/30 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                                        <Icon icon="solar:code-square-bold" width="36" />
                                    </div>
                                </div>
                                <h3 className="text-2xl md:text-4xl font-black text-slate-900 mb-3 tracking-tighter">{t('html.start_btn')}</h3>
                                <div className="flex gap-2 mb-6 flex-wrap justify-center">
                                    <span className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-black rounded-full border border-purple-100">🎨 {t('html.bento_pill_nocode')}</span>
                                    <span className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-black rounded-full border border-slate-100">⚡ {t('html.bento_live_rendering')}</span>
                                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-black rounded-full border border-emerald-100">✓ {t('html.bento_pill_free')}</span>
                                </div>
                                <Link to="/live-html/app">
                                    <Button size="lg" className="!bg-[#6C5CE7] !text-white px-10 py-4 text-lg font-black rounded-[1.2rem] gap-3 shadow-xl hover:scale-105 transition-all duration-300">
                                        {t('common.launch_app')} <Icon icon="solar:arrow-right-bold" width="18" />
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* 7. OCR 텍스트 추출 — col-span-2 */}
                        <Link to="/live-html/app" className="html-bento col-span-1 md:col-span-2 bg-white rounded-[2rem] p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between group cursor-pointer overflow-hidden">
                            <div>
                                <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500 mb-3 group-hover:scale-110 transition-transform duration-300">
                                    <Icon icon="solar:scanner-bold" width="22" />
                                </div>
                                <h3 className="text-base font-black text-slate-800 mb-1">{t('html.feat_4')}</h3>
                                <p className="text-slate-400 text-[11px] font-semibold leading-snug">{t('html.bento_ocr_sub')}</p>
                            </div>
                            {/* Visual: scanner animation */}
                            <div className="w-full h-8 border-2 border-emerald-100 bg-emerald-50/50 rounded-md relative overflow-hidden flex items-center justify-center mt-3">
                                <span className="text-[9px] font-black text-emerald-300 tracking-wider">OCR TEXT</span>
                                <div className="ocr-scan-line absolute left-0 right-0 h-[2px] bg-emerald-500 shadow-[0_0_6px_#10B981]" style={{ top: '0%' }}></div>
                            </div>
                        </Link>

                        {/* 8. 데이터 차트 — col-span-2 */}
                        <Link to="/live-html/app" className="html-bento col-span-1 md:col-span-2 bg-white rounded-[2rem] p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between group cursor-pointer overflow-hidden">
                            <div>
                                <div className="w-11 h-11 rounded-xl bg-sky-50 flex items-center justify-center text-sky-500 mb-3 group-hover:scale-110 transition-transform duration-300">
                                    <Icon icon="solar:chart-bold" width="22" />
                                </div>
                                <h3 className="text-base font-black text-slate-800 mb-1">{t('html.feat_5')}</h3>
                                <p className="text-slate-400 text-[11px] font-semibold">{t('html.bento_chart_sub')}</p>
                            </div>
                            {/* Visual: mini bar chart */}
                            <div className="flex items-end gap-1.5 h-10 mt-3 px-1">
                                {[40, 70, 55, 90, 65, 80].map((h, i) => (
                                    <div key={i} className="flex-1 bg-sky-100 rounded-sm group-hover:bg-sky-500 transition-all duration-500 origin-bottom" style={{ height: `${h}%`, transitionDelay: `${i * 60}ms` }}></div>
                                ))}
                            </div>
                        </Link>

                        {/* === ROW 3 === */}
                        {/* 9. 이미지/도형 추가 — col-span-2 */}
                        <Link to="/live-html/app" className="html-bento col-span-1 md:col-span-2 bg-white rounded-[2rem] p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between group cursor-pointer overflow-hidden">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-xl bg-rose-50 flex items-center justify-center text-rose-500 group-hover:scale-110 transition-transform duration-300">
                                    <Icon icon="solar:gallery-add-bold" width="22" />
                                </div>
                                <div>
                                    <h3 className="text-base font-black text-slate-800">{t('html.bento_media_title')}</h3>
                                    <p className="text-[10px] font-bold text-slate-400">{t('html.bento_media_sub')}</p>
                                </div>
                            </div>
                            {/* Visual: shape palette */}
                            <div className="flex gap-2 mt-4 items-center">
                                <div className="w-8 h-8 bg-rose-400 rounded-full group-hover:scale-110 transition-transform duration-300 shadow-md"></div>
                                <div className="w-8 h-8 bg-purple-400 rounded-lg group-hover:rotate-12 transition-transform duration-300 shadow-md"></div>
                                <div className="w-8 h-8 bg-sky-400 group-hover:scale-110 transition-transform duration-300 shadow-md" style={{ clipPath: 'polygon(50% 0%,100% 100%,0% 100%)' }}></div>
                                <Icon icon="solar:add-circle-bold" className="text-slate-300 group-hover:text-rose-400 transition-colors ml-1" width="24" />
                            </div>
                        </Link>

                        {/* 10. 실시간 미리보기 — col-span-2 */}
                        <Link to="/live-html/app" className="html-bento col-span-1 md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] p-6 border border-slate-700 shadow-xl flex flex-col justify-between group cursor-pointer overflow-hidden relative">
                            <div className="absolute inset-0 bg-[radial-gradient(#6C5CE7_1px,transparent_1px)] [background-size:18px_18px] opacity-[0.06] pointer-events-none"></div>
                            <div className="relative z-10">
                                <div className="w-11 h-11 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-3 group-hover:scale-110 transition-transform duration-300">
                                    <Icon icon="solar:eye-bold" width="22" />
                                </div>
                                <h3 className="text-base font-black text-white mb-1">{t('html.bento_preview_title')}</h3>
                                <p className="text-slate-400 text-[11px] font-semibold">{t('html.bento_preview_sub')}</p>
                            </div>
                            <div className="flex gap-1.5 mt-3 relative z-10">
                                <span className="px-2 py-0.5 bg-purple-500/20 border border-purple-500/30 text-purple-300 text-[9px] font-black rounded-md">Live</span>
                                <span className="px-2 py-0.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[9px] font-black rounded-md">0ms delay</span>
                            </div>
                        </Link>

                        {/* 11. 다중 슬라이드 관리 — col-span-3 */}
                        <Link to="/live-html/app" className="html-bento col-span-2 md:col-span-3 bg-white rounded-[2rem] p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between group cursor-pointer overflow-hidden">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-11 h-11 rounded-xl bg-violet-50 flex items-center justify-center text-violet-500 group-hover:scale-110 transition-transform duration-300">
                                    <Icon icon="solar:copy-bold" width="22" />
                                </div>
                                <div>
                                    <h3 className="text-base font-black text-slate-800">{t('html.bento_slides_title')}</h3>
                                    <p className="text-[10px] font-bold text-slate-400">{t('html.bento_slides_sub')}</p>
                                </div>
                            </div>
                            {/* Visual: slide thumbnails */}
                            <div className="flex gap-2 items-end mt-1">
                                {[1, 2, 3].map((n, i) => (
                                    <div key={n} className={`rounded-lg border flex items-center justify-center text-[9px] font-black transition-all duration-300 ${i === 1 ? 'w-16 h-12 border-violet-400 bg-violet-50 text-violet-500 shadow-md scale-110' : 'w-12 h-9 border-slate-200 bg-slate-50 text-slate-300 group-hover:border-violet-200'}`}>
                                        P.{n}
                                    </div>
                                ))}
                                <div className="w-9 h-9 rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-300 group-hover:border-violet-300 group-hover:text-violet-400 transition-all duration-300">
                                    <Icon icon="solar:add-bold" width="14" />
                                </div>
                            </div>
                        </Link>

                        {/* 12. 프라이버시 보호 — col-span-3 */}
                        <Link to="/live-html/app" className="html-bento col-span-2 md:col-span-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-[2rem] p-6 text-white shadow-xl flex flex-col justify-between group cursor-pointer overflow-hidden relative">
                            <div className="absolute -top-8 -right-8 w-28 h-28 bg-white/10 rounded-full pointer-events-none"></div>
                            <div className="relative z-10">
                                <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                                    <Icon icon="solar:shield-check-bold" width="22" />
                                </div>
                                <h3 className="text-base font-black mb-1">{t('html.feat_6')}</h3>
                                <p className="text-emerald-100 text-[11px] font-semibold leading-snug">{t('html.feat_6_desc')}</p>
                            </div>
                            <div className="flex gap-1.5 mt-3 relative z-10">
                                <span className="px-2 py-0.5 bg-white/20 text-white text-[9px] font-black rounded-md">{t('html.bento_no_upload')}</span>
                                <span className="px-2 py-0.5 bg-white/20 text-white text-[9px] font-black rounded-md">{t('html.bento_local_100')}</span>
                            </div>
                        </Link>

                    </div>
                </div>
            </section>


            {/* 3. Workflow Steps */}
            <section className="bg-slate-50 py-16 md:py-32">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="order-2 lg:order-1 relative">
                            <div className="bg-white rounded-[2rem] p-4 shadow-2xl border border-slate-200 relative z-10 overflow-hidden h-[300px] md:h-[425px]">
                                <img src={ASSETS.THUMB_DEV} alt="HTML Editor Preview" className="rounded-xl w-full h-full object-cover" />
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 space-y-8 text-left">
                            <h2 className="text-3xl font-bold text-slate-900 leading-tight">{t('html.flow_title')}</h2>
                            <div className="space-y-6">
                                <div className="flex gap-5 group">
                                    <div className="w-10 h-10 rounded-full bg-[#6C5CE7] text-white flex items-center justify-center font-bold shrink-0 shadow-lg shadow-purple-200">1</div>
                                    <p className="text-slate-600 leading-relaxed text-base md:text-lg font-medium">{t('html.flow_1')}</p>
                                </div>
                                <div className="flex gap-5 group">
                                    <div className="w-10 h-10 rounded-full bg-[#6C5CE7] text-white flex items-center justify-center font-bold shrink-0 shadow-lg shadow-purple-200">2</div>
                                    <p className="text-slate-600 leading-relaxed text-base md:text-lg font-medium">{t('html.flow_2')}</p>
                                </div>
                                <div className="flex gap-5 group">
                                    <div className="w-10 h-10 rounded-full bg-[#6C5CE7] text-white flex items-center justify-center font-bold shrink-0 shadow-lg shadow-purple-200">3</div>
                                    <p className="text-slate-600 leading-relaxed text-base md:text-lg font-medium">{t('html.flow_3')}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3.5 Technical Spec Section (AdSense & Premium Specs) */}
            <section className="bg-[#f5f5f7] py-16 md:py-24 border-t border-slate-100 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-[3rem] p-8 md:p-12 border border-slate-700/60 shadow-2xl relative overflow-hidden text-left group/spec">
                        {/* Gradient glow decoration */}
                        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#6C5CE7]/10 rounded-full blur-3xl pointer-events-none group-hover/spec:scale-125 transition-transform duration-700"></div>
                        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

                        {/* Title and Badge */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-700/40">
                            <div>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6C5CE7]/10 border border-[#6C5CE7]/20 text-[#6C5CE7] text-xs font-black uppercase tracking-wider mb-2">
                                    <Icon icon="solar:settings-bold" className="animate-spin-slow" width="14" />
                                    ENGINE SPECS
                                </span>
                                <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">{t('html.detail_title')}</h3>
                            </div>
                            <div className="flex gap-2">
                                <span className="px-3 py-1.5 bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-black rounded-xl">V2.1 SECURE RENDERER</span>
                                <span className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black rounded-xl">ACTIVE STATUS</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                            {/* Core Specs List (5/12 width) */}
                            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                                <div className="bg-slate-800/30 border border-slate-700/20 rounded-[2rem] p-5 hover:border-[#6C5CE7]/40 transition-colors duration-300 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#6C5CE7]/10 flex items-center justify-center shrink-0 text-purple-400">
                                        <Icon icon="solar:bolt-circle-bold" width="24" />
                                    </div>
                                    <div>
                                        <div className="text-lg font-black text-slate-100 mb-0.5">0ms Real-Time</div>
                                        <p className="text-slate-400 text-xs">{t('html.spec_realtime_desc')}</p>
                                    </div>
                                </div>

                                <div className="bg-slate-800/30 border border-slate-700/20 rounded-[2rem] p-5 hover:border-[#6C5CE7]/40 transition-colors duration-300 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#6C5CE7]/10 flex items-center justify-center shrink-0 text-purple-400">
                                        <Icon icon="solar:scanner-bold" width="24" />
                                    </div>
                                    <div>
                                        <div className="text-lg font-black text-slate-100 mb-0.5">Up to 99.8%</div>
                                        <p className="text-slate-400 text-xs">{t('html.spec_ocr_desc')}</p>
                                    </div>
                                </div>

                                <div className="bg-slate-800/30 border border-slate-700/20 rounded-[2rem] p-5 hover:border-[#6C5CE7]/40 transition-colors duration-300 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#6C5CE7]/10 flex items-center justify-center shrink-0 text-purple-400">
                                        <Icon icon="solar:shield-check-bold" width="24" />
                                    </div>
                                    <div>
                                        <div className="text-lg font-black text-slate-100 mb-0.5">100% Client-Side</div>
                                        <p className="text-slate-400 text-xs">{t('html.spec_client_desc')}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Detailed Rich Explanations (7/12 width) */}
                            <div className="lg:col-span-7 relative bg-slate-950/40 border border-slate-800 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between">
                                <div className="absolute top-5 right-5 flex items-center gap-1.5 opacity-30">
                                    <Icon icon="solar:file-code-bold" className="text-slate-400" width="16" />
                                    <span className="text-xs font-mono text-slate-400">ARCH OVERVIEW</span>
                                </div>
                                <div className="flex-1 flex flex-col justify-center">
                                    <p className="text-slate-300 text-sm md:text-base leading-[1.8] whitespace-pre-line font-medium tracking-wide">
                                        {t('html.detail_desc')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white py-16 md:py-24">
                <FAQBoard />
            </section>

            {/* 4. Final CTA */}
            <section className="relative py-16 md:py-20 overflow-hidden bg-[#6C5CE7] isolate">
                <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-6 drop-shadow-xl">{t('html.cta_title')}</h2>
                    <p className="text-purple-100 mb-10 text-lg font-medium drop-shadow-md">{t('html.cta_desc')}</p>
                    <Link to="/live-html/app">
                        <Button size="lg" className="relative !bg-white !text-[#6C5CE7] hover:!bg-slate-50 border-none px-12 py-5 text-xl font-bold rounded-2xl shadow-xl transition-all transform group-hover:scale-[1.02]">
                            {t('html.cta_btn')}
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export const LiveHtmlApp: React.FC = () => {
    const { language } = useLanguage();
    const iframeRef = useRef<HTMLIFrameElement>(null);

    // 언어가 변경될 때마다 iframe에 메시지 전송
    useEffect(() => {
        const iframe = iframeRef.current;
        if (iframe && iframe.contentWindow) {
            // iframe이 로드될 때까지 기다렸다가 메시지 전송
            const sendLanguageMessage = () => {
                iframe.contentWindow?.postMessage({
                    type: 'changeLanguage',
                    language: language
                }, '*');
            };

            // iframe이 이미 로드되었다면 즉시 전송
            if (iframe.contentDocument?.readyState === 'complete') {
                sendLanguageMessage();
            } else {
                // 로드되지 않았다면 load 이벤트 대기
                iframe.addEventListener('load', sendLanguageMessage);
                return () => iframe.removeEventListener('load', sendLanguageMessage);
            }
        }
    }, [language]);

    return (
        <div className="w-full h-full flex flex-col bg-white overflow-hidden">
            <div className="w-full h-full relative overflow-hidden">
                <iframe
                    ref={iframeRef}
                    src={`/live_editor/index.html?lang=${language}`}
                    title="Live HTML Studio"
                    className="absolute top-0 left-0 border-0"
                    style={{
                        width: '125%',
                        height: '125%',
                        transform: 'scale(0.8)',
                        transformOrigin: 'top left'
                    }}
                    allowFullScreen
                />
            </div>
        </div>
    );
};
