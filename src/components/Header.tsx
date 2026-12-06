import { Link, useLocation } from 'react-router-dom';
import { Phone, BookOpen } from 'lucide-react';
import { SITE_CONFIG } from '../data/banffData';
import logoBanff from '../assets/logo-banff.jpg';

export function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isBlog = location.pathname.startsWith('/blog');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-banff-mint/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* 브랜드 로고 */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src={logoBanff}
            alt="BANFF CLEANING 로고"
            className="w-10 h-10 sm:w-11 sm:h-11 object-contain rounded-lg"
          />
          <div className="leading-tight">
            <span className="block text-sm sm:text-base font-black tracking-tight text-banff-navy">
              {SITE_CONFIG.brandMain}
            </span>
            <span className="block text-[11px] font-bold text-banff-sky">
              밴프클리닝·반려동물 바이오 케어
            </span>
          </div>
        </Link>

        {/* 데스크톱 내비게이션 */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-4 lg:gap-6 text-xs lg:text-sm font-bold text-banff-navy"
        >
          {isHome ? (
            <>
              <a href="#services" className="hover:text-banff-sky transition-colors whitespace-nowrap">
                서비스 안내
              </a>
              <a href="#pricing" className="hover:text-banff-sky transition-colors whitespace-nowrap">
                표준 가격표
              </a>
              <a href="#process" className="hover:text-banff-sky transition-colors whitespace-nowrap">
                4단계 바이오 공정
              </a>
              <a href="#faq" className="hover:text-banff-sky transition-colors whitespace-nowrap">
                자주 묻는 질문
              </a>
              <a href="#reports" className="hover:text-banff-sky transition-colors whitespace-nowrap">
                지역별 작업 리포트
              </a>
            </>
          ) : (
            <>
              <Link to="/#services" className="hover:text-banff-sky transition-colors whitespace-nowrap">
                서비스 안내
              </Link>
              <Link to="/#pricing" className="hover:text-banff-sky transition-colors whitespace-nowrap">
                표준 가격표
              </Link>
              <Link to="/#process" className="hover:text-banff-sky transition-colors whitespace-nowrap">
                4단계 바이오 공정
              </Link>
              <Link to="/#faq" className="hover:text-banff-sky transition-colors whitespace-nowrap">
                자주 묻는 질문
              </Link>
              <Link to="/#reports" className="hover:text-banff-sky transition-colors whitespace-nowrap">
                지역별 작업 리포트
              </Link>
            </>
          )}

          <Link
            to="/blog"
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              isBlog
                ? 'bg-banff-navy text-white'
                : 'bg-banff-ice text-banff-sky hover:bg-banff-mint/50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>케어 가이드</span>
          </Link>
        </nav>

        {/* 우측 연락처 & 견적 버튼 */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* 모바일 전용 케어 가이드 바로가기 */}
          <Link
            to="/blog"
            className={`md:hidden inline-flex items-center gap-1 px-2.5 py-2 rounded-xl font-extrabold text-xs border transition-colors whitespace-nowrap ${
              isBlog
                ? 'bg-banff-navy text-white border-banff-navy'
                : 'bg-banff-ice text-banff-navy border-banff-mint'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-banff-sky" />
            <span>케어 가이드</span>
          </Link>

          <div className="hidden sm:flex flex-col items-end text-xs font-extrabold text-banff-navy leading-snug">
            <a href={SITE_CONFIG.phoneHref} className="inline-flex items-center gap-1 hover:text-banff-sky">
              <Phone className="w-3.5 h-3.5 text-banff-sky" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a href={SITE_CONFIG.phoneSubHref} className="inline-flex items-center gap-1 hover:text-banff-sky">
              <Phone className="w-3.5 h-3.5 text-banff-coral" />
              <span>{SITE_CONFIG.phoneSubDisplay}</span>
            </a>
          </div>

          {isHome ? (
            <a
              href="#quote"
              className="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-banff-coral text-white font-extrabold text-xs sm:text-sm shadow-xs hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              무료 견적 신청
            </a>
          ) : (
            <Link
              to="/#quote"
              className="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-banff-coral text-white font-extrabold text-xs sm:text-sm shadow-xs hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              무료 견적 신청
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}