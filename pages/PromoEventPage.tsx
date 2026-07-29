import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { useLanguage } from '../contexts/LanguageContext';
import { getApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { getFunctions, httpsCallable } from 'firebase/functions';

export const PromoEventPage: React.FC = () => {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [userEmail, setUserEmail] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleClaim = async () => {
    setStatus('loading');
    setErrorMsg('');

    try {
      // Get the initialized Firebase app
      const app = getApp();
      const auth = getAuth(app);
      const functions = getFunctions(app, 'asia-northeast3'); // Seoul region

      const provider = new GoogleAuthProvider();
      provider.addScope('profile');
      provider.addScope('email');

      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      if (!user || !user.email) {
        throw new Error("구글 로그인 정보에서 이메일을 읽어올 수 없습니다.");
      }

      const claimPromoPremium = httpsCallable(functions, 'claimPromoPremium');
      const apiResponse = await claimPromoPremium() as any;

      if (apiResponse.data && apiResponse.data.success) {
        setUserEmail(user.email);
        const rawExpiry = apiResponse.data.expiresAt;
        if (rawExpiry) {
          const expDate = new Date(rawExpiry);
          setExpiryDate(`${expDate.getFullYear()}년 ${expDate.getMonth() + 1}월 ${expDate.getDate()}일`);
        } else {
          setExpiryDate("지금으로부터 60일 후");
        }
        setStatus('success');
      } else {
        throw new Error(apiResponse.data?.message || "이벤트 권한 지급 처리에 실패했습니다.");
      }
    } catch (error: any) {
      console.error("이벤트 신청 에러:", error);
      let msg = "이벤트 신청 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
      
      if (error.code) {
        if (error.code === 'functions/already-exists' || error.message?.includes('already-exists')) {
          msg = "이미 본 이벤트에 참여하신 구글 계정입니다. (계정당 1회 참여 가능)";
        } else if (error.code === 'functions/unauthenticated') {
          msg = "구글 인증에 실패하였습니다. 다시 로그인해 주세요.";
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

  return (
    <div 
      className="w-full min-h-[90vh] bg-[#0d0f20] text-white flex items-center justify-center py-20 px-6 relative overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 50%, rgba(108, 92, 231, 0.16) 0%, rgba(59, 130, 246, 0.08) 50%, transparent 80%),
          linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 56px 56px, 56px 56px',
        backgroundPosition: 'center'
      }}
    >
      {/* Soft background glow lights that are actually visible */}
      <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] bg-[#6C5CE7]/12 rounded-full blur-[110px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/4 -right-20 w-[450px] h-[450px] bg-[#3b82f6]/12 rounded-full blur-[110px] pointer-events-none animate-pulse" style={{ animationDuration: '10s' }} />
      <div className="max-w-xl w-full flex flex-col items-center gap-10 relative z-10">
        {/* Header Text */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-rose-500/20 border border-amber-500/30 text-amber-300 font-bold text-sm uppercase tracking-wider">
            <Icon icon="solar:gift-bold" className="animate-bounce" />
            <span>Premium Event</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight bg-gradient-to-r from-white via-white to-purple-300 bg-clip-text text-transparent">
            캐치노트 프리미엄<br />2개월 무료 제공 이벤트
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            다이어리, 루틴, 투두, AI 분석 등 캐치노트 PRO의 모든 프리미엄 혜택을 광고 제한 없이 무제한으로 누려보세요.
          </p>
        </div>

        {/* Claim Card */}
        <div className="w-full bg-slate-900/60 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl relative overflow-hidden shadow-2xl">
          {/* Top colored strip */}
          <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-amber-500 via-purple-500 to-blue-500" />

          {status === 'idle' && (
            <div className="flex flex-col items-center text-center gap-6 animate-fade-in">
              <div className="space-y-3">
                <h2 className="text-3xl font-black">이벤트 간편 신청</h2>
                <p className="text-base text-slate-200 leading-relaxed max-w-sm">
                  구글 계정 연동 시 즉시 2개월 PRO 쿠폰 혜택이 적용됩니다.
                </p>
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-amber-400 font-bold">
                  <Icon icon="solar:calendar-date-bold" />
                  <span>기간: 2026.08.01 ~ 2026.08.30</span>
                </div>
              </div>
              
              <button 
                onClick={handleClaim}
                className="w-full max-w-md h-16 bg-white text-slate-950 hover:bg-slate-100 font-extrabold rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-lg hover:-translate-y-0.5 text-lg"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google logo" className="w-6 h-6" />
                <span>구글 계정 프리미엄 쿠폰 등록하기</span>
              </button>

              {/* Important Subscription Warning Notice */}
              <div className="w-full bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6 flex gap-4 text-left">
                <Icon icon="solar:info-circle-bold" className="text-amber-500 flex-shrink-0 mt-0.5" width="24" />
                <div className="space-y-1">
                  <p className="text-base font-black text-amber-300">정기 결제 구독이 아닙니다!</p>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    본 이벤트는 2개월 체험 만료 시 자동으로 결제되지 않는 안전한 쿠폰 선물 형태이므로 안심하고 연동하셔도 됩니다.
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/10 w-full my-1" />

              <div className="flex flex-col items-center gap-2.5 w-full max-w-md">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">캐치노트 앱 다운로드</p>
                <a 
                  href="https://play.google.com/store/apps/details?id=com.bksoft.catchnotes&hl=ko" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full h-14 bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 text-white font-extrabold rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-lg hover:-translate-y-0.5 text-base"
                >
                  <Icon icon="simple-icons:googleplay" className="text-white text-xl" />
                  <span>Google Play 스토어에서 다운로드</span>
                </a>
              </div>
            </div>
          )}

          {status === 'loading' && (
            <div className="flex flex-col items-center text-center gap-6 py-6 animate-fade-in">
              <div className="w-16 h-16 border-4 border-slate-700 border-t-purple-500 rounded-full animate-spin" />
              <div className="space-y-2">
                <h2 className="text-3xl font-black">신청 처리 중...</h2>
                <p className="text-base text-slate-200">
                  구글 계정을 식별하고 2개월 프리미엄 권한을 세팅하고 있습니다.
                </p>
              </div>
            </div>
          )}

          {status === 'success' && (
            <div className="flex flex-col items-center text-center gap-6 animate-fade-in">
              <div className="w-18 h-18 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center">
                <Icon icon="solar:verified-check-bold" width="40" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black">이벤트 신청 완료! 🎉</h2>
                <p className="text-base text-slate-200">
                  해당 구글 계정으로 2개월 프리미엄 PRO 권한이 부여되었습니다.
                </p>
              </div>
              
              <div className="w-full bg-white/5 border border-white/5 rounded-2xl p-6 text-base space-y-4 text-left">
                <div className="flex justify-between">
                  <span className="text-slate-400">신청 계정</span>
                  <span className="text-slate-200 font-bold">{userEmail}</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex justify-between">
                  <span className="text-slate-400">체험 만료일</span>
                  <span className="text-purple-300 font-bold">{expiryDate}</span>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
                ※ 기존 로그인 상태인 경우, 정상 반영을 위해 앱을 완전히 종료 후 다시 재실행해 주세요.
              </p>

              <div className="flex gap-3 w-full max-w-md mt-2">
                <a 
                  href="https://play.google.com/store/apps/details?id=com.bksoft.catchnotes" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 bg-slate-800 hover:bg-slate-700 border border-white/10 rounded-xl flex items-center justify-center gap-2 text-base font-bold transition-colors"
                >
                  <Icon icon="simple-icons:googleplay" width="18" />
                  <span>Google Play</span>
                </a>
                <a 
                  href="https://apps.apple.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 bg-slate-800 hover:bg-slate-700 border border-white/10 rounded-xl flex items-center justify-center gap-2 text-base font-bold transition-colors"
                >
                  <Icon icon="solar:apple-bold" width="18" />
                  <span>App Store</span>
                </a>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="flex flex-col items-center text-center gap-6 animate-fade-in">
              <div className="w-18 h-18 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full flex items-center justify-center">
                <Icon icon="solar:danger-bold" width="40" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black">신청 실패</h2>
                <p className="text-base text-red-400 max-w-sm leading-relaxed">
                  {errorMsg}
                </p>
              </div>
              <button 
                onClick={handleClaim}
                className="w-full max-w-md h-16 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl font-extrabold text-lg transition-all"
              >
                다시 시도하기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
