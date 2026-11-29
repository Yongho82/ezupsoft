
import React, { useState, useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { ASSETS } from '../constants';

const TechMarquee: React.FC = () => {
    const { t } = useLanguage();
    const techItems = [
        { icon: "solar:file-text-bold", label: 'PDF/A' },
        { icon: "solar:layers-minimalistic-bold", label: 'Word' },
        { icon: "solar:file-check-bold", label: 'OCR' },
        { icon: "solar:lock-keyhole-bold", label: 'AES-256' },
        { icon: "solar:shield-check-bold", label: 'Secure' },
        { icon: "solar:bolt-circle-bold", label: 'Engine' }
    ];
    const scrollItems = [...techItems, ...techItems, ...techItems];

    return (
        <div className="w-full bg-[#00CEC9] py-6 overflow-hidden relative z-10">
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
                    {t('pdf.tech_tagline')}
                </h2>
                <p className="text-white/70 text-xs max-w-xl mx-auto font-medium leading-relaxed">
                    {t('pdf.security_promise')}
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
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#00CEC9] via-transparent to-[#00CEC9]" />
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
            category: t('faq.pdf.cat1'),
            items: [
                { q: t('faq.pdf.q1'), a: t('faq.pdf.a1') },
                { q: t('faq.pdf.q2'), a: t('faq.pdf.a2') },
                { q: t('faq.pdf.q3'), a: t('faq.pdf.a3') },
                { q: t('faq.pdf.q4'), a: t('faq.pdf.a4') },
                { q: t('faq.pdf.q5'), a: t('faq.pdf.a5') },
            ]
        },
        {
            category: t('faq.pdf.cat2'),
            items: [
                { q: t('faq.pdf.q6'), a: t('faq.pdf.a6') },
                { q: t('faq.pdf.q7'), a: t('faq.pdf.a7') },
                { q: t('faq.pdf.q15'), a: t('faq.pdf.a15') },
            ]
        },
        {
            category: t('faq.pdf.cat3'),
            items: [
                { q: t('faq.pdf.q8'), a: t('faq.pdf.a8') },
                { q: t('faq.pdf.q9'), a: t('faq.pdf.a9') },
                { q: t('faq.pdf.q10'), a: t('faq.pdf.a10') },
                { q: t('faq.pdf.q11'), a: t('faq.pdf.a11') },
                { q: t('faq.pdf.q12'), a: t('faq.pdf.a12') },
                { q: t('faq.pdf.q13'), a: t('faq.pdf.a13') },
                { q: t('faq.pdf.q18'), a: t('faq.pdf.a18') },
            ]
        },
        {
            category: t('faq.pdf.cat4'),
            items: [
                { q: t('faq.pdf.q14'), a: t('faq.pdf.a14') },
                { q: t('faq.pdf.q16'), a: t('faq.pdf.a16') },
                { q: t('faq.pdf.q17'), a: t('faq.pdf.a17') },
                { q: t('faq.pdf.q19'), a: t('faq.pdf.a19') },
                { q: t('faq.pdf.q20'), a: t('faq.pdf.a20') },
            ]
        }
    ];

    const toggleItem = (idx: number) => {
        setOpenIndex(openIndex === idx ? null : idx);
    };

    return (
        <div className="max-w-4xl mx-auto px-4" key={language}>
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-cyan-100 text-[#00CEC9] mb-4">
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
                            ? 'bg-[#00CEC9] text-white shadow-lg shadow-cyan-500/30 ring-2 ring-cyan-200 ring-offset-2'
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
                                <span className={`flex-shrink-0 font-bold text-lg ${openIndex === idx ? 'text-[#00CEC9]' : 'text-slate-400'}`}>
                                    Q.
                                </span>
                                <span className={`text-base md:text-lg font-bold transition-colors ${openIndex === idx ? 'text-[#00CEC9]' : 'text-slate-900'}`}>
                                    {item.q}
                                </span>
                            </div>
                            {openIndex === idx ? <Icon icon="solar:alt-arrow-up-bold" className="text-[#00CEC9] shrink-0 mt-1" width="20" /> : <Icon icon="solar:alt-arrow-down-bold" className="text-slate-400 shrink-0 mt-1" width="20" />}
                        </button>
                        <div
                            className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            <div className="px-6 pb-6 pl-14 pr-8">
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-slate-600 leading-relaxed text-sm md:text-base whitespace-pre-line">
                                    <span className="font-bold text-[#00CEC9] mr-2">A.</span>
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

export const LivePdfPage: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="w-full bg-white selection:bg-cyan-100 selection:text-cyan-900 overflow-x-hidden">

            {/* BENTO GRID SECTION */}
            <section className="bg-[#f5f5f7] pt-6 pb-10 md:pt-8 md:pb-12 relative overflow-hidden">
                <style>{`
                    @keyframes scan-anim {
                        0% { top: 0%; }
                        50% { top: 85%; }
                        100% { top: 0%; }
                    }
                    @keyframes sign-draw {
                        to { stroke-dashoffset: 0; }
                    }
                    @keyframes bar-shrink {
                        0% { height: 85%; }
                        100% { height: 25%; }
                    }
                    @keyframes float-up {
                        0%, 100% { transform: translateY(0px); }
                        50% { transform: translateY(-6px); }
                    }
                    .bento-card { transition: all 0.3s cubic-bezier(0.4,0,0.2,1); }
                    .bento-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.08); }
                    .scan-line { animation: scan-anim 2s infinite linear; animation-play-state: paused; }
                    .group:hover .scan-line { animation-play-state: running; }
                    .sig-path { stroke-dasharray: 120; stroke-dashoffset: 120; transition: stroke-dashoffset 0s; }
                    .group:hover .sig-path { animation: sign-draw 1.2s ease-in-out forwards; }
                    .compress-bar-after { height: 85%; }
                    .group:hover .compress-bar-after { animation: bar-shrink 0.8s ease-out forwards; }
                    .float-badge { animation: float-up 2.5s ease-in-out infinite; }
                    .float-badge:nth-child(2) { animation-delay: 0.4s; }
                    .float-badge:nth-child(3) { animation-delay: 0.8s; }
                `}</style>
                <div className="max-w-[1440px] mx-auto px-6 relative z-10">

                    <div className="grid grid-cols-2 md:grid-cols-12 gap-4 auto-rows-[minmax(150px,auto)] items-stretch">

                        {/* [ROW 1] */}
                        {/* 1. PDF 병합 */}
                        <Link to="/live-pdf/app?tool=merge" className="bento-card col-span-1 md:col-span-3 bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex flex-col justify-between group cursor-pointer overflow-hidden relative">
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-11 h-11 rounded-xl bg-cyan-50 flex items-center justify-center text-[#00CEC9] group-hover:scale-110 transition-transform duration-300">
                                        <Icon icon="solar:file-check-bold" width="22" />
                                    </div>
                                    <h3 className="text-lg font-black text-slate-800 leading-tight tracking-tight">{t('pdf.bento.merge')}</h3>
                                </div>
                                <p className="text-slate-500 text-xs font-semibold leading-relaxed">{t('pdf.bento_merge_desc')}</p>
                            </div>
                            {/* Visual: Merging file cards */}
                            <div className="relative h-16 w-full flex items-center justify-center mt-3">
                                <div className="absolute left-[18%] w-9 h-12 bg-cyan-50 border border-cyan-200 rounded-lg flex items-center justify-center shadow-sm group-hover:translate-x-4 group-hover:rotate-6 transition-all duration-500 z-10">
                                    <Icon icon="solar:document-bold" className="text-cyan-400" width="14" />
                                </div>
                                <div className="absolute right-[18%] w-9 h-12 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center shadow-sm group-hover:-translate-x-4 group-hover:-rotate-6 transition-all duration-500 z-10">
                                    <Icon icon="solar:document-bold" className="text-slate-300" width="14" />
                                </div>
                                <div className="w-8 h-8 rounded-full bg-[#00CEC9] text-white flex items-center justify-center shadow-lg scale-0 group-hover:scale-100 transition-all duration-500 z-20">
                                    <Icon icon="solar:add-bold" width="14" />
                                </div>
                            </div>
                            <p className="text-[#00CEC9] text-[10px] font-black uppercase tracking-widest mt-2 relative z-10">{t('pdf.bento.fast_merge')} →</p>
                        </Link>

                        {/* 2. 오피스 PDF 변환 */}
                        <Link to="/live-pdf/app?tool=convert&sub=wordToPdf" className="bento-card col-span-1 md:col-span-2 bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex flex-col justify-between group cursor-pointer overflow-hidden">
                            <div>
                                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 mb-3 group-hover:scale-110 transition-transform duration-300">
                                    <Icon icon="solar:clapperboard-edit-bold" width="22" />
                                </div>
                                <h3 className="text-base font-black text-slate-800 leading-tight mb-1">{t('pdf.bento.office_to_pdf')}</h3>
                                <p className="text-slate-400 text-[11px] font-semibold leading-snug">{t('pdf.bento_office_sub')}</p>
                            </div>
                            {/* Visual: Format badges floating */}
                            <div className="flex gap-1.5 mt-3">
                                <span className="float-badge px-2 py-1 bg-blue-50 text-blue-600 text-[9px] font-black rounded-md border border-blue-100">DOCX</span>
                                <span className="float-badge px-2 py-1 bg-green-50 text-green-600 text-[9px] font-black rounded-md border border-green-100">XLSX</span>
                                <span className="float-badge px-2 py-1 bg-orange-50 text-orange-600 text-[9px] font-black rounded-md border border-orange-100">PPTX</span>
                            </div>
                        </Link>

                        {/* 3. PDF 분할 */}
                        <Link to="/live-pdf/app?tool=split" className="bento-card col-span-2 md:col-span-4 bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex items-center justify-between group cursor-pointer overflow-hidden">
                            <div className="flex-1 max-w-[58%]">
                                <h3 className="text-lg font-black text-slate-800 mb-2">{t('pdf.bento.split')}</h3>
                                <p className="text-slate-500 text-xs font-semibold leading-relaxed mb-3">{t('pdf.bento_split_desc')}</p>
                                <span className="text-[#00CEC9] text-[10px] font-black uppercase tracking-widest">{t('pdf.bento.precision_split')} →</span>
                            </div>
                            {/* Visual: Splitting document cards */}
                            <div className="relative w-28 h-20 flex items-center justify-center flex-shrink-0">
                                <div className="w-9 h-12 bg-slate-100 border border-slate-200 rounded-lg absolute left-1 top-4 shadow-sm rotate-[-14deg] group-hover:translate-x-[-10px] group-hover:rotate-[-20deg] transition-all duration-500 flex items-center justify-center">
                                    <span className="text-[8px] font-black text-slate-400">P.1</span>
                                </div>
                                <div className="w-9 h-12 bg-white border-2 border-[#00CEC9] rounded-lg z-10 shadow-md flex items-center justify-center ring-2 ring-cyan-100">
                                    <span className="text-[8px] font-black text-cyan-500">P.2</span>
                                </div>
                                <div className="w-9 h-12 bg-slate-100 border border-slate-200 rounded-lg absolute right-1 top-4 shadow-sm rotate-[14deg] group-hover:translate-x-[10px] group-hover:rotate-[20deg] transition-all duration-500 flex items-center justify-center">
                                    <span className="text-[8px] font-black text-slate-400">P.3</span>
                                </div>
                            </div>
                        </Link>

                        {/* 4. PDF 압축 */}
                        <Link to="/live-pdf/app?tool=compress" className="bento-card col-span-1 md:col-span-3 bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex flex-col justify-between group cursor-pointer overflow-hidden">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-base font-black text-slate-800 uppercase tracking-tight">{t('pdf.bento.compress')}</h3>
                                    <p className="text-slate-400 text-[11px] font-semibold mt-1">{t('pdf.bento_compress_sub')}</p>
                                </div>
                                <span className="px-2 py-0.5 bg-rose-50 text-rose-500 text-[10px] font-black rounded-full border border-rose-100">-75%</span>
                            </div>
                            {/* Visual: Animated compress bars */}
                            <div className="flex items-end gap-2 h-16 mt-3 px-1">
                                <div className="flex-1 flex flex-col justify-end h-full">
                                    <div className="text-[8px] font-black text-slate-400 text-center mb-1">{t('pdf.bento_before')}</div>
                                    <div className="w-full bg-slate-100 rounded-md overflow-hidden" style={{ height: '75%' }}>
                                        <div className="w-full h-full bg-gradient-to-t from-slate-300 to-slate-200 rounded-md"></div>
                                    </div>
                                </div>
                                <div className="flex-shrink-0 flex items-center pb-4 text-slate-300">
                                    <Icon icon="solar:arrow-right-linear" width="14" className="group-hover:text-[#00CEC9] transition-colors" />
                                </div>
                                <div className="flex-1 flex flex-col justify-end h-full">
                                    <div className="text-[8px] font-black text-cyan-500 text-center mb-1">{t('pdf.bento_after')}</div>
                                    <div className="w-full bg-slate-100 rounded-md overflow-hidden" style={{ height: '75%' }}>
                                        <div className="compress-bar-after w-full bg-gradient-to-t from-[#00CEC9] to-teal-300 rounded-md shadow-[0_0_8px_rgba(0,206,201,0.4)]"></div>
                                    </div>
                                </div>
                            </div>
                        </Link>

                        {/* [ROW 2: MIDDLE] */}
                        {/* 5. PDF 역변환 컬럼 */}
                        <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
                            <Link to="/live-pdf/app?tool=convert&sub=pdfToWord" className="bento-card bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex-1 group cursor-pointer flex flex-col justify-center relative overflow-hidden">
                                <div className="relative z-10">
                                    <p className="text-[10px] font-black text-cyan-600 uppercase tracking-widest mb-1">{t('pdf.bento.reverse')}</p>
                                    <h3 className="text-base font-black text-slate-800 leading-tight">{t('pdf.bento_pdf_to_word')}</h3>
                                </div>
                                <Icon icon="solar:file-right-bold" className="absolute right-2 bottom-2 text-slate-100 group-hover:text-cyan-50 transition-colors" width="56" />
                            </Link>
                            <Link to="/live-pdf/app?tool=convert&sub=wordToPdf" className="bento-card bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex-1 group cursor-pointer flex flex-col justify-center relative overflow-hidden">
                                <div className="relative z-10">
                                    <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1">Office → PDF</p>
                                    <h3 className="text-base font-black text-slate-800 leading-tight">{t('pdf.bento_office_convert')}</h3>
                                </div>
                                <Icon icon="solar:file-left-bold" className="absolute right-2 bottom-2 text-slate-100 group-hover:text-amber-50 transition-colors" width="56" />
                            </Link>
                        </div>

                        {/* 6. Center Hero Card */}
                        <div className="bento-card col-span-2 md:col-span-8 bg-white rounded-[2.5rem] p-2 shadow-xl shadow-slate-200/60 border border-white/80 relative overflow-hidden group cursor-pointer">
                            {/* Background glow blob */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gradient-to-tr from-cyan-200 to-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 group-hover:scale-125 transition-transform duration-700 pointer-events-none"></div>

                            <div className="relative z-10 w-full h-full rounded-[2.3rem] overflow-hidden flex flex-col items-center justify-center text-center p-7 md:p-9">
                                {/* Glowing play button */}
                                <div className="relative mb-4">
                                    <div className="absolute inset-0 rounded-[1.5rem] bg-cyan-400 blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-500 scale-110"></div>
                                    <div className="relative w-14 h-14 rounded-[1.5rem] bg-gradient-to-br from-[#00CEC9] to-teal-500 flex items-center justify-center text-white shadow-2xl shadow-cyan-500/30 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                                        <Icon icon="solar:play-circle-bold" width="30" />
                                    </div>
                                </div>

                                <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-3 tracking-tighter leading-tight">{t('pdf.start_btn')}</h3>

                                {/* Stat badges */}
                                <div className="flex gap-2 mb-4 flex-wrap justify-center">
                                    <span className="px-2.5 py-1 bg-cyan-50 text-cyan-700 text-[11px] font-black rounded-full border border-cyan-100">🔒 {t('pdf.bento_pill_local')}</span>
                                    <span className="px-2.5 py-1 bg-slate-50 text-slate-600 text-[11px] font-black rounded-full border border-slate-100">⚡ {t('pdf.bento_pill_noserver')}</span>
                                    <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-[11px] font-black rounded-full border border-emerald-100">✓ {t('pdf.bento_pill_instant')}</span>
                                </div>

                                <p className="text-slate-500 text-xs md:text-sm mb-5 font-medium max-w-md leading-relaxed">{t('pdf.security_promise')}</p>

                                <Link to="/live-pdf/app">
                                    <Button size="lg" className="!bg-slate-900 !text-white px-10 py-3.5 text-base font-black rounded-[1.2rem] gap-3 shadow-2xl hover:scale-105 hover:!bg-[#0B1F3A] transition-all duration-300">
                                        {t('common.launch_app')} <Icon icon="solar:arrow-right-bold" width="18" />
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* 7. PDF 편집 컬럼 */}
                        <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
                            <Link to="/live-pdf/app?tool=edit" className="bento-card bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex-1 group cursor-pointer flex flex-col justify-between relative overflow-hidden">
                                <div className="flex justify-between items-start">
                                    <Icon icon="solar:pen-new-square-bold" width="24" className="text-[#00CEC9] group-hover:rotate-12 transition-transform duration-300" />
                                    <span className="px-1.5 py-0.5 bg-cyan-50 text-cyan-500 text-[8px] font-black rounded-md uppercase tracking-wider">Editor</span>
                                </div>
                                {/* Animated highlight lines */}
                                <div className="space-y-1.5 mt-2">
                                    <div className="h-2 w-16 bg-slate-100 rounded-sm"></div>
                                    <div className="h-2 w-20 bg-slate-50 rounded-sm relative overflow-hidden">
                                        <div className="absolute inset-0 bg-cyan-300/60 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out rounded-sm"></div>
                                    </div>
                                    <div className="h-2 w-12 bg-slate-100 rounded-sm"></div>
                                </div>
                                <h3 className="text-base font-black text-slate-800 uppercase mt-2">{t('pdf.bento_edit_label')}</h3>
                            </Link>
                            <Link to="/live-pdf/app?tool=edit" className="bento-card bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex-1 group cursor-pointer flex flex-col justify-between overflow-hidden">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Text &amp; Shape</div>
                                <div>
                                    <h3 className="text-base font-black text-slate-800 uppercase">{t('pdf.bento.edit')}</h3>
                                    <div className="h-[3px] w-full bg-gradient-to-r from-[#00CEC9] to-teal-300 mt-2 rounded-full shadow-[0_0_8px_rgba(0,206,201,0.5)] group-hover:shadow-[0_0_14px_rgba(0,206,201,0.7)] transition-all duration-300"></div>
                                </div>
                            </Link>
                        </div>

                        {/* [ROW 3: BOTTOM] */}
                        {/* 8. JPG를 PDF로 */}
                        <Link to="/live-pdf/app?tool=convert&sub=jpgToPdf" className="bento-card col-span-1 md:col-span-3 bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex flex-col justify-between group cursor-pointer overflow-hidden">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500 group-hover:scale-110 transition-transform duration-300">
                                    <Icon icon="solar:gallery-bold" width="22" />
                                </div>
                                <div>
                                    <h3 className="text-base font-black text-slate-800 tracking-tight">{t('pdf.bento.jpg_to_pdf')}</h3>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">{t('pdf.bento.image_convert')}</p>
                                </div>
                            </div>
                            {/* Visual: Image → PDF animation */}
                            <div className="relative h-14 w-full flex items-center justify-center mt-2">
                                <div className="w-10 h-10 bg-rose-500 text-white rounded-lg flex items-center justify-center absolute left-[22%] shadow-md group-hover:rotate-6 group-hover:-translate-x-2 transition-all duration-500">
                                    <Icon icon="solar:gallery-bold" width="18" />
                                </div>
                                <Icon icon="solar:arrow-right-bold" className="text-slate-300 group-hover:text-rose-400 transition-colors z-10" width="16" />
                                <div className="w-10 h-14 bg-red-50 border-2 border-red-200 rounded-lg flex items-center justify-center absolute right-[22%] shadow-md group-hover:-rotate-6 group-hover:translate-x-2 transition-all duration-500">
                                    <span className="text-[10px] font-black text-red-500">PDF</span>
                                </div>
                            </div>
                        </Link>

                        {/* 9. 서명 */}
                        <Link to="/live-pdf/app?tool=edit" className="bento-card col-span-1 md:col-span-2 bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex flex-col items-center justify-between text-center group cursor-pointer overflow-hidden">
                            <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform duration-300">
                                <Icon icon="solar:user-speak-bold" width="22" />
                            </div>
                            <p className="text-base font-black text-slate-800">{t('pdf.bento.sign')}</p>
                            {/* Visual: Signature SVG path drawing */}
                            <svg width="70" height="22" viewBox="0 0 70 22" className="overflow-visible">
                                <path className="sig-path" d="M5,17 Q18,6 28,14 Q38,22 48,8 Q56,0 65,12" fill="none" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" />
                            </svg>
                        </Link>

                        {/* 10. 보안 */}
                        <Link to="/live-pdf/app?tool=edit" className="bento-card col-span-1 md:col-span-2 bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex flex-col items-center justify-between text-center group cursor-pointer overflow-hidden">
                            <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform duration-300">
                                <Icon icon="solar:shield-keyhole-bold" width="22" />
                            </div>
                            <p className="text-base font-black text-slate-800">{t('pdf.bento.security')}</p>
                            {/* Visual: Lock badge */}
                            <div className="flex gap-1.5">
                                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[9px] font-black rounded-md border border-emerald-100 group-hover:scale-105 transition-transform">AES-256</span>
                                <span className="px-2 py-0.5 bg-slate-50 text-slate-500 text-[9px] font-black rounded-md border border-slate-100 group-hover:scale-105 transition-transform">LOCAL</span>
                            </div>
                        </Link>

                        {/* 11. OCR */}
                        <Link to="/live-pdf/app?tool=edit" className="bento-card col-span-1 md:col-span-2 bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex flex-col items-center justify-between text-center group cursor-pointer overflow-hidden">
                            <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform duration-300">
                                <Icon icon="solar:scanner-bold" width="22" />
                            </div>
                            <p className="text-base font-black text-slate-800">{t('pdf.bento.ocr')}</p>
                            {/* Visual: Scanner animation */}
                            <div className="w-14 h-8 border-2 border-indigo-100 bg-indigo-50/50 rounded-md relative overflow-hidden flex items-center justify-center">
                                <span className="text-[9px] font-black text-indigo-300 tracking-wider">TEXT</span>
                                <div className="scan-line absolute left-0 right-0 h-[2px] bg-indigo-500 shadow-[0_0_6px_#6366F1]" style={{ top: '0%' }}></div>
                            </div>
                        </Link>

                        {/* 12. 워터마크 */}
                        <Link to="/live-pdf/app?tool=watermark" className="bento-card col-span-1 md:col-span-3 bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 flex flex-col justify-between items-center text-center group cursor-pointer overflow-hidden relative">
                            <div className="w-11 h-11 rounded-xl bg-violet-50 flex items-center justify-center text-violet-500 group-hover:scale-110 transition-transform duration-300">
                                <Icon icon="solar:waterdrops-bold" width="22" />
                            </div>
                            <h3 className="text-base font-black text-slate-800 uppercase tracking-tight">{t('pdf.bento.watermark')}</h3>
                            <p className="text-[10px] font-semibold text-slate-400">{t('pdf.bento_watermark_sub')}</p>
                            {/* Visual: Watermark text overlay */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                                <span className="text-slate-900 font-black text-3xl tracking-widest uppercase rotate-[20deg] opacity-[0.04] group-hover:opacity-[0.09] transition-opacity duration-500">EZUP</span>
                            </div>
                        </Link>

                    </div>
                </div>
            </section>

            <TechMarquee />

            {/* 3. Workflow Steps */}
            <section className="bg-white py-16 md:py-32">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="order-2 lg:order-1 relative">
                            <div className="bg-slate-900 rounded-[2.5rem] p-4 shadow-2xl shadow-slate-300/50 border border-slate-700 relative z-10 overflow-hidden">
                                <img
                                    src="/img/pdf_hero.jpg"
                                    alt="BKSOFT PDF Studio"
                                    className="rounded-2xl w-full h-auto block object-contain"
                                    style={{ maxHeight: '420px', objectFit: 'contain' }}
                                />
                            </div>
                            {/* Decorative accent */}
                            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-cyan-100 rounded-full blur-2xl opacity-60 pointer-events-none z-0"></div>
                            <div className="absolute -top-4 -left-4 w-24 h-24 bg-teal-50 rounded-full blur-xl opacity-50 pointer-events-none z-0"></div>
                        </div>
                        <div className="order-1 lg:order-2 space-y-8 text-left">
                            <h2 className="text-3xl font-bold text-slate-900 leading-tight">{t('pdf.flow_title')}</h2>
                            <div className="space-y-6">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex gap-5 group">
                                        <div className="w-10 h-10 rounded-full bg-[#00CEC9] text-white flex items-center justify-center font-bold shrink-0 shadow-lg shadow-teal-200">{i}</div>
                                        <p className="text-slate-600 leading-relaxed text-base md:text-lg font-medium">{t(`pdf.flow_${i}`)}</p>
                                    </div>
                                ))}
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
                        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#00CEC9]/10 rounded-full blur-3xl pointer-events-none group-hover/spec:scale-125 transition-transform duration-700"></div>
                        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>

                        {/* Title and Badge */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-700/40">
                            <div>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00CEC9]/10 border border-[#00CEC9]/20 text-[#00CEC9] text-xs font-black uppercase tracking-wider mb-2">
                                    <Icon icon="solar:settings-bold" className="animate-spin-slow" width="14" />
                                    ENGINE SPECS
                                </span>
                                <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">{t('pdf.detail_title')}</h3>
                            </div>
                            <div className="flex gap-2">
                                <span className="px-3 py-1.5 bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-black rounded-xl">AES-256 SECURE ENGINE</span>
                                <span className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black rounded-xl">ACTIVE STATUS</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                            {/* Core Specs List (5/12 width) */}
                            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                                <div className="bg-slate-800/30 border border-slate-700/20 rounded-[2rem] p-5 hover:border-[#00CEC9]/40 transition-colors duration-300 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#00CEC9]/10 flex items-center justify-center shrink-0 text-cyan-400">
                                        <Icon icon="solar:lock-keyhole-bold" width="24" />
                                    </div>
                                    <div>
                                        <div className="text-lg font-black text-slate-100 mb-0.5">AES-256 Bit</div>
                                        <p className="text-slate-400 text-xs">{t('pdf.spec_aes_desc')}</p>
                                    </div>
                                </div>

                                <div className="bg-slate-800/30 border border-slate-700/20 rounded-[2rem] p-5 hover:border-[#00CEC9]/40 transition-colors duration-300 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#00CEC9]/10 flex items-center justify-center shrink-0 text-cyan-400">
                                        <Icon icon="solar:server-square-bold" width="24" />
                                    </div>
                                    <div>
                                        <div className="text-lg font-black text-slate-100 mb-0.5">0% Zero Storage</div>
                                        <p className="text-slate-400 text-xs">{t('pdf.spec_zero_desc')}</p>
                                    </div>
                                </div>

                                <div className="bg-slate-800/30 border border-slate-700/20 rounded-[2rem] p-5 hover:border-[#00CEC9]/40 transition-colors duration-300 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#00CEC9]/10 flex items-center justify-center shrink-0 text-cyan-400">
                                        <Icon icon="solar:settings-bold" width="24" />
                                    </div>
                                    <div>
                                        <div className="text-lg font-black text-slate-100 mb-0.5">All-in-One Utility</div>
                                        <p className="text-slate-400 text-xs">Merge / Split / Compress / PDF-A</p>
                                    </div>
                                </div>
                            </div>

                            {/* Detailed Rich Explanations (7/12 width) */}
                            <div className="lg:col-span-7 relative bg-slate-950/40 border border-slate-800 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between">
                                <div className="absolute top-5 right-5 flex items-center gap-1.5 opacity-30">
                                    <Icon icon="solar:file-text-bold" className="text-slate-400" width="16" />
                                    <span className="text-xs font-mono text-slate-400">ARCH OVERVIEW</span>
                                </div>
                                <div className="flex-1 flex flex-col justify-center">
                                    <p className="text-slate-300 text-sm md:text-base leading-[1.8] whitespace-pre-line font-medium tracking-wide">
                                        {t('pdf.detail_desc')}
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
            <section className="relative py-16 md:py-20 overflow-hidden bg-[#00CEC9] isolate">
                <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-6 drop-shadow-xl">{t('pdf.cta_title')}</h2>
                    <p className="text-teal-50 mb-10 text-lg font-medium drop-shadow-md">{t('pdf.cta_desc')}</p>
                    <Link to="/live-pdf/app">
                        <Button size="lg" className="relative !bg-white !text-[#00CEC9] hover:!bg-slate-50 border-none px-12 py-5 text-xl font-bold rounded-2xl shadow-xl transition-all transform group-hover:scale-[1.02]">
                            {t('pdf.cta_btn')}
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export const LivePdfApp: React.FC = () => {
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
                    src={`/pdf_studio/index.html?lang=${language}`}
                    title="Live PDF Tool"
                    className="absolute top-0 left-0 border-0"
                    style={{
                        width: '111.11%',
                        height: '111.11%',
                        transform: 'scale(0.9)',
                        transformOrigin: 'top left'
                    }}
                    allowFullScreen
                />
            </div>
        </div>
    );
};
