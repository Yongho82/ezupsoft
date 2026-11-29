import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { getApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { getFunctions, httpsCallable } from 'firebase/functions';

export const PromoEventPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { user: authUser, login: authLogin } = useAuth();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [targetEmail, setTargetEmail] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const executeClaim = async (email: string) => {
    const app = getApp();
    const functions = getFunctions(app, 'asia-northeast3'); // Seoul region
    const claimPromoPremium = httpsCallable(functions, 'claimPromoPremium');
    const apiResponse = await claimPromoPremium() as any;

    if (apiResponse.data && apiResponse.data.success) {
      setTargetEmail(email);
      const rawExpiry = apiResponse.data.expiresAt;
      if (rawExpiry) {
        const expDate = new Date(rawExpiry);
        setExpiryDate(expDate.toLocaleDateString(language === 'zh' ? 'zh-CN' : language, { year: 'numeric', month: 'long', day: 'numeric' }));
      } else {
        setExpiryDate(t('promo.expiry_60days'));
      }
      setStatus('success');
    } else {
      throw new Error(apiResponse.data?.message || t('promo.err_claim_failed'));
    }
  };

  const handleClaim = async (forceSwitchAccount: boolean = false) => {
    setStatus('loading');
    setErrorMsg('');

    try {
      const app = getApp();
      const auth = getAuth(app);

      // 이미 상단에서 로그인되어 있고 계정 변경을 강제하지 않는 경우 -> 팝업 없이 즉시 쿠폰 발급!
      if (auth.currentUser && auth.currentUser.email && !forceSwitchAccount) {
        await executeClaim(auth.currentUser.email);
        return;
      }

      // 비로그인이거나 다른 계정으로 등록을 원하는 경우 -> 팝업 로그인 후 발급
      const provider = new GoogleAuthProvider();
      provider.addScope('profile');
      provider.addScope('email');
      if (forceSwitchAccount) {
        provider.setCustomParameters({ prompt: 'select_account' });
      }

      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      if (!user || !user.email) {
        throw new Error(t('promo.err_no_email'));
      }

      await executeClaim(user.email);
    } catch (error: any) {
      console.error("시크릿 쿠폰 등록 에러:", error);
      let msg = t('promo.err_generic');
      
      if (error.code) {
        if (error.code === 'functions/already-exists' || error.message?.includes('already-exists')) {
          msg = t('promo.err_already_claimed');
        } else if (error.code === 'functions/unauthenticated') {
          msg = t('promo.err_unauthenticated');
        } else {
          msg = error.message || msg;
        }
      } else {
        msg = error.message || msg;
      }
      
      setErrorMsg(msg);
      setStatus('error');
    }
  };

  const handleAppleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    alert(t('promo.alert_ios'));
  };

  return (
    <div 
      className="w-full min-h-[92vh] bg-[#090b14] text-white flex items-center justify-center py-20 px-6 relative overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 40%, rgba(108, 92, 231, 0.18) 0%, rgba(16, 185, 129, 0.05) 45%, transparent 75%),
          linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        backgroundPosition: 'center'
      }}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-28 w-[500px] h-[500px] bg-[#6C5CE7]/15 rounded-full blur-[130px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/4 -right-28 w-[500px] h-[500px] bg-[#00CEC9]/12 rounded-full blur-[130px] pointer-events-none animate-pulse" style={{ animationDuration: '10s' }} />
      
      <div className="max-w-xl w-full flex flex-col items-center gap-10 relative z-10">
        {/* Header Text */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500/20 via-indigo-500/20 to-teal-500/20 border border-purple-500/30 text-purple-300 font-extrabold text-xs uppercase tracking-widest shadow-inner shadow-purple-500/20">
            <Icon icon="solar:ticket-sale-bold" className="text-amber-400" width="16" />
            <span>VIP SECRET COUPON</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight bg-gradient-to-b from-white via-slate-100 to-purple-200 bg-clip-text text-transparent">
            {t('promo.hero_title_1')}<br />{t('promo.hero_title_2')}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            {t('promo.hero_desc_1')}<br />
            {t('promo.hero_desc_2')}
          </p>
        </div>

        {/* Claim Card */}
        <div className="w-full bg-slate-900/70 border border-white/10 rounded-[32px] p-8 sm:p-10 backdrop-blur-2xl relative overflow-hidden shadow-2xl">
          {/* Top glowing strip */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-purple-500 via-indigo-500 to-teal-400" />

          {status === 'idle' && (
            <div className="flex flex-col items-center text-center gap-6 animate-fade-in">
              <div className="space-y-2">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 mb-2">
                  <Icon icon="solar:key-minimalistic-square-3-bold" width="26" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">{t('promo.card_title')}</h2>
                <p className="text-sm text-slate-300 leading-relaxed max-w-sm mx-auto">
                  {t('promo.card_desc')}
                </p>
              </div>

              {authUser ? (
                /* 이미 상단에서 로그인되어 있는 경우 */
                <div className="w-full max-w-md space-y-4">
                  <div className="w-full bg-white/5 border border-purple-500/30 rounded-2xl p-4 flex items-center justify-between text-left">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={authUser.avatar} alt={authUser.name} className="w-10 h-10 rounded-full border-2 border-[#6C5CE7] flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-white font-extrabold text-sm truncate">{authUser.name}</p>
                          <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${authUser.isPremium ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'bg-slate-800 text-slate-400'}`}>
                            {authUser.isPremium ? t('promo.pro_active') : t('auth.free_member')}
                          </span>
                        </div>
                        <p className="text-slate-400 text-xs truncate">{authUser.email}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleClaim(true)} 
                      className="text-xs text-purple-300 hover:text-purple-200 underline font-semibold flex-shrink-0 ml-2 cursor-pointer"
                    >
                      {t('promo.switch_account')}
                    </button>
                  </div>

                  {authUser.isPremium ? (
                    <div className="w-full bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5 text-center space-y-2">
                      <p className="text-emerald-400 font-extrabold text-base">{t('promo.already_pro_title')}</p>
                      <p className="text-slate-300 text-xs">{t('promo.expiry_label')}: {authUser.expiresAt || t('promo.using_60days')}</p>
                      <p className="text-slate-400 text-xs">{t('promo.already_pro_desc')}</p>
                    </div>
                  ) : (
                    <button 
                      onClick={() => handleClaim(false)}
                      className="w-full h-16 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl hover:-translate-y-0.5 text-base sm:text-lg cursor-pointer"
                    >
                      <Icon icon="solar:ticket-sale-bold" width="22" />
                      <span>{t('promo.btn_claim_current')}</span>
                    </button>
                  )}
                </div>
              ) : (
                /* 아직 비로그인 상태인 경우 */
                <button 
                  onClick={() => handleClaim(false)}
                  className="w-full max-w-md h-16 bg-white text-slate-950 hover:bg-slate-100 font-extrabold rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl hover:-translate-y-0.5 text-base sm:text-lg cursor-pointer group"
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google logo" className="w-6 h-6 group-hover:scale-105 transition-transform" />
                  <span>{t('promo.btn_claim_google')}</span>
                </button>
              )}

              {/* Safe Guarantee Notice */}
              <div className="w-full bg-purple-500/10 border border-purple-500/20 rounded-2xl p-5 flex gap-3.5 text-left">
                <Icon icon="solar:shield-check-bold" className="text-purple-400 flex-shrink-0 mt-0.5" width="22" />
                <div className="space-y-1">
                  <p className="text-sm font-black text-purple-300">{t('promo.safe_title')}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {t('promo.safe_desc')}
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/10 w-full my-1" />

              <div className="flex flex-col items-center gap-2.5 w-full max-w-md">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{t('promo.download_label')}</p>
                <a 
                  href={`https://play.google.com/store/apps/details?id=com.bksoft.catchnotes&hl=${language === 'zh' ? 'zh-CN' : language}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full h-13 bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 text-white font-extrabold rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-md hover:-translate-y-0.5 text-sm"
                >
                  <Icon icon="simple-icons:googleplay" className="text-white text-lg" />
                  <span>{t('promo.btn_google_play')}</span>
                </a>
              </div>
            </div>
          )}

          {status === 'loading' && (
            <div className="flex flex-col items-center text-center gap-6 py-8 animate-fade-in">
              <div className="w-16 h-16 border-4 border-slate-700 border-t-purple-500 rounded-full animate-spin" />
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black">{t('promo.loading_title')}</h2>
                <p className="text-sm text-slate-300">
                  {t('promo.loading_desc')}
                </p>
              </div>
            </div>
          )}

          {status === 'success' && (
            <div className="flex flex-col items-center text-center gap-6 animate-fade-in">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/10">
                <Icon icon="solar:verified-check-bold" width="36" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black">{t('promo.success_title')}</h2>
                <p className="text-sm text-slate-300">
                  {t('promo.success_desc')}
                </p>
              </div>
              
              <div className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 text-sm space-y-3 text-left">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">{t('promo.registered_account')}</span>
                  <span className="text-slate-200 font-bold">{targetEmail}</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">{t('promo.benefit_expiry')}</span>
                  <span className="text-purple-300 font-bold">{expiryDate}</span>
                </div>
              </div>

              <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-200 leading-relaxed text-left w-full">
                {t('promo.app_restart_tip')}
              </div>

              <div className="flex gap-3 w-full max-w-md mt-1">
                <a 
                  href={`https://play.google.com/store/apps/details?id=com.bksoft.catchnotes&hl=${language === 'zh' ? 'zh-CN' : language}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold rounded-xl flex items-center justify-center gap-2 text-sm transition-all shadow-lg shadow-purple-500/20"
                >
                  <Icon icon="simple-icons:googleplay" width="18" />
                  <span>{t('promo.btn_open_play')}</span>
                </a>
                <button 
                  onClick={handleAppleClick}
                  className="flex-1 py-3.5 bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 text-slate-300 hover:text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm transition-all"
                >
                  <Icon icon="solar:apple-bold" width="18" />
                  <span>{t('promo.btn_ios_soon')}</span>
                </button>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="flex flex-col items-center text-center gap-6 py-4 animate-fade-in">
              <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl flex items-center justify-center">
                <Icon icon="solar:danger-bold" width="36" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black">{t('promo.error_title')}</h2>
                <p className="text-sm text-red-300 max-w-sm leading-relaxed">
                  {errorMsg}
                </p>
              </div>
              <button 
                onClick={() => handleClaim(false)}
                className="w-full max-w-md h-14 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl font-extrabold text-base transition-all cursor-pointer"
              >
                {t('promo.btn_retry')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

