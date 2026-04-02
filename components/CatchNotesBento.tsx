
import React from 'react';
import { Icon } from '@iconify/react';
import { useLanguage } from '../contexts/LanguageContext';

export const CatchNotesBento: React.FC = () => {
   const { t } = useLanguage();

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-[280px_220px_100px] gap-6 animate-fade-in-up">
            
            <style>
                {`
                @keyframes float-device {
                    0%, 100% { transform: translateY(0) rotate(-3deg); }
                    50% { transform: translateY(-15px) rotate(0deg); }
                }
                @keyframes wave-progress {
                    0% { transform: scaleY(0.4); }
                    50% { transform: scaleY(1); }
                    100% { transform: scaleY(0.4); }
                }
                @keyframes glow-pulse {
                    0%, 100% { opacity: 0.3; transform: scale(1); }
                    50% { opacity: 0.6; transform: scale(1.1); }
                }
                `}
            </style>

            {/* 1. Main Feature Card: The Smart Workspace (2x2) */}
            <div className="col-span-1 md:col-span-2 md:row-span-2 relative overflow-hidden rounded-[3rem] bg-[#0A0A0C] border border-white/10 group shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]">
                {/* Dynamic Background Glows */}
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FF6B4A]/10 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#AB47BC]/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }}></div>
                
                {/* Tech Grid Overlay */}
                <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#fff_1px,transparent_1px)] bg-[size:24px_24px]" />

                <div className="relative z-10 h-full p-10 flex flex-col">
                    <div className="flex flex-col gap-4 mb-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-md">
                            <Icon icon="solar:star-fall-2-bold" className="text-[#FF6B4A]" width="14" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">All-In-One Note Engine</span>
                        </div>
                        <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight italic">
                            Your Life,<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B4A] to-[#AB47BC]">Caught in One.</span>
                        </h3>
                        <p className="text-slate-400 text-lg font-medium max-w-sm leading-relaxed mt-2">
                           {t('catch_notes.desc')}
                        </p>
                    </div>

                    <div className="relative flex-1 flex items-center justify-center mt-4">
                        {/* Device Spotlight */}
                        <div className="absolute w-48 h-72 bg-gradient-to-br from-[#FF6B4A] to-[#AB47BC] opacity-30 blur-[60px] animate-pulse"></div>
                        
                        {/* High-End Phone Mockup */}
                        <div className="relative z-20 group-hover:scale-105 transition-all duration-700 ease-out animate-[float-device_6s_ease-in-out_infinite]">
                            <div className="relative bg-[#050505] rounded-[2.8rem] p-2.5 border-[4px] border-white/10 shadow-2xl overflow-hidden ring-1 ring-white/5">
                                <img src="/img/catch_notes_mobile.png" alt="CatchNotes" className="w-36 md:w-44 h-auto rounded-[2.2rem]" />
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none"></div>
                            </div>
                        </div>

                        {/* Floating Interaction Badges */}
                        <div className="absolute top-10 right-0 md:-right-8 px-5 py-4 rounded-3xl bg-[#1A1A1E]/80 border border-white/10 backdrop-blur-2xl shadow-2xl animate-bounce-slow z-30">
                            <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-full bg-[#FF6B4A]/20 flex items-center justify-center">
                                  <Icon icon="solar:pen-bold" className="text-[#FF6B4A]" width="20" />
                               </div>
                               <div className="flex flex-col">
                                  <span className="text-[10px] font-black text-white">Smart Rich Text</span>
                                  <span className="text-[8px] text-slate-500 font-bold uppercase tracking-tight">V8 Engine</span>
                               </div>
                            </div>
                        </div>
                        <div className="absolute bottom-10 left-0 md:-left-8 px-5 py-4 rounded-3xl bg-[#1A1A1E]/80 border border-white/10 backdrop-blur-2xl shadow-2xl animate-bounce-slow z-30" style={{ animationDelay: '1.5s' }}>
                            <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-full bg-[#AB47BC]/20 flex items-center justify-center">
                                  <Icon icon="solar:sticker-smile-square-bold" className="text-[#AB47BC]" width="20" />
                               </div>
                               <div className="flex flex-col">
                                  <span className="text-[10px] font-black text-white">Emotional Diary</span>
                                  <span className="text-[8px] text-slate-500 font-bold uppercase tracking-tight">AI Analysis</span>
                               </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Cloud Sync (2x1) */}
            <div className="col-span-1 md:col-span-2 md:row-span-1 relative overflow-hidden rounded-[2.5rem] bg-[#0F0F12] border border-white/5 p-10 flex flex-col justify-center group hover:bg-[#141418] transition-all duration-500 shadow-xl">
                <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity"><Icon icon="logos:google-drive" width="140" /></div>
                <div className="flex items-center gap-10 relative z-10">
                    <div className="relative">
                        <div className="absolute -inset-6 bg-blue-500/20 shadow-[0_0_50px_rgba(59,130,246,0.3)] blur-3xl rounded-full animate-pulse"></div>
                        <div className="w-20 h-20 rounded-[24px] bg-white/5 border border-white/10 flex items-center justify-center text-[#4285F4] p-4 shadow-inner relative z-10 group-hover:scale-110 transition-transform"><Icon icon="logos:google-drive" width="48" /></div>
                    </div>
                    <div>
                        <h4 className="text-3xl font-black text-white mb-1 tracking-tight">Your Data, Your Drive</h4>
                        <div className="flex items-center gap-2">
                           <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                           <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">Secure Cloud Sync Enabled</p>
                        </div>
                    </div>
                </div>
                <div className="mt-10 flex gap-2.5">
                   {[...Array(15)].map((_, i) => (
                      <div key={i} className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                         <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 animate-[wave-progress_2s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.15}s` }}></div>
                      </div>
                   ))}
                </div>
            </div>

            {/* 3. Voice (1x1) */}
            <div className="col-span-1 md:row-span-1 relative overflow-hidden rounded-[2.5rem] bg-[#121215] border border-white/5 p-8 flex flex-col justify-between hover:border-[#FF6B4A]/40 transition-all group shadow-lg">
                <div className="flex justify-between items-start">
                    <div className="w-16 h-16 rounded-2xl bg-[#FF6B4A]/10 border border-[#FF6B4A]/20 flex items-center justify-center text-[#FF6B4A] shadow-[0_0_20px_rgba(255,107,74,0.2)] group-hover:scale-110 transition-transform"><Icon icon="solar:soundwave-bold" width="32" className="animate-pulse" /></div>
                    <div className="px-2 py-1 rounded bg-[#FF6B4A]/10 border border-[#FF6B4A]/20 text-[8px] font-black text-[#FF6B4A] tracking-tighter">AI_STT_ACTIVE</div>
                </div>
                <div><p className="text-white font-black text-2xl mb-1 tracking-tight">Voice-to-Text</p><p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Transcription AI v2.0</p></div>
                <div className="h-12 flex items-end gap-1.5 px-1 mt-4">
                   {[8, 12, 6, 14, 10, 16, 7, 11].map((h, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-[#FF6B4A] to-[#AB47BC] rounded-full animate-pulse" style={{ height: `${h * 6}%`, animationDelay: `${i * 0.2}s` }}></div>
                   ))}
                </div>
            </div>

            {/* 4. Search (1x1) */}
            <div className="col-span-1 md:row-span-1 relative overflow-hidden rounded-[2.5rem] bg-[#121215] border border-white/5 p-8 flex flex-col justify-between hover:border-[#AB47BC]/40 transition-all group shadow-lg">
                <div className="flex justify-between items-start">
                    <div className="w-16 h-16 rounded-2xl bg-[#AB47BC]/10 border border-[#AB47BC]/20 flex items-center justify-center text-[#AB47BC] shadow-[0_0_20px_rgba(171,71,188,0.2)] group-hover:rotate-12 transition-transform"><Icon icon="solar:magnifer-bold" width="32" /></div>
                    <div className="px-2 py-1 rounded bg-[#AB47BC]/10 border border-[#AB47BC]/20 text-[8px] font-black text-[#AB47BC] tracking-tighter">INSTANT_INDEX</div>
                </div>
                <div className="mt-4">
                   <div className="w-full h-2.5 bg-white/5 rounded-full mb-3 relative overflow-hidden">
                      <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#AB47BC] to-[#FF6B4A] w-2/3 rounded-full"></div>
                   </div>
                   <p className="text-white font-black text-2xl mb-1 tracking-tight">Smart Search</p>
                   <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Global Indexing</p>
                </div>
            </div>

            {/* 5. Feature Grid (4x1) */}
            <div className="col-span-1 md:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                    { label: "Security", sub: "Face / Fingerprint", icon: "solar:shield-check-bold", color: "text-blue-400" },
                    { label: "Multi-Note", sub: "4 Mode Logic", icon: "solar:widget-2-bold", color: "text-emerald-400" },
                    { label: "Storage", sub: "Auto Backup", icon: "solar:cloud-upload-bold", color: "text-orange-400" },
                    { label: "Performance", sub: "Ultra Stable v1.0", icon: "solar:bolt-circle-bold", color: "text-indigo-400" }
                ].map((item, idx) => (
                   <div key={idx} className="rounded-[2rem] bg-[#0F0F12] border border-white/5 p-7 flex flex-col justify-center gap-5 hover:bg-white/5 hover:border-white/20 transition-all cursor-pointer group shadow-lg">
                      <div className={`w-14 h-14 rounded-[20px] bg-white/5 border border-white/10 flex items-center justify-center ${item.color} group-hover:scale-110 group-hover:rotate-3 transition-all`}><Icon icon={item.icon} width="28" /></div>
                      <div>
                         <p className="text-white font-black text-xl leading-tight mb-1 tracking-tight">{item.label}</p>
                         <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{item.sub}</p>
                      </div>
                   </div>
                ))}
            </div>
        </div>
    );
};
