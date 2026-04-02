
import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { Button } from '../components/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { ASSETS } from '../constants';

export const CatchNotesPage: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="w-full bg-[#0F0F12] text-white selection:bg-[#FF6B4A]/30 selection:text-white overflow-x-hidden font-outfit">
            
            {/* 1. Hero Section - Premium Dark Mode */}
            <section className="relative pt-32 pb-24 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-b from-[#FF6B4A]/10 via-[#AB47BC]/5 to-transparent blur-[120px] pointer-events-none opacity-60"></div>
                
                <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-12 animate-fade-in">
                        <span className="flex h-2 w-2 rounded-full bg-[#FF6B4A] animate-pulse"></span>
                        <span className="text-xs font-black tracking-widest uppercase text-slate-400">Grand Launch v1.0</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-8 animate-fade-in-up">
                        {t('catch_notes.title')}<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B4A] to-[#AB47BC] italic">
                            The Private Cloud Note
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-400 font-medium max-w-2xl mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        {t('catch_notes.desc')}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 mb-24 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <Button size="lg" className="!bg-[#FF6B4A] !text-white px-12 py-5 text-xl font-black rounded-2xl shadow-2xl shadow-[#FF6B4A]/20 hover:scale-105 transition-transform border-none">
                            {t('catch_notes.download_btn')}
                        </Button>
                        <Button size="lg" variant="outline" className="px-12 py-5 text-xl font-black rounded-2xl border-white/10 text-white hover:bg-white/5 backdrop-blur-md">
                            Watch Demo
                        </Button>
                    </div>

                    {/* Dashboard Preview - Bento Fragmented Style */}
                    <div className="relative w-full max-w-5xl group animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Pro Editor Mockup */}
                            <div className="md:col-span-2 h-[450px] relative rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl overflow-hidden p-8 shadow-2xl group/sub">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B4A] opacity-5 rounded-full blur-[80px]"></div>
                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="flex justify-between items-center mb-10">
                                        <div className="px-5 py-2 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase text-slate-400 tracking-widest">Editor Logic</div>
                                        <div className="flex gap-2">
                                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                        </div>
                                    </div>
                                    <div className="flex-1 space-y-6">
                                        <div className="h-8 w-2/3 bg-white/10 rounded-full"></div>
                                        <div className="h-4 w-full bg-white/5 rounded-full"></div>
                                        <div className="h-4 w-5/6 bg-white/5 rounded-full"></div>
                                        <div className="pt-8 grid grid-cols-4 gap-4">
                                            {[...Array(8)].map((_, i) => (
                                                <div key={i} className="aspect-square rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-slate-500 group-hover/sub:text-[#FF6B4A] transition-colors">
                                                    <Icon icon="solar:sticker-smile-square-bold" width="20" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute bottom-0 right-0 w-1/2 h-1 bg-gradient-to-r from-transparent via-[#FF6B4A] to-transparent"></div>
                            </div>

                            {/* Mobile Tool Mockup */}
                            <div className="h-[450px] relative rounded-[40px] border border-white/10 bg-[#121215] overflow-hidden p-8 flex flex-col justify-between group/tool">
                                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:15px_15px]" />
                                <div className="relative z-10">
                                    <Icon icon="solar:smartphone-2-bold" width="40" className="text-[#AB47BC] mb-6 group-hover/tool:scale-110 transition-transform" />
                                    <h4 className="text-xl font-black mb-2 uppercase tracking-tighter italic">Mobile Pro</h4>
                                    <p className="text-slate-500 text-xs font-bold leading-relaxed tracking-wider">Engineered for iOS & Android systems with high-speed indexing.</p>
                                </div>
                                <div className="relative z-10 w-full aspect-square rounded-full border-2 border-dashed border-[#AB47BC]/20 flex items-center justify-center">
                                    <div className="w-24 h-24 rounded-3xl bg-[#AB47BC]/10 flex items-center justify-center text-[#AB47BC] shadow-3xl shadow-[#AB47BC]/20">
                                        <Icon icon="solar:verified-check-bold" width="40" />
                                    </div>
                                    <div className="absolute inset-0 animate-spin-slow opacity-20 border-t-2 border-[#AB47BC] rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Feature Grid - 3x2 Grid */}
            <section className="py-32 bg-[#0A0A0C]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="mb-20 text-center">
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">{t('catch_notes.feat_title')}</h2>
                        <p className="text-slate-500 text-lg">{t('catch_notes.feat_subtitle')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { id: 1, icon: "solar:pen-new-square-bold", title: t('catch_notes.feat_1'), desc: t('catch_notes.feat_1_desc'), color: "bg-[#FF6B4A]" },
                            { id: 2, icon: "solar:stopwatch-bold", title: t('catch_notes.feat_2'), desc: t('catch_notes.feat_2_desc'), color: "bg-[#AB47BC]" },
                            { id: 3, icon: "solar:magnifer-bold", title: t('catch_notes.feat_3'), desc: t('catch_notes.feat_3_desc'), color: "bg-blue-500" },
                            { id: 4, icon: "solar:checklist-minimalistic-bold", title: t('catch_notes.feat_4'), desc: t('catch_notes.feat_4_desc'), color: "bg-emerald-500" },
                            { id: 5, icon: "solar:shield-keyhole-bold", title: t('catch_notes.feat_5'), desc: t('catch_notes.feat_5_desc'), color: "bg-slate-700" },
                            { id: 6, icon: "logos:google-drive", title: t('catch_notes.feat_6'), desc: t('catch_notes.feat_6_desc'), color: "bg-white/5", customIcon: true },
                        ].map((feat) => (
                            <div key={feat.id} className="group p-10 rounded-[3rem] bg-[#121215] border border-white/5 hover:border-white/15 transition-all duration-500 hover:-translate-y-2">
                                <div className={`w-16 h-16 rounded-2xl ${feat.color} flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 transition-transform`}>
                                   {feat.customIcon ? <Icon icon={feat.icon} width="32" /> : <Icon icon={feat.icon} width="32" className="text-white" />}
                                </div>
                                <h3 className="text-2xl font-black mb-4 group-hover:text-[#FF6B4A] transition-colors">{feat.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Organization Highlight - Filter & Search */}
            <section className="py-32 relative overflow-hidden bg-[#0F0F12]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="order-2 lg:order-1 relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#AB47BC]/20 to-transparent blur-[100px] pointer-events-none"></div>
                            <div className="relative rounded-[40px] bg-gradient-to-b from-white/10 to-transparent p-1 shadow-2xl">
                                <div className="bg-[#121215] rounded-[38px] p-8 md:p-12">
                                    <div className="space-y-6">
                                        <div className="flex gap-4 items-start">
                                            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shrink-0 text-white">
                                                <Icon icon="solar:magnifer-bold" width="20" />
                                            </div>
                                            <div className="bg-white/5 border border-white/10 p-5 rounded-3xl rounded-tl-none max-w-[80%]">
                                                <p className="text-sm font-bold text-white mb-2">Advanced Filtering</p>
                                                <div className="flex flex-wrap gap-2">
                                                   <span className="px-3 py-1 rounded-full bg-[#FF6B4A]/20 text-[#FF6B4A] text-[10px] font-black border border-[#FF6B4A]/30 transition-all cursor-pointer">#Work</span>
                                                   <span className="px-3 py-1 rounded-full bg-blue-400/20 text-blue-400 text-[10px] font-black border border-blue-400/30">#Diary</span>
                                                   <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-400 text-[10px] font-black border border-emerald-400/30">#Idea</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-8 rounded-[32px] bg-white/5 border border-white/10 text-center">
                                            <p className="text-slate-400 text-sm font-medium">Find anything instantly by dates, tags, or media types.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 space-y-8">
                            <div className="inline-block px-5 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-black tracking-widest uppercase">
                                Advanced Search
                            </div>
                            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">
                                Smart<br />
                                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#AB47BC] to-blue-400">Organization</span>
                            </h2>
                            <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
                                {t('catch_notes.feat_3_desc')} 강력한 검색 엔진으로 당신의 소중한 기록을 1초 만에 찾아보세요. 
                            </p>
                            <div className="pt-4 flex flex-col gap-4">
                                {['Date Range Search', 'Tag Based Filtering', 'Media Classification'].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4 group">
                                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-[#AB47BC]/20 transition-colors">
                                            <Icon icon="solar:check-circle-bold" className="text-[#AB47BC]" />
                                        </div>
                                        <span className="font-bold text-slate-300">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Privacy Focus - Secure Wave Animation */}
            <section className="py-32 bg-[#0A0A0C] border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="inline-block px-5 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-black tracking-widest uppercase mb-12">
                        Privacy First
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-12 leading-tight">
                        {t('catch_notes.sync_title')}
                    </h2>
                    <p className="text-slate-400 text-xl max-w-3xl mx-auto mb-20 leading-relaxed">
                        {t('catch_notes.sync_desc')}
                    </p>
                    
                    <div className="relative py-20 bg-gradient-to-b from-white/5 to-transparent rounded-[4rem] border border-white/10 overflow-hidden">
                        <div className="absolute inset-0 z-0">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/5 to-transparent blur-[100px]"></div>
                        </div>
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-32">
                           <div className="flex flex-col items-center gap-4">
                               <div className="w-24 h-24 rounded-3xl bg-slate-900 border border-white/10 flex items-center justify-center shadow-2xl relative overflow-hidden group">
                                   <Icon icon="solar:smartphone-2-bold" width="48" className="text-[#FF6B4A]" />
                                   <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#FF6B4A] to-[#AB47BC]"></div>
                               </div>
                               <span className="text-xs font-black tracking-widest uppercase text-slate-500">CatchNotes App</span>
                           </div>

                           <div className="flex flex-col items-center gap-2">
                               <div className="flex gap-4 mb-4">
                                   {[...Array(5)].map((_, i) => (
                                       <div key={i} className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}></div>
                                   ))}
                               </div>
                               <span className="px-6 py-2 rounded-full bg-white/5 text-blue-400 text-[10px] font-black uppercase tracking-widest border border-white/10">End-to-End Encrypted</span>
                           </div>

                           <div className="flex flex-col items-center gap-4">
                               <div className="w-24 h-24 rounded-3xl bg-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 duration-500">
                                   <Icon icon="logos:google-drive" width="48" />
                               </div>
                               <span className="text-xs font-black tracking-widest uppercase text-slate-500">Google Drive</span>
                           </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Final CTA */}
            <section className="py-40 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF6B4A]/10 to-transparent blur-3xl opacity-30"></div>
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-10">
                        The Future of Notes<br />
                        <span className="text-[#FF6B4A]">Starts Today.</span>
                    </h2>
                    <p className="text-slate-400 text-xl font-medium mb-16 max-w-xl mx-auto">
                        {t('catch_notes.cta_desc')}
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Button size="lg" className="!bg-white !text-black px-16 py-6 rounded-2xl flex items-center gap-4 shadow-2xl hover:-translate-y-2 transition-all">
                            <Icon icon="solar:apple-bold" width="32" />
                            <div className="text-left font-black tracking-tight leading-none">
                                <span className="text-[10px] uppercase font-bold text-slate-400">Download for</span><br />
                                <span className="text-xl">iOS App Store</span>
                            </div>
                        </Button>
                        <Button size="lg" className="!bg-slate-900 border border-white/20 px-16 py-6 rounded-2xl flex items-center gap-4 shadow-2xl hover:-translate-y-2 transition-all">
                            <Icon icon="solar:play-bold" width="32" className="text-white" />
                            <div className="text-left font-black tracking-tight leading-none text-white">
                                <span className="text-[10px] uppercase font-bold text-slate-400">Get it on</span><br />
                                <span className="text-xl">Google Play</span>
                            </div>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Footer Subtle */}
            <footer className="py-12 border-t border-white/5 text-center text-slate-600">
               <p className="text-sm font-bold tracking-widest uppercase">{t('common.copyright')}</p>
            </footer>
        </div>
    );
};
