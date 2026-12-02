import { Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/banffData';
import logoBanff from '../assets/logo-banff.jpg';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-banff-mint/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* 브랜드 로고 */}
        <a href="#hero" className="flex items-center gap-2.5 shrink-0">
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
        </a>

        {/* 데스크톱 내비게이션 */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-banff-navy">
          <a href="#services" className="hover:text-banff-sky transition-colors">
            서비스 안내
          </a>
          <a href="#pricing" className="hover:text-banff-sky transition-colors">
            표준 가격표
          </a>
          <a href="#process" className="hover:text-banff-sky transition-colors">
            4단계 바이오 공정
          </a>
          <a href="#faq" className="hover:text-banff-sky transition-colors">
            자주 묻는 질문
          </a>
          <a href="#reports" className="hover:text-banff-sky transition-colors">
            지역별 작업 리포트
          </a>
        </nav>

        {/* 우측 연락처 & 견적 버튼 */}
        <div className="flex items-center gap-3">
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

          <a
            href="#quote"
            className="px-4 py-2.5 rounded-xl bg-banff-coral text-white font-extrabold text-xs sm:text-sm shadow-xs hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            무료 견적 신청
          </a>
        </div>
      </div>
    </header>
  );
}