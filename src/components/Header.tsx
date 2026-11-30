import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/banffData';
import logoBanff from '../assets/logo-banff.jpg';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: '서비스 안내', href: '#services' },
    { label: '표준 가격표', href: '#pricing' },
    { label: '4단계 바이오 공정', href: '#process' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '지역별 작업 리포트', href: '#reports' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-banff-mint/60 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        {/* 브랜드 로고 영역 */}
        <a href="#hero" className="flex items-center gap-3 group">
          <img
            src={logoBanff}
            alt="BANFF CLEANING 로고"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl object-cover border border-banff-navy/15 shadow-xs"
          />
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-banff-navy leading-none">
              BANFF CLEANING
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-banff-sky mt-1">
              밴프클리닝 · 반려동물 바이오 케어
            </span>
          </div>
        </a>

        {/* 데스크톱 내비게이션 */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-banff-navy">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-banff-sky transition-colors py-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* 데스크톱 빠른 상담 버튼 (대표 + 통화중 보조 번호) */}
        <div className="hidden md:flex items-center gap-2">
          <div className="flex flex-col items-end text-xs leading-tight mr-1">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1 font-extrabold text-banff-navy hover:text-banff-sky transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-banff-sky" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONFIG.phoneSubHref}
              className="inline-flex items-center gap-1 font-bold text-slate-600 hover:text-banff-sky transition-colors mt-0.5"
              title="1번 번호 통화 중일 시 연결"
            >
              <span className="text-[10px] px-1 rounded bg-banff-ice text-banff-sky font-extrabold">통화중</span>
              <span>{SITE_CONFIG.phoneSubDisplay}</span>
            </a>
          </div>
          <a
            href="#quote"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-banff-coral text-white text-sm font-bold shadow-sm hover:opacity-95 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            <span>무료 견적 신청</span>
          </a>
        </div>

        {/* 모바일 햄버거 메뉴 버튼 */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-banff-navy hover:bg-banff-ice"
          aria-label="메뉴 열기"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* 모바일 드롭다운 메뉴 */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-banff-mint px-4 pt-2 pb-5 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold text-banff-navy hover:bg-banff-ice"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};