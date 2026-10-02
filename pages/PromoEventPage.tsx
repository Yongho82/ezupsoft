import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { getApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { getFunctions, httpsCallable } from 'firebase/functions';

export const PromoEventPage: React.FC = () => {
  const { t } = useLanguage();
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
        setExpiryDate(`${expDate.getFullYear()}년 ${expDate.getMonth() + 1}월 ${expDate.getDate()}일`);
      } else {
        setExpiryDate("등록일로부터 60일간");
      }
      setStatus('success');
    } else {
      throw new Error(apiResponse.data?.message || "시크릿 쿠폰 등록 처리에 실패했습니다.");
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
        throw new Error("구글 로그인 정보에서 이메일을 읽어올 수 없습니다.");
      }

      await executeClaim(user.email);
    } catch (error: any) {
      console.error("시크릿 쿠폰 등록 에러:", error);
      let msg = "쿠폰 등록 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
      
      if (error.code) {
        if (error.code === 'functions/already-exists' || error.message?.includes('already-exists')) {
          msg = "이미 시크릿 쿠폰을 수령하신 구글 계정입니다. (계정당 1회 참여 가능)";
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

  const handleAppleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("현재 iOS(App Store) 버전은 개발 중입니다. 안드로이드 기기 또는 Windows PC 버전을 이용해 주세요.");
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
            캐치노트 PRO 2개월<br />시크릿 쿠폰 등록
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            비공개 링크로 초대받으신 분들을 위한 한정 시크릿 쿠폰입니다.<br />
            구글 계정 연동 시 광고 없는 클린 환경, 스마트 기프티콘 지갑, 루틴/투두, AI 분석 등 캐치노트 PRO의 모든 프리미엄 기능을 2개월간 무료로 이용하실 수 있습니다.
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
                <h2 className="text-2xl sm:text-3xl font-black text-white">시크릿 쿠폰 즉시 활성화</h2>
                <p className="text-sm text-slate-300 leading-relaxed max-w-sm mx-auto">
                  구글 계정을 연동하시면 해당 계정에 2개월 PRO 이용 권한이 즉시 지급됩니다.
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
                            {authUser.isPremium ? 'PRO 적용중' : '일반 회원'}
                          </span>
                        </div>
                        <p className="text-slate-400 text-xs truncate">{authUser.email}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleClaim(true)} 
                      className="text-xs text-purple-300 hover:text-purple-200 underline font-semibold flex-shrink-0 ml-2 cursor-pointer"
                    >
                      다른 계정
                    </button>
                  </div>

                  {authUser.isPremium ? (
                    <div className="w-full bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5 text-center space-y-2">
                      <p className="text-emerald-400 font-extrabold text-base">🎉 이미 PRO 시크릿 혜택이 적용되어 있습니다!</p>
                      <p className="text-slate-300 text-xs">만료일: {authUser.expiresAt || '60일 이용중'}</p>
                      <p className="text-slate-400 text-xs">캐치노트 앱에서 광고 없이 모든 프리미엄 기능을 즐겨보세요.</p>
                    </div>
                  ) : (
                    <button 
                      onClick={() => handleClaim(false)}
                      className="w-full h-16 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl hover:-translate-y-0.5 text-base sm:text-lg cursor-pointer"
                    >
                      <Icon icon="solar:ticket-sale-bold" width="22" />
                      <span>현재 계정으로 시크릿 쿠폰 즉시 등록</span>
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
                  <span>구글 계정으로 시크릿 쿠폰 등록</span>
                </button>
              )}

              {/* Safe Guarantee Notice */}
              <div className="w-full bg-purple-500/10 border border-purple-500/20 rounded-2xl p-5 flex gap-3.5 text-left">
                <Icon icon="solar:shield-check-bold" className="text-purple-400 flex-shrink-0 mt-0.5" width="22" />
                <div className="space-y-1">
                  <p className="text-sm font-black text-purple-300">정기 결제 자동 구독이 아닙니다!</p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    본 혜택은 카드 등록이나 자동 결제 없이 제공되는 비공개 선물 쿠폰입니다. 2개월 만료 시 유료로 자동 전환되지 않으니 안심하고 등록하셔도 됩니다.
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
                  className="w-full h-13 bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 text-white font-extrabold rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-md hover:-translate-y-0.5 text-sm"
                >
                  <Icon icon="simple-icons:googleplay" className="text-white text-lg" />
                  <span>Google Play 스토어에서 앱 받기</span>
                </a>
              </div>
            </div>
          )}

          {status === 'loading' && (
            <div className="flex flex-col items-center text-center gap-6 py-8 animate-fade-in">
              <div className="w-16 h-16 border-4 border-slate-700 border-t-purple-500 rounded-full animate-spin" />
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black">시크릿 쿠폰 등록 중...</h2>
                <p className="text-sm text-slate-300">
                  구글 계정을 확인하고 2개월 PRO 이용 권한을 적용하고 있습니다.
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
                <h2 className="text-2xl sm:text-3xl font-black">시크릿 쿠폰 등록 완료! 🎉</h2>
                <p className="text-sm text-slate-300">
                  해당 구글 계정으로 캐치노트 PRO 2개월 권한이 정상 부여되었습니다.
                </p>
              </div>
              
              <div className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 text-sm space-y-3 text-left">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">등록 계정</span>
                  <span className="text-slate-200 font-bold">{targetEmail}</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">혜택 만료일</span>
                  <span className="text-purple-300 font-bold">{expiryDate}</span>
                </div>
              </div>

              <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-200 leading-relaxed text-left w-full">
                💡 <strong>앱을 이용 중이신 경우:</strong> 권한이 즉시 동기화되도록 캐치노트 앱을 완전히 종료(백그라운드 앱 닫기) 후 다시 실행해 주세요.
              </div>

              <div className="flex gap-3 w-full max-w-md mt-1">
                <a 
                  href="https://play.google.com/store/apps/details?id=com.bksoft.catchnotes&hl=ko" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold rounded-xl flex items-center justify-center gap-2 text-sm transition-all shadow-lg shadow-purple-500/20"
                >
                  <Icon icon="simple-icons:googleplay" width="18" />
                  <span>Google Play 열기</span>
                </a>
                <button 
                  onClick={handleAppleClick}
                  className="flex-1 py-3.5 bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 text-slate-300 hover:text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm transition-all"
                >
                  <Icon icon="solar:apple-bold" width="18" />
                  <span>iOS (준비 중)</span>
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
                <h2 className="text-2xl sm:text-3xl font-black">등록 실패</h2>
                <p className="text-sm text-red-300 max-w-sm leading-relaxed">
                  {errorMsg}
                </p>
              </div>
              <button 
                onClick={handleClaim}
                className="w-full max-w-md h-14 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl font-extrabold text-base transition-all cursor-pointer"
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

