import React from 'react';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { SITE_CONFIG } from '../data/banffData';

export const MobileFloatingBar: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-banff-navy/15 shadow-[0_-4px_16px_rgba(11,50,89,0.12)]">
      <div className="grid grid-cols-3 divide-x divide-slate-200 h-16">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex flex-col items-center justify-center gap-1 bg-banff-navy text-white active:opacity-90"
        >
          <Phone className="w-5 h-5 text-banff-mint" />
          <span className="text-xs font-bold">원클릭 전화</span>
        </a>

        <a
          href={SITE_CONFIG.kakaoChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 bg-[#FEE500] text-[#191919] active:opacity-90"
        >
          <MessageCircle className="w-5 h-5 fill-[#191919]" />
          <span className="text-xs font-extrabold">카톡 사진견적</span>
        </a>

        <a
          href="#quote"
          className="flex flex-col items-center justify-center gap-1 bg-banff-coral text-white active:opacity-90"
        >
          <FileText className="w-5 h-5" />
          <span className="text-xs font-bold">간편 견적폼</span>
        </a>
      </div>
    </div>
  );
};

export default MobileFloatingBar;