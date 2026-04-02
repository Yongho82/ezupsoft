
import React from 'react';
import { Icon } from '@iconify/react';
import { useLanguage } from '../contexts/LanguageContext';

export const CatchNotesBento: React.FC = () => {
   const { t } = useLanguage();

   return (
      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-[240px_240px_100px] gap-4 animate-fade-in-up">
         
         {/* 1. Technical Mobile Interface (2x2) */}
         <div className="col-span-1 md:col-span-2 md:row-span-2 relative overflow-hidden rounded-[40px] bg-[#0A0A0C] border border-white/10 group shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B4A]/5 to-[#AB47BC]/5 z-0"></div>
            
            {/* Technical Grid Background */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:30px_30px]" />

            <div className="absolute inset-0 p-10 flex flex-col justify-between z-10">
               <div>
                  <div className="flex items-center gap-3 mb-6">
                     <div className="p-3 rounded-2xl bg-gradient-to-br from-[#FF6B4A] to-[#AB47BC] text-white shadow-lg shadow-[#FF6B4A]/20">
                        <Icon icon="solar:pen-new-square-bold" width="28" />
                     </div>
                     <h3 className="text-3xl font-black text-white tracking-tighter">{t('catch_notes.title')}</h3>
                  </div>
                  <p className="text-slate-400 text-sm font-medium max-w-[280px] leading-relaxed">
                     {t('catch_notes.desc')}
                  </p>
               </div>

               {/* Abstract Mobile UI Mockup */}
               <div className="relative w-full h-48 flex items-center justify-center">
                  <div className="w-32 h-64 bg-[#121215] rounded-[32px] border-4 border-white/5 shadow-2xl relative overflow-hidden flex flex-col p-4 gap-3 transform rotate-[-5deg] group-hover:rotate-0 transition-transform duration-700">
                     <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-2" />
                     <div className="h-4 w-full bg-white/5 rounded-md" />
                     <div className="h-20 w-full bg-gradient-to-br from-[#FF6B4A]/20 to-[#AB47BC]/20 rounded-xl border border-white/5" />
                     <div className="space-y-2">
                        <div className="h-2 w-3/4 bg-white/10 rounded-full" />
                        <div className="h-2 w-1/2 bg-white/10 rounded-full" />
                     </div>
                     <div className="mt-auto flex justify-between">
                        <div className="w-6 h-6 rounded-lg bg-[#FF6B4A]/20" />
                        <div className="w-6 h-6 rounded-lg bg-[#AB47BC]/20" />
                     </div>
                     {/* Scanning Line */}
                     <div className="absolute inset-x-0 h-px bg-[#FF6B4A] animate-[scan-line_3s_linear_infinite] blur-[1px] opacity-30" />
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-0 right-10 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl animate-bounce-slow">
                     <Icon icon="solar:microphone-3-bold" className="text-[#FF6B4A]" width="20" />
                  </div>
                  <div className="absolute bottom-10 left-0 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl animate-bounce-slow" style={{ animationDelay: '1s' }}>
                     <Icon icon="solar:sticker-smiley-bold" className="text-[#AB47BC]" width="20" />
                  </div>
               </div>
            </div>
         </div>

         {/* 2. Cloud Sync Status (2x1) */}
         <div className="col-span-1 md:col-span-2 md:row-span-1 relative overflow-hidden rounded-[32px] bg-[#0c0c0e] border border-white/5 p-8 flex flex-col justify-center group hover:bg-[#111114] transition-all">
            <div className="flex items-center justify-between gap-6">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-[20px] bg-white/5 border border-white/10 flex items-center justify-center text-[#4285F4] group-hover:scale-110 transition-transform">
                     <Icon icon="logos:google-drive" width="32" />
                  </div>
                  <div>
                     <h4 className="text-xl font-black text-white">Your Data, Your Drive</h4>
                     <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">End-to-End Encrypted</p>
                  </div>
               </div>
               <div className="hidden sm:flex flex-col items-end">
                  <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">CONNECTED</span>
               </div>
            </div>
            <div className="mt-6 flex gap-1">
               {[...Array(20)].map((_, i) => (
                  <div key={i} className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                     <div className="h-full bg-blue-500 animate-pulse" style={{ animationDelay: `${i * 0.1}s`, opacity: Math.random() }}></div>
                  </div>
               ))}
            </div>
         </div>

         {/* 3. Smart Search (1x1) */}
         <div className="col-span-1 md:row-span-1 relative overflow-hidden rounded-[32px] bg-[#121215] border border-white/5 p-6 flex flex-col justify-between hover:border-[#AB47BC]/30 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-[#AB47BC] group-hover:rotate-12 transition-transform">
               <Icon icon="solar:magnifer-bold" width="24" />
            </div>
            <div>
               <p className="text-white font-bold text-sm">Smart Filter</p>
               <p className="text-slate-500 text-[10px] font-bold uppercase">Quick Indexing</p>
            </div>
            <div className="absolute -bottom-2 -right-2 opacity-5 group-hover:opacity-10 transition-opacity">
               <Icon icon="solar:magnifer-bold" width="80" className="text-white" />
            </div>
         </div>

         {/* 4. Voice Analytics (1x1) */}
         <div className="col-span-1 md:row-span-1 relative overflow-hidden rounded-[32px] bg-[#121215] border border-white/5 p-6 flex flex-col justify-between hover:border-[#FF6B4A]/30 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-[#FF6B4A]">
               <Icon icon="solar:soundwave-bold" width="24" className="animate-pulse" />
            </div>
            <div className="h-8 flex items-end gap-1">
               {[...Array(8)].map((_, i) => (
                  <div key={i} className="w-full bg-[#FF6B4A]/40 rounded-full" style={{ height: `${Math.random() * 100}%` }}></div>
               ))}
            </div>
            <div>
               <p className="text-white font-bold text-sm">Voice Memo</p>
               <p className="text-slate-500 text-[10px] font-bold uppercase tracking-tight">Audio to Text</p>
            </div>
         </div>

         {/* 5. Bottom Quick Stats (4x1) */}
         <div className="col-span-1 md:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
               { label: "Security", sub: "FaceID", icon: "solar:shield-check-bold", color: "text-blue-400" },
               { label: "Routine", sub: t('home.bento.item_dragdrop'), icon: "solar:checklist-minimalistic-bold", color: "text-emerald-400" },
               { label: "Storage", sub: "Cloud", icon: "solar:cloud-upload-bold", color: "text-orange-400" },
               { label: "Stable", sub: "v1.0", icon: "solar:check-circle-bold", color: "text-indigo-400" }
            ].map((item, idx) => (
               <div key={idx} className="rounded-[24px] bg-[#0c0c0e] border border-white/5 p-4 flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                     <Icon icon={item.icon} width="20" />
                  </div>
                  <div>
                     <p className="text-white font-bold text-xs">{item.label}</p>
                     <p className="text-[10px] text-slate-600 font-bold uppercase tracking-tight">{item.sub}</p>
                  </div>
               </div>
            ))}
         </div>

      </div>
   );
};
