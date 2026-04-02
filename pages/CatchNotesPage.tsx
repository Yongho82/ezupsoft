
import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { Button } from '../components/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { ASSETS } from '../constants';

export const CatchNotesPage: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="w-full bg-[#0F0F12] text-white selection:bg-[#FF6B4A]/30 selection:text-white overflow-x-hidden font-outfit">
            
            {/* 1. Hero Section - Premium Split Layout */}
            <section className="relative pt-24 pb-12 overflow-hidden bg-[#0F0F12]">
                <div className="absolute top-0 left-1/4 w-[800px] h-[400px] bg-[#FF6B4A]/10 blur-[150px] opacity-40"></div>
                <div className="absolute bottom-0 right-1/4 w-[800px] h-[400px] bg-[#AB47BC]/10 blur-[150px] opacity-40"></div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        
                        {/* Left: App Showcase (Mobile Screenshot) */}
                        <div className="order-2 lg:order-1 flex justify-center lg:justify-start animate-fade-in-up">
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B4A] to-[#AB47BC] rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                                <div className="relative bg-[#0A0A0C] rounded-[2.8rem] p-2 border border-white/10 shadow-2xl overflow-hidden">
                                    <img 
                                        src="/img/catch_notes_mobile.png" 
                                        alt="CatchNotes Mobile" 
                                        className="w-72 md:w-80 h-auto rounded-[2.4rem] border border-white/5" 
                                    />
                                    {/* Floating Tag */}
                                    <div className="absolute top-10 right-[-20px] bg-white text-black text-[10px] font-black px-4 py-2 rounded-full rotate-12 shadow-2xl">
                                        v1.0 STABLE
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Content & Bento Highlights */}
                        <div className="order-1 lg:order-2 space-y-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            <div>
                                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-6">
                                    <Icon icon="solar:star-fall-bold" className="text-[#FF6B4A]" width="14" />
                                    <span className="text-[10px] font-black tracking-widest uppercase text-slate-400">Mobile First Approach</span>
                                </div>
                                <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-[1.05] mb-6">
                                    {t('catch_notes.title')}<br />
                                    <span className="text-3xl md:text-4xl text-slate-500 font-medium tracking-tight mt-2 block">
                                        Private Cloud Memo
                                    </span>
                                </h1>
                                <p className="text-lg text-slate-400 font-medium max-w-xl leading-relaxed">
                                    {t('catch_notes.desc')}
                                </p>
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-wrap gap-4">
                                <Button className="!bg-[#FF6B4A] !text-white px-10 py-5 rounded-2xl font-black text-lg shadow-xl shadow-[#FF6B4A]/20 hover:scale-105 transition-all border-none">
                                    {t('catch_notes.download_btn')}
                                </Button>
                                <Button variant="ghost" className="!text-white !bg-white/5 border border-white/10 px-10 py-5 rounded-2xl font-black text-lg hover:bg-white/10 backdrop-blur-md">
                                    Watch Video
                                </Button>
                            </div>

                            {/* Mini Bento Grid Highlights */}
                            <div className="grid grid-cols-2 gap-4 pt-6">
                                <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-white/10 transition-colors group">
                                    <Icon icon="solar:shield-keyhole-bold-duotone" className="text-[#AB47BC] mb-4" width="28" />
                                    <h4 className="text-sm font-black text-white uppercase tracking-tight">Security First</h4>
                                    <p className="text-[11px] text-slate-500 font-bold uppercase mt-1">FaceID Enabled</p>
                                </div>
                                <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-white/10 transition-colors group">
                                    <Icon icon="logos:google-drive" className="mb-4" width="28" />
                                    <h4 className="text-sm font-black text-white uppercase tracking-tight">Drive Sync</h4>
                                    <p className="text-[11px] text-slate-500 font-bold uppercase mt-1">Encrypted Tunnel</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* 2. The 6 Core Ecosystems */}
            <section className="py-32 bg-[#0A0A0C]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-24">
                        <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">{t('catch_notes.feat_title')}</h2>
                        <p className="text-slate-500 text-lg font-medium">{t('catch_notes.feat_subtitle')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* 1. Smart Note */}
                        <div className="group rounded-[3rem] bg-[#121215] border border-white/5 p-10 hover:bg-[#16161a] transition-all hover:-translate-y-2">
                            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-8 group-hover:scale-110 transition-transform">
                                <Icon icon="solar:pen-new-square-bold" width="32" />
                            </div>
                            <h3 className="text-2xl font-black mb-4">{t('catch_notes.feat_1')}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed mb-6">{t('catch_notes.feat_1_desc')}</p>
                            <div className="flex flex-wrap gap-2">
                                {['Memo', 'Diary', 'Board', 'Scrap'].map(t => <span key={t} className="px-3 py-1 bg-white/5 rounded-lg text-[10px] font-black text-slate-400 uppercase">{t}</span>)}
                            </div>
                        </div>

                        {/* 2. AI Assistant */}
                        <div className="group rounded-[3rem] bg-[#121215] border border-white/5 p-10 hover:bg-[#16161a] transition-all hover:-translate-y-2">
                            <div className="w-14 h-14 rounded-2xl bg-[#FF6B4A]/10 flex items-center justify-center text-[#FF6B4A] mb-8 group-hover:scale-110 transition-transform">
                                <Icon icon="solar:magic-stick-3-bold" width="32" />
                            </div>
                            <h3 className="text-2xl font-black mb-4">{t('catch_notes.feat_2')}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed mb-6">{t('catch_notes.feat_2_desc')}</p>
                            <div className="flex items-center gap-2 text-[#FF6B4A] text-xs font-black uppercase tracking-widest">
                                <span className="flex h-2 w-2 rounded-full bg-[#FF6B4A] animate-pulse"></span>
                                AI Core Active
                            </div>
                        </div>

                        {/* 3. Global Sync */}
                        <div className="group rounded-[3rem] bg-[#121215] border border-white/5 p-10 hover:bg-[#16161a] transition-all hover:-translate-y-2">
                            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-8 group-hover:scale-110 transition-transform">
                                <Icon icon="logos:google-drive" width="32" />
                            </div>
                            <h3 className="text-2xl font-black mb-4">{t('catch_notes.feat_3')}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed mb-6">{t('catch_notes.feat_3_desc')}</p>
                            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                <div className="w-2/3 h-full bg-emerald-500"></div>
                            </div>
                        </div>

                        {/* 4. Routine & Todo */}
                        <div className="group rounded-[3rem] bg-[#121215] border border-white/5 p-10 hover:bg-[#16161a] transition-all hover:-translate-y-2">
                            <div className="w-14 h-14 rounded-2xl bg-[#AB47BC]/10 flex items-center justify-center text-[#AB47BC] mb-8 group-hover:scale-110 transition-transform">
                                <Icon icon="solar:checklist-minimalistic-bold" width="32" />
                            </div>
                            <h3 className="text-2xl font-black mb-4">{t('catch_notes.feat_4')}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed mb-6">{t('catch_notes.feat_4_desc')}</p>
                            <div className="flex gap-1">
                                {[...Array(7)].map((_, i) => <div key={i} className={`w-3 h-3 rounded-full ${i < 5 ? 'bg-[#AB47BC]' : 'bg-white/10'}`}></div>)}
                            </div>
                        </div>

                        {/* 5. Security */}
                        <div className="group rounded-[3rem] bg-[#121215] border border-white/5 p-10 hover:bg-[#16161a] transition-all hover:-translate-y-2">
                            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 mb-8 group-hover:scale-110 transition-transform">
                                <Icon icon="solar:shield-keyhole-bold" width="32" />
                            </div>
                            <h3 className="text-2xl font-black mb-4">{t('catch_notes.feat_5')}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed mb-6">{t('catch_notes.feat_5_desc')}</p>
                            <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-full text-[10px] font-black uppercase inline-block">Secure Tunnel Active</div>
                        </div>

                        {/* 6. Themes & Customization */}
                        <div className="group rounded-[3rem] bg-[#121215] border border-white/5 p-10 hover:bg-[#16161a] transition-all hover:-translate-y-2">
                            <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500 mb-8 group-hover:scale-110 transition-transform">
                                <Icon icon="solar:pallete-2-bold" width="32" />
                            </div>
                            <h3 className="text-2xl font-black mb-4">{t('catch_notes.feat_6')}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed mb-6">{t('catch_notes.feat_6_desc')}</p>
                            <div className="flex -space-x-2">
                                {['bg-[#FF6B4A]', 'bg-[#AB47BC]', 'bg-blue-500', 'bg-emerald-500'].map(c => <div key={c} className={`w-6 h-6 rounded-full border-2 border-[#121215] ${c}`}></div>)}
                            </div>
                        </div>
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
                            <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight">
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
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-12 leading-tight">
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
                    <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[1.1] mb-10">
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
