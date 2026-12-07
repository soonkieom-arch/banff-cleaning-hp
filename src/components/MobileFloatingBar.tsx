import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, FileText, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/banffData';

export function MobileFloatingBar() {
  const [showPhoneSelector, setShowPhoneSelector] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <>
      {/* 모바일 전화번호 선택 팝업 */}
      {showPhoneSelector && (
        <div
          onClick={() => setShowPhoneSelector(false)}
          className="md:hidden fixed inset-0 z-50 bg-black/50 flex items-end justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-2xl p-5 shadow-2xl space-y-3 animate-fade-in"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-sm font-extrabold text-banff-navy">
                상담 전화 연결 (1번·2번 직통 선택)
              </span>
              <button
                type="button"
                onClick={() => setShowPhoneSelector(false)}
                className="p-1 text-slate-500 hover:text-banff-navy"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center justify-between w-full p-4 rounded-xl bg-banff-navy text-white font-bold"
            >
              <div>
                <span className="text-xs text-banff-mint block">1번 직통 (대표 상담)</span>
                <span className="text-base font-extrabold">{SITE_CONFIG.phoneDisplay}</span>
              </div>
              <Phone className="w-5 h-5 text-banff-mint" />
            </a>

            <a
              href={SITE_CONFIG.phoneSubHref}
              className="flex items-center justify-between w-full p-4 rounded-xl bg-banff-ice border border-banff-sky/30 text-banff-navy font-bold"
            >
              <div>
                <span className="text-xs text-banff-sky block">2번 직통 (현장 작업 직통 연결)</span>
                <span className="text-base font-extrabold">{SITE_CONFIG.phoneSubDisplay}</span>
              </div>
              <Phone className="w-5 h-5 text-banff-sky" />
            </a>
          </div>
        </div>
      )}

      {/* 하단 3분할 고정 바 */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-banff-navy/15 shadow-[0_-4px_16px_rgba(11,50,89,0.12)]">
        <div className="grid grid-cols-3 divide-x divide-slate-200 h-16">
          <button
            type="button"
            onClick={() => setShowPhoneSelector(true)}
            className="flex flex-col items-center justify-center gap-1 bg-banff-navy text-white active:opacity-90"
          >
            <Phone className="w-5 h-5 text-banff-mint" />
            <span className="text-xs font-bold">원클릭 전화</span>
          </button>

          <a
            href={SITE_CONFIG.kakaoChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 bg-[#FEE500] text-[#191919] active:opacity-90"
          >
            <MessageCircle className="w-5 h-5 fill-[#191919]" />
            <span className="text-xs font-extrabold">카톡 사진견적</span>
          </a>

          {isHome ? (
            <a
              href="#quote"
              className="flex flex-col items-center justify-center gap-1 bg-banff-coral text-white active:opacity-90"
            >
              <FileText className="w-5 h-5" />
              <span className="text-xs font-bold">간편 견적폼</span>
            </a>
          ) : (
            <Link
              to="/#quote"
              className="flex flex-col items-center justify-center gap-1 bg-banff-coral text-white active:opacity-90"
            >
              <FileText className="w-5 h-5" />
              <span className="text-xs font-bold">간편 견적폼</span>
            </Link>
          )}
        </div>
      </div>
    </>
  );
}

export default MobileFloatingBar;