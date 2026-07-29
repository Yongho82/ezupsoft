
import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { Button } from './Button';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Language } from '../types';
import { LegalModal } from './LegalModal';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const { user, login, logout, isLoading } = useAuth();

  const isHomePage = [
    '/',
    '/catch-notes',
    '/event/catchnotes'
  ].includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsLangDropdownOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);



  const languages: { code: Language, label: string }[] = [
    { code: 'ko', label: '한국어' },
    { code: 'en', label: 'English' },
    { code: 'ja', label: '日本語' },
    { code: 'zh', label: '简体中文' },
    { code: 'es', label: 'Español' },
    { code: 'fr', label: 'Français' },
    { code: 'de', label: 'Deutsch' },
  ];

  const navLinks = [
    { name: t('nav.catch_notes'), path: '/catch-notes', icon: "solar:pen-new-square-bold" },
    { name: t('nav.catch'), path: '/catch-capture', icon: "solar:crop-minimalistic-bold" },
    { name: t('nav.html'), path: '/live-html', icon: "solar:monitor-bold" },
    { name: t('nav.pdf'), path: '/live-pdf', icon: "solar:file-text-bold" },
  ];

  const isAppPage = location.pathname.endsWith('/app');

  const headerStyle = isScrolled
    ? 'bg-black/90 backdrop-blur-lg border-b border-white/10 py-2 shadow-md'
    : isHomePage
      ? 'bg-transparent border-transparent py-2'
      : 'bg-black border-b border-white/5 py-2';

  const roundedClass = '';

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-16 ${roundedClass} ${headerStyle}`}>
        <div className="max-w-[1440px] mx-auto px-8 sm:px-12 md:px-16 lg:px-20 h-full">
          <div className="flex items-center justify-between h-full">

            <div className="flex-shrink-0 w-auto md:w-48 relative z-50">
              <NavLink to="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-[#6C5CE7] flex items-center justify-center shadow-lg shadow-purple-500/20 transition-all group-hover:scale-105">
                  <Icon icon="solar:code-square-bold" className="text-white" width="20" />
                </div>
                <span className="text-lg md:text-xl font-bold text-white tracking-tight">BKSOFT<span className="text-[#6C5CE7]">.</span></span>
              </NavLink>
            </div>

            <nav className="hidden lg:flex flex-1 items-center justify-center gap-6 lg:gap-10">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 text-[15px] font-bold transition-all duration-200 text-white ${isActive ? 'border-b-2 border-white pb-0.5' : 'hover:opacity-80'}`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            <div className="flex-shrink-0 flex items-center justify-end gap-2 md:gap-3 md:min-w-[200px]">
              {/* Event Promotion Button */}
              <a 
                href="/event/catchnotes"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 font-black text-xs hover:scale-105 hover:shadow-xl hover:shadow-amber-500/20 transition-all animate-pulse"
                style={{ animationDuration: '3s' }}
              >
                <Icon icon="solar:gift-bold" width="14" className="animate-bounce" style={{ animationDuration: '2s' }} />
                <span>{t('nav.event')}</span>
              </a>

              <div className="relative hidden md:block" ref={langRef}>
                <button
                  onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-white/10 text-white font-bold text-[15px] transition-colors"
                >
                  <Icon icon="solar:globe-bold" width="18" />
                  <span className="uppercase">{language}</span>
                  <Icon icon="solar:alt-arrow-down-bold" width="14" className={`transition-transform ${isLangDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isLangDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-40 bg-slate-900 border border-slate-700 rounded-xl shadow-xl overflow-hidden py-1">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLangDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors ${language === lang.code ? 'bg-[#6C5CE7]/10 text-[#6C5CE7]' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `hidden md:flex items-center gap-1.5 px-3 py-2 rounded-lg font-bold text-[15px] transition-colors text-white ${isActive ? 'bg-white/25' : 'bg-white/10 hover:bg-white/20'}`
                }
              >
                <Icon icon="solar:chat-line-bold" width="18" />
                <span>{t('nav.contact')}</span>
              </NavLink>
              {user ? (
                <div className="hidden lg:flex items-center gap-2">
                  <button 
                    onClick={() => setIsProfileModalOpen(true)}
                    className="relative cursor-pointer hover:scale-105 transition-transform"
                    aria-label="View Profile"
                  >
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-slate-600" />
                    {user.isPremium && (
                      <span className="absolute -bottom-1 -right-1 bg-[#6C5CE7] text-white text-[8px] font-black px-1 rounded-full border border-slate-950 shadow scale-90">
                        PRO
                      </span>
                    )}
                  </button>
                  <button onClick={logout} className="p-2 text-white hover:text-red-400 rounded-full transition-colors ml-1" aria-label="Log Out">
                    <Icon icon="solar:logout-2-bold" width="18" />
                  </button>
                </div>
              ) : (
                <Button onClick={login} variant="primary" size="sm" className="hidden lg:flex bg-[#6C5CE7] font-bold shadow-none border-none text-white hover:bg-[#5a4bd4]" disabled={isLoading}>
                  {isLoading ? <Icon icon="solar:spinner-linear" className="animate-spin" width="16" /> : t('nav.login')}
                </Button>
              )}

              <button
                className="p-2 text-white hover:bg-white/10 rounded-full transition-colors z-50 relative"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle Menu"
              >
                {isMenuOpen ? <Icon icon="solar:close-circle-bold" width="24" /> : <Icon icon="solar:hamburger-menu-linear" width="24" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Side Menu Drawer */}
      <div className={`fixed inset-0 z-[60] transition-visibility duration-300 ${isMenuOpen ? 'visible' : 'invisible delay-300'}`}>
        <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsMenuOpen(false)} />
        <div className={`absolute top-0 right-0 h-full w-[85%] max-w-[360px] bg-white border-l border-slate-200 shadow-2xl transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {/* Drawer Close Button */}
          <button 
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all"
            aria-label="Close Menu"
          >
            <Icon icon="solar:close-circle-bold" width="24" />
          </button>

          <div className="flex flex-col h-full pt-16 pb-8 px-6 overflow-y-auto">
            <div className="mb-6 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              {user ? (
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsProfileModalOpen(true);
                      }}
                      className="flex items-center gap-3 flex-1 min-w-0 text-left hover:bg-slate-100 p-1 rounded-xl transition-all"
                    >
                      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border-2 border-[#6C5CE7]" />
                      <div className="flex-1 min-w-0">
                        <p className="text-slate-800 font-black text-base truncate">{user.name}</p>
                        <p className="text-slate-500 text-sm truncate">{user.email}</p>
                      </div>
                    </button>
                    <button onClick={logout} className="p-2 text-slate-600 hover:text-red-500 transition-colors" aria-label="Log Out">
                      <Icon icon="solar:logout-2-bold" width="18" />
                    </button>
                  </div>
                  
                  {/* Premium subscription info */}
                  <div className="border-t border-slate-200 pt-3 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500 font-bold">멤버십 상태</span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-tight ${
                        user.isPremium 
                          ? 'bg-[#6C5CE7]/10 text-[#6C5CE7] border border-[#6C5CE7]/20' 
                          : 'bg-slate-200 text-slate-500'
                      }`}>
                        {user.isPremium ? (user.subscriptionPlan === 'lifetime' ? '평생 PRO 회원' : 'PRO 멤버십') : '일반 회원'}
                      </span>
                    </div>
                    {user.isPremium && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 font-bold">프리미엄 기한</span>
                        <span className="text-slate-800 font-black">
                          {user.expiresAt ? user.expiresAt : (user.subscriptionPlan === 'lifetime' ? '제한 없음 (평생 소장)' : '제한 없음')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <Button onClick={login} variant="primary" className="w-full bg-[#6C5CE7] text-white font-bold text-sm py-2">
                    {isLoading ? <Icon icon="solar:spinner-linear" className="animate-spin" width="16" /> : t('nav.login')}
                  </Button>
                </div>
              )}
            </div>

            {/* Mobile Drawer Promo Banner */}
            <a 
              href="/event/catchnotes"
              className="mb-4 p-3 bg-gradient-to-r from-amber-500/5 to-rose-500/5 border border-amber-500/10 rounded-2xl flex items-center gap-3 text-left hover:bg-slate-50 transition-all shadow-sm shadow-amber-500/5"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center text-slate-950 flex-shrink-0">
                <Icon icon="solar:gift-bold" width="20" className="animate-bounce" style={{ animationDuration: '3s' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-800 font-black text-sm">{t('nav.event')}</p>
                <p className="text-slate-500 text-xs truncate">{t('nav.event_sub')}</p>
              </div>
              <Icon icon="solar:arrow-right-bold" className="text-slate-500 flex-shrink-0" width="18" />
            </a>

            <nav className="flex flex-col gap-2 flex-1">
              <p className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2 px-2">Menu</p>
              {navLinks.map((link) => (
                <NavLink key={link.path} to={link.path} className={({ isActive }) => `flex items-center justify-between p-3 rounded-xl transition-all ${isActive ? 'bg-[#6C5CE7] text-white shadow-lg shadow-purple-200/40' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'}`}>
                  <div className="flex items-center gap-3.5 font-extrabold text-base">
                    <Icon icon={link.icon} width="22" />
                    {link.name}
                  </div>
                </NavLink>
              ))}
              <div className="h-px bg-slate-200 my-4" />
              <NavLink to="/contact" className={({ isActive }) => `flex items-center justify-between p-3 rounded-xl transition-all ${isActive ? 'bg-[#6C5CE7] text-white shadow-lg shadow-purple-200/40' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'}`}>
                <div className="flex items-center gap-3.5 font-extrabold text-base">
                  <Icon icon="solar:chat-line-bold" width="22" />
                  {t('nav.contact')}
                </div>
              </NavLink>
              <div className="h-px bg-slate-200 my-4" />
              <p className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2 px-2">Language</p>
              <div className="grid grid-cols-2 gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`px-3 py-2.5 rounded-xl text-sm font-bold transition-colors text-left ${language === lang.code ? 'bg-[#6C5CE7]/10 text-[#6C5CE7] border border-[#6C5CE7]/20 font-black' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Profile Info Modal */}
      {isProfileModalOpen && user && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setIsProfileModalOpen(false)} />
          
            <div className="relative w-full max-w-sm bg-white border border-slate-200 rounded-3xl p-6 shadow-2xl overflow-hidden animate-fade-in-up text-slate-900">
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#6C5CE7]/10 rounded-full blur-[60px]" />
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-200/20 rounded-full blur-[60px]" />
              
              <button 
                onClick={() => setIsProfileModalOpen(false)} 
                className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-full transition-all"
              >
                <Icon icon="solar:close-circle-bold" width="20" />
              </button>

              <div className="flex flex-col items-center text-center mt-3 mb-5 relative z-10">
                <div className="relative mb-3">
                  <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full border-4 border-[#6C5CE7] shadow-md" />
                  {user.isPremium && (
                    <span className="absolute -bottom-1 -right-1 bg-[#6C5CE7] text-white text-[10px] font-black px-2 py-0.5 rounded-full border-2 border-white shadow">
                      PRO
                    </span>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800">{user.name}</h3>
                <p className="text-slate-500 text-sm sm:text-base font-medium">{user.email}</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-4 mb-5 relative z-10">
                <div className="flex justify-between items-center text-sm sm:text-base">
                  <span className="text-slate-500 font-bold">멤버십 등급</span>
                  <span className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-black tracking-tight ${
                    user.isPremium 
                      ? 'bg-[#6C5CE7]/10 text-[#6C5CE7] border border-[#6C5CE7]/20' 
                      : 'bg-slate-200 text-slate-500'
                  }`}>
                    {user.isPremium ? (user.subscriptionPlan === 'lifetime' ? '평생 PRO 회원' : 'PRO 멤버십') : '일반 회원'}
                  </span>
                </div>
                <div className="h-px bg-slate-200/60" />
                <div className="flex justify-between items-center text-sm sm:text-base">
                  <span className="text-slate-500 font-bold">프리미엄 기한</span>
                  <span className="text-slate-800 font-black">
                    {user.expiresAt ? user.expiresAt : (user.subscriptionPlan === 'lifetime' ? '제한 없음 (평생 소장)' : '제한 없음')}
                  </span>
                </div>
              </div>

              <div className="flex gap-2.5 relative z-10">
                <button 
                  onClick={() => {
                    logout();
                    setIsProfileModalOpen(false);
                  }} 
                  className="flex-1 py-3 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 border border-red-100 rounded-xl font-bold text-sm transition-all"
                >
                  로그아웃
                </button>
                <button 
                  onClick={() => setIsProfileModalOpen(false)} 
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 rounded-xl font-bold text-sm transition-all"
                >
                  닫기
                </button>
              </div>
            </div>
        </div>
      )}
    </>
  );
};

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const { t, language } = useLanguage();
  return (
    <footer className="bg-[#050505] border-t border-white/10 py-12 mt-auto text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 mb-8 text-center md:text-left">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="w-8 h-8 rounded bg-[#6C5CE7] flex items-center justify-center">
                <Icon icon="solar:code-square-bold" className="text-white" width="20" />
              </div>
              <span className="text-xl font-bold text-white">BKSOFT.</span>
            </div>
            {language === 'ko' ? (
              <div className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                <p>비케이소프트 | 대표자: 백수현 | 사업자등록번호: 268-86-02836</p>
                <p>대표전화: 070-4209-0119 | E Mail : dev@bksw.co.kr</p>
                <p>주소 : 의왕시 7층 703호</p>
              </div>
            ) : (
              <div className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                <p>Company: BK Soft Co., Ltd. (formerly EzUpSoft)</p>
                <p>Address: 703, 82 Anyangpangyo-ro, Uiwang-si, Gyeonggi-do</p>
                <p>Email: dev@bksw.co.kr</p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4 items-center md:items-end">
            <div className="flex items-center gap-6 text-slate-400">
              <a 
                href="/catchnotes/terms.html" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm font-medium hover:text-[#6C5CE7] transition-colors"
              >
                {t('legal.terms_title')}
              </a>
              <a 
                href="/catchnotes/privacy.html" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm font-bold text-slate-300 hover:text-[#6C5CE7] transition-colors underline underline-offset-4 decoration-indigo-500/50"
              >
                {t('legal.privacy_title')}
              </a>
            </div>
            
            <a href="https://www.bksw.co.kr/" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-slate-400 hover:text-white border border-white/10 px-4 py-2 rounded flex items-center gap-2 transition-colors">
              <Icon icon="solar:link-bold" /> Family Site: BKSW
            </a>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col items-center">
          <p className="text-slate-500 text-sm text-center">
            Copyright &copy; 2021 (주)비케이소프트 All rights reserved. Designed By ADS&SOFT.
          </p>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isAppPage = location.pathname.endsWith('/app');
  const [activeLegalDoc, setActiveLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const mainPaddingClass = isAppPage
    ? 'h-screen overflow-hidden !pt-16'
    : [
        '/',
        '/catch-notes',
        '/event/catchnotes'
      ].includes(location.pathname)
      ? 'w-full pt-0'
      : 'w-full pt-16';

  const layoutBg = 'bg-white';

  return (
    <div className={`min-h-screen ${layoutBg} text-slate-900 flex flex-col font-sans`}>
      <Header />
      <main className={`flex-grow flex flex-col ${mainPaddingClass}`}>
        {children}
      </main>
      {!isAppPage && <Footer onOpenLegal={setActiveLegalDoc} />}
      {activeLegalDoc && (
        <LegalModal
          type={activeLegalDoc}
          onClose={() => setActiveLegalDoc(null)}
        />
      )}
    </div>
  );
};
