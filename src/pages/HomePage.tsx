import { useSeoMeta } from '../hooks/useSeoMeta';
// HomePage() 내부 최상단:
useSeoMeta({
  title: '밴프클리닝 (BANFF CLEANING) | 매트리스·소파·반려동물 소변 바이오 케어 전문',
  description:
    '서울·인천·경기 전지역 출장 매트리스, 패브릭/가죽 소파, 카페·숙박 B2B 정기 케어 및 반려동물(강아지·고양이) 소변 얼룩·암모니아 악취 4단계 바이오 효소 분해 습식 클리닝 전문 밴프클리닝.',
  path: '/',
});

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  MapPin,
  ChevronDown,
  Send,
  Building2,
  Home,
  PawPrint,
  Clock,
  X,
  ExternalLink,
  ZoomIn,
  ArrowRight,
} from 'lucide-react';
import { Header } from '../components/Header';
import { MobileFloatingBar } from '../components/MobileFloatingBar';
import { BanffQuoteCalculator } from '../components/BanffQuoteCalculator';
import { fillQuoteForm } from '../lib/fillQuoteForm';
import {
  SITE_CONFIG,
  PRICING_TABLE_DATA,
  FOUR_STEP_PROCESS,
  FAQ_ITEMS,
  REGIONAL_REPORTS,
  type RegionalReportItem,
} from '../data/banffData';
import logoBanff from '../assets/logo-banff.jpg';
import logoPet from '../assets/logo-pet.png';

// 1. 하남시 현장 사진 에셋
import hanamBefore1Img from '../assets/reports/hanam-1-before1.jpg';
import hanamBefore2Img from '../assets/reports/hanam-2-before2.jpg';
import hanamHepaImg from '../assets/reports/hanam-3-hepa.jpg';
import hanamSteamImg from '../assets/reports/hanam-4-steam.jpg';
import hanamExtractImg from '../assets/reports/hanam-5-extract.jpg';
import hanamWaterImg from '../assets/reports/hanam-6-water.jpg';

// 2. 서울 강동구 고덕동 현장 사진 에셋
import godeokBeforeImg from '../assets/reports/godeok-1-before.jpg';
import godeokAfterImg from '../assets/reports/godeok-2-after.jpg';
import godeokHepaImg from '../assets/reports/godeok-3-hepa.jpg';
import godeokSteamImg from '../assets/reports/godeok-4-steam.jpg';
import godeokBrushImg from '../assets/reports/godeok-5-brush.jpg';
import godeokExtractImg from '../assets/reports/godeok-6-extract.jpg';
import godeokWaterImg from '../assets/reports/godeok-7-water.jpg';

// 3. 에싸(ESSA) 소파 현장 사진 에셋
import essaOverviewImg from '../assets/reports/essa-1-overview.jpg';
import essaFrameImg from '../assets/reports/essa-2-frame.jpg';
import essaHepaImg from '../assets/reports/essa-3-hepa.jpg';
import essaPretreatImg from '../assets/reports/essa-4-pretreat.jpg';
import essaSeatImg from '../assets/reports/essa-5-seat.jpg';
import essaArmrestImg from '../assets/reports/essa-6-armrest.jpg';
import essaExtractImg from '../assets/reports/essa-7-extract.jpg';

// 4. 경기 김포시 운양동 현장 사진 에셋
import unyangBeforeImg from '../assets/reports/unyang-1-before.jpg';
import unyangAfterImg from '../assets/reports/unyang-2-after.jpg';
import unyangVacuumImg from '../assets/reports/unyang-3-vacuum.jpg';
import unyangHepaImg from '../assets/reports/unyang-4-hepa.jpg';
import unyangSteam1Img from '../assets/reports/unyang-5-steam1.jpg';
import unyangSteam2Img from '../assets/reports/unyang-6-steam2.jpg';
import unyangExtract1Img from '../assets/reports/unyang-7-extract1.jpg';
import unyangExtract2Img from '../assets/reports/unyang-8-extract2.jpg';
import unyangExtract3Img from '../assets/reports/unyang-9-extract3.jpg';
import unyangWaterImg from '../assets/reports/unyang-10-water.jpg';

const REPORT_IMAGES: Record<string, string> = {
  'hanam-before1': hanamBefore1Img,
  'hanam-before2': hanamBefore2Img,
  'hanam-hepa': hanamHepaImg,
  'hanam-steam': hanamSteamImg,
  'hanam-extract': hanamExtractImg,
  'hanam-water': hanamWaterImg,
  'godeok-before': godeokBeforeImg,
  'godeok-after': godeokAfterImg,
  'godeok-hepa': godeokHepaImg,
  'godeok-steam': godeokSteamImg,
  'godeok-brush': godeokBrushImg,
  'godeok-extract': godeokExtractImg,
  'godeok-water': godeokWaterImg,
  'essa-overview': essaOverviewImg,
  'essa-frame': essaFrameImg,
  'essa-hepa': essaHepaImg,
  'essa-pretreat': essaPretreatImg,
  'essa-seat': essaSeatImg,
  'essa-armrest': essaArmrestImg,
  'essa-extract': essaExtractImg,
  'unyang-before': unyangBeforeImg,
  'unyang-after': unyangAfterImg,
  'unyang-vacuum': unyangVacuumImg,
  'unyang-hepa': unyangHepaImg,
  'unyang-steam1': unyangSteam1Img,
  'unyang-steam2': unyangSteam2Img,
  'unyang-extract1': unyangExtract1Img,
  'unyang-extract2': unyangExtract2Img,
  'unyang-extract3': unyangExtract3Img,
  'unyang-water': unyangWaterImg,
};

export function HomePage() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [selectedReport, setSelectedReport] = useState<RegionalReportItem | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefilled = sessionStorage.getItem('banff_prefill_quote');

    if (params.get('quote') === 'ok') {
      setFormStatus('success');
      window.history.replaceState(null, '', window.location.pathname);
    } else if (prefilled) {
      sessionStorage.removeItem('banff_prefill_quote');
      setTimeout(() => {
        fillQuoteForm(prefilled);
      }, 150);
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } else if (window.location.hash) {
      const targetEl = document.querySelector(window.location.hash);
      if (targetEl) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      const href = target?.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  const handleQuoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');

    const form = e.currentTarget;
    const formData = new FormData(form);
    if (!formData.get('access_key')) {
      formData.append('access_key', SITE_CONFIG.web3FormsAccessKey);
    }
    if (!formData.get('subject')) {
      formData.append('subject', '[밴프클리닝] 홈페이지 신규 무료 견적 문의');
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      const data = await response.json();
      if (data.success) {
        setFormStatus('success');
        form.reset();
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-banff-navy pb-16 md:pb-0">
      {/* 상단 고정 헤더 */}
      <Header />

      <main className="flex-1">
        {/* =========================================================
            SECTION 1: 히어로 섹션 (Hero)
           ========================================================= */}
        <section
          id="hero"
          className="relative overflow-hidden bg-gradient-to-b from-banff-mint/45 via-banff-ice to-white pt-10 pb-14 sm:pt-16 sm:pb-20 border-b border-banff-mint/50"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              {/* 좌측 카피 & CTA */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-banff-navy text-white text-xs sm:text-sm font-bold shadow-xs">
                  <MapPin className="w-4 h-4 text-banff-mint" />
                  <span>서울 · 인천 · 경기 전 지역 출장</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-banff-navy leading-[1.2]">
                  <span className="text-banff-sky">매트리스·소파·반려동물</span>
                  <span className="block mt-1">4단계 바이오 습식 클리닝</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
                  <strong>가정 침대·소파, 카페·숙박 B2B 케어</strong>부터 강아지·고양이 소변 악취 분해까지.{' '}
                  <strong>펫 전문 효소 + 고온 스팀 습식 추출</strong>로 오염수를 즉시 회수합니다.
                </p>

                {/* 핵심 전환 버튼 그룹 */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={SITE_CONFIG.kakaoChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-banff-coral text-white font-extrabold text-base shadow-md hover:opacity-95 transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>카톡 사진 1분 견적</span>
                  </a>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-banff-navy text-white font-bold text-sm sm:text-base shadow-sm hover:bg-banff-navy/90 transition-all"
                    >
                      <Phone className="w-4 h-4 text-banff-mint shrink-0" />
                      <span>1번 {SITE_CONFIG.phoneDisplay}</span>
                    </a>
                    <a
                      href={SITE_CONFIG.phoneSubHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-white border-2 border-banff-navy text-banff-navy font-bold text-sm sm:text-base shadow-sm hover:bg-banff-ice transition-all"
                    >
                      <Phone className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>2번 {SITE_CONFIG.phoneSubDisplay}</span>
                    </a>
                  </div>
                </div>

                {/* 신뢰 배지 */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-banff-navy/10 text-xs sm:text-sm font-semibold text-banff-navy">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-5 h-5 text-banff-sky shrink-0" />
                    <span>영유아·반려동물 무해 효소</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-5 h-5 text-banff-sky shrink-0" />
                    <span>수분 90% 탈수 당일 건조</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-5 h-5 text-banff-sky shrink-0" />
                    <span>정찰제 투명 가격표 운영</span>
                  </div>
                </div>
              </div>

              {/* 우측 듀얼 브랜드 엠블럼 쇼케이스 */}
              <div className="lg:col-span-5">
                <div className="bg-white/90 backdrop-blur-sm p-6 sm:p-7 rounded-3xl border-2 border-banff-mint shadow-xl">
                  <div className="grid grid-cols-2 gap-4 items-center">
                    <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-banff-ice border border-banff-mint/60">
                      <img
                        src={logoBanff}
                        alt="BANFF HOME & CAFE CLEANING 공식 로고"
                        className="w-28 h-28 sm:w-32 sm:h-32 object-contain rounded-xl"
                      />
                      <span className="mt-3 text-xs sm:text-sm font-extrabold text-banff-navy">
                        BANFF CLEANING
                      </span>
                      <span className="text-[11px] text-slate-600 mt-0.5">
                        가정 · 카페 · 숙박 B2B
                      </span>
                    </div>

                    <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-banff-ice border border-banff-mint/60">
                      <img
                        src={logoPet}
                        alt="BANFF PET CLEANING 공식 로고"
                        className="w-28 h-28 sm:w-32 sm:h-32 object-contain rounded-xl"
                      />
                      <span className="mt-3 text-xs sm:text-sm font-extrabold text-banff-sky">
                        BANFF PET CLEANING
                      </span>
                      <span className="text-[11px] text-slate-600 mt-0.5">
                        반려동물 소변·바이오 특화
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 p-3.5 rounded-2xl bg-banff-navy text-white text-center">
                    <p className="text-xs font-medium text-banff-mint">
                      수도권 방문 케어 권역 안내
                    </p>
                    <p className="text-sm sm:text-base font-bold mt-0.5">
                      서울 · 인천 · 경기 전 지역 출장
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 2: B2C / B2B / PET CARE 3대 핵심 서비스 카드
           ========================================================= */}
        <section id="services" className="py-14 sm:py-18 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-sky">
                SPECIALIZED SERVICES
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-banff-navy mt-1.5">
                3대 전문 클리닝 라인업
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* 카드 1: 가정 케어 */}
              <article className="rounded-2xl border border-slate-200 bg-banff-ice/50 p-6 flex flex-col justify-between hover:border-banff-sky transition-colors">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-banff-navy text-white flex items-center justify-center mb-4">
                    <Home className="w-5 h-5 text-banff-mint" />
                  </div>
                  <span className="text-xs font-bold text-banff-sky">BANFF HOME CARE (B2C)</span>
                  <h3 className="text-lg font-extrabold text-banff-navy mt-1">
                    가정용 매트리스 · 소파 케어
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">
                    침대 매트리스, 패브릭·아쿠아클린·천연가죽 소파 속 진드기와 생활 얼룩 습식 추출
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm font-medium text-banff-navy">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>전 사이즈 매트리스 양면 살균</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>기능성 원단 발수 보존 세척</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>피톤치드 항균 코팅 마감</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <Link
                    to="/services/mattress"
                    className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-white border border-banff-navy/20 text-banff-navy font-bold text-xs sm:text-sm hover:bg-banff-navy hover:text-white transition-colors"
                  >
                    매트리스 상세
                  </Link>
                  <Link
                    to="/services/sofa"
                    className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-white border border-banff-navy/20 text-banff-navy font-bold text-xs sm:text-sm hover:bg-banff-navy hover:text-white transition-colors"
                  >
                    소파 상세
                  </Link>
                </div>
              </article>

              {/* 카드 2: 반려동물 바이오 케어 */}
              <article className="rounded-2xl border-2 border-banff-sky bg-white p-6 shadow-lg flex flex-col justify-between relative">
                <div className="absolute -top-3 right-5 px-3 py-0.5 rounded-full bg-banff-coral text-white text-xs font-extrabold">
                재이용·추천 다수
                </div>
                <div>
                  <div className="w-11 h-11 rounded-xl bg-banff-sky text-white flex items-center justify-center mb-4">
                    <PawPrint className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-banff-coral">BANFF PET CLEANING</span>
                  <h3 className="text-lg font-extrabold text-banff-navy mt-1">
                    반려동물 소변 바이오 집중 케어
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">
                    강아지·고양이 소변 속 요산 결정을 전용 바이오 효소로 분해
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm font-medium text-banff-navy">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-coral shrink-0" />
                      <span>펫 전문 효소 악취 원인 분해</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-coral shrink-0" />
                      <span>펫 러그·방석 동시 케어</span>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/services/pet-care"
                  className="mt-5 inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-banff-coral text-white font-extrabold text-sm hover:opacity-95 transition-opacity"
                >
                  <span>펫 케어 상세 및 견적</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>

              {/* 카드 3: 상업·숙박 B2B */}
              <article className="rounded-2xl border border-slate-200 bg-banff-ice/50 p-6 flex flex-col justify-between hover:border-banff-sky transition-colors">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-banff-navy text-white flex items-center justify-center mb-4">
                    <Building2 className="w-5 h-5 text-banff-mint" />
                  </div>
                  <span className="text-xs font-bold text-banff-sky">BANFF COMMERCIAL (B2B)</span>
                  <h3 className="text-lg font-extrabold text-banff-navy mt-1">
                    카페 · 호텔 · 오피스 정기 케어
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">
                    영업시간 지장 없이 야간·오픈 전 방문하여 커피 얼룩 및 객실 침구 일괄 관리
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm font-medium text-banff-navy">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>10석 이상 대량 작업 특별 할인</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>야간·새벽·휴무일 맞춤 방문</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>전자세금계산서 발급</span>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/services/b2b"
                  className="mt-5 inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-white border border-banff-navy/20 text-banff-navy font-bold text-sm hover:bg-banff-navy hover:text-white transition-colors"
                >
                  <span>B2B 서비스 상세 및 견적</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 3: HTML 텍스트 표준 가격표 (AI 크롤링 최적화)
           ========================================================= */}
        <section id="pricing" className="py-14 sm:py-18 bg-banff-ice border-y border-banff-mint/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-sky">
                STANDARD PRICING
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-banff-navy mt-1.5">
                투명 정찰제 표준 가격표
              </h2>
            </div>

            <div className="bg-white rounded-2xl shadow-md border border-banff-mint overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-banff-navy text-white text-xs sm:text-sm">
                      <th className="py-3.5 px-4 sm:px-6 font-bold">구분</th>
                      <th className="py-3.5 px-4 sm:px-6 font-bold">서비스 품목</th>
                      <th className="py-3.5 px-4 sm:px-6 font-bold">규격 / 기준</th>
                      <th className="py-3.5 px-4 sm:px-6 font-bold">표준 요금 (VAT 별도)</th>
                      <th className="py-3.5 px-4 sm:px-6 font-bold">포함 공정 및 비고</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                    {PRICING_TABLE_DATA.map((row, idx) => (
                      <tr key={idx} className="hover:bg-banff-ice/60 transition-colors">
                        <td className="py-3.5 px-4 sm:px-6 font-bold text-banff-sky whitespace-nowrap">
                          {row.category}
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 font-extrabold text-banff-navy">
                          {row.serviceName}
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 text-slate-700">{row.spec}</td>
                        <td className="py-3.5 px-4 sm:px-6 font-extrabold text-banff-coral whitespace-nowrap">
                          {row.standardPrice}
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 text-slate-600">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-600 px-1">
              * 2개 품목 이상 동시 신청 시 <strong>세트 10% 추가 할인</strong> 적용 · 희망 예산에 맞춘 작업 범위(단면·부분 집중) 조율 상담 가능
            </p>
          </div>
        </section>

        {/* =========================================================
            SECTION 4: 4단계 바이오 습식 추출 공정
           ========================================================= */}
        <section id="process" className="py-14 sm:py-18 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-sky">
                4-STEP BIO EXTRACTION
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-banff-navy mt-1.5">
                4단계 바이오 습식 추출 공정
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {FOUR_STEP_PROCESS.map((item) => (
                <article
                  key={item.step}
                  className="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-banff-sky transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="px-3 py-1 rounded-lg bg-banff-navy text-banff-mint text-xs font-extrabold tracking-wide">
                      {item.step}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-banff-ice text-banff-sky text-xs font-bold">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-banff-navy">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 5: FAQ 가이드북 아코디언
           ========================================================= */}
        <section id="faq" className="py-14 sm:py-18 bg-banff-ice border-y border-banff-mint/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-sky">
                FAQ GUIDEBOOK
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-banff-navy mt-1.5">
                자주 묻는 질문
              </h2>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((faq, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className="group rounded-2xl bg-white border border-banff-mint/80 shadow-xs overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-extrabold text-banff-navy text-sm sm:text-base select-none">
                    <span className="flex items-start gap-2.5">
                      <span className="text-banff-sky font-black">Q.</span>
                      <span>{faq.question}</span>
                    </span>
                    <ChevronDown className="w-5 h-5 text-banff-sky shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-5 pt-0 text-sm text-slate-700 leading-relaxed border-t border-slate-100">
                    <div className="pt-3.5 flex items-start gap-2.5">
                      <span className="text-banff-coral font-black">A.</span>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 6: 지역별 실제 케어 리포트 (현장 사진 비교 & 상세 모달)
           ========================================================= */}
        <section id="reports" className="py-14 sm:py-18 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-sky">
                REGIONAL CASE REPORTS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-banff-navy mt-1.5">
                지역별 실제 케어 리포트
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {REGIONAL_REPORTS.map((report) => {
                const hasCompareImages =
                  report.leftImageKey &&
                  report.rightImageKey &&
                  REPORT_IMAGES[report.leftImageKey] &&
                  REPORT_IMAGES[report.rightImageKey];

                return (
                  <article
                    key={report.id}
                    className="rounded-2xl border border-slate-200 bg-banff-ice/40 overflow-hidden flex flex-col justify-between hover:border-banff-sky transition-colors shadow-xs"
                  >
                    <div>
                      {/* 좌·우 현장 비교 이미지 */}
                      {hasCompareImages && (
                        <div
                          onClick={() => setSelectedReport(report)}
                          className="grid grid-cols-2 gap-0.5 bg-slate-300 cursor-pointer group relative"
                        >
                          <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-100">
                            <img
                              src={REPORT_IMAGES[report.leftImageKey!]}
                              alt={`${report.region} ${report.leftBadge || '작업 전'}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-extrabold">
                              {report.leftBadge || '작업 전'}
                            </span>
                          </div>
                          <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-100">
                            <img
                              src={REPORT_IMAGES[report.rightImageKey!]}
                              alt={`${report.region} ${report.rightBadge || '작업 후'}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-banff-sky text-white text-[11px] font-extrabold">
                              {report.rightBadge || '작업 후'}
                            </span>
                          </div>
                          <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/75 text-white text-[11px] font-bold flex items-center gap-1">
                            <ZoomIn className="w-3.5 h-3.5 text-banff-mint" />
                            <span>클릭하여 공정 사진 {report.gallery?.length || 0}장 모두 보기</span>
                          </div>
                        </div>
                      )}

                      <div className="p-6 pb-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-banff-navy bg-banff-mint/60 px-2.5 py-1 rounded-md">
                            <MapPin className="w-3.5 h-3.5 text-banff-navy" />
                            {report.region}
                          </span>
                          <span className="text-xs font-bold text-banff-sky">{report.category}</span>
                        </div>
                        <h3 className="text-base sm:text-lg font-extrabold text-banff-navy">
                          {report.title}
                        </h3>
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                          {report.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-5 pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-banff-navy">
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-banff-coral shrink-0" />
                        <span>{report.metrics}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        {report.detailSolution && (
                          <button
                            type="button"
                            onClick={() => setSelectedReport(report)}
                            className="px-3 py-1.5 rounded-lg bg-banff-navy text-white hover:bg-banff-sky transition-colors"
                          >
                            현장 사진·상세 보기
                          </button>
                        )}
                        {report.blogUrl && (
                          <a
                            href={report.blogUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-banff-sky hover:underline"
                          >
                            <span>블로그 원문</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/cases"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-banff-navy text-white font-extrabold text-sm hover:bg-banff-sky transition-colors shadow-xs"
              >
                <span>지역별·증상별 실제 케어 사례 전체 보기</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 6.5: 실시간 예상 견적 계산기
           ========================================================= */}
        <section id="calculator" className="py-14 sm:py-18 bg-banff-ice border-t border-banff-mint/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <BanffQuoteCalculator onApplyQuote={fillQuoteForm} />
          </div>
        </section>

        {/* =========================================================
            SECTION 7: Web3Forms 무료 이메일 견적 신청 폼 (AI 에이전트 자동 입력 & 예산 조율 최적화)
           ========================================================= */}
        <section id="quote" aria-label="무료 온라인 견적 및 방문 일정 예약 폼" className="py-14 sm:py-18 bg-banff-navy text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-mint">
                FAST & FREE ESTIMATE · AI AGENT READY
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-1.5">
                무료 온라인 견적 및 방문 문의
              </h2>
              <p className="text-sm text-slate-200 mt-2">
                표준 정찰제 접수 또는 희망 예산에 맞춘 작업 범위 조율 문의를 남겨주시면 담당 지점에서 연락드립니다.
              </p>
            </div>

            <div className="bg-white text-banff-navy rounded-3xl p-6 sm:p-8 shadow-2xl">
              {formStatus === 'success' ? (
                <div
                  id="quote-success"
                  data-quote-status="success"
                  role="status"
                  aria-live="polite"
                  className="text-center py-8 space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-banff-mint/50 text-banff-navy flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-banff-sky" />
                  </div>
                  <h3 className="text-xl font-extrabold text-banff-navy">
                    견적 접수가 완료되었습니다!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    확인 후 30분 이내 연락드리겠습니다. 급하신 경우 {SITE_CONFIG.phoneDisplay}로 문의해 주세요.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormStatus('idle')}
                    className="mt-2 px-6 py-2.5 rounded-xl bg-banff-navy text-white font-bold text-sm"
                  >
                    추가 문의 작성하기
                  </button>
                </div>
              ) : (
                <form
                  method="post"
                  action="https://api.web3forms.com/submit"
                  acceptCharset="UTF-8"
                  onSubmit={handleQuoteSubmit}
                  aria-label="밴프클리닝 견적 신청 양식"
                  className="space-y-4"
                >
                  <input type="hidden" name="access_key" value={SITE_CONFIG.web3FormsAccessKey} />
                  <input type="hidden" name="subject" value="[밴프클리닝] 홈페이지 신규 무료 견적 문의" />
                  <input type="hidden" name="redirect" value="https://banffcleaning.co.kr/?quote=ok#quote" />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quote-name" className="block text-xs font-extrabold text-banff-navy mb-1">
                        성함 또는 업체명 *
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        aria-label="성함 또는 업체명"
                        required
                        placeholder="예: 홍길동 / 김포 OO카페"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-banff-sky"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-phone" className="block text-xs font-extrabold text-banff-navy mb-1">
                        연락처 (휴대폰) *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        aria-label="연락처 휴대폰 번호"
                        required
                        placeholder="예: 010-0000-0000"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-banff-sky"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quote-region" className="block text-xs font-extrabold text-banff-navy mb-1">
                        방문 지역 (시/구/동) *
                      </label>
                      <input
                        id="quote-region"
                        type="text"
                        name="region"
                        autoComplete="address-level2"
                        aria-label="방문 희망 지역 시 구 동"
                        required
                        placeholder="예: 서울 강동구 / 인천 송도 / 경기 김포·일산"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-banff-sky"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-service" className="block text-xs font-extrabold text-banff-navy mb-1">
                        희망 케어 서비스 *
                      </label>
                      <select
                        id="quote-service"
                        name="service_type"
                        aria-label="희망 케어 서비스 선택"
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-banff-sky"
                      >
                        <option value="반려동물 소변·오염 바이오 케어">
                          [BANFF PET] 반려동물 소변·오염 바이오 케어
                        </option>
                        <option value="가정용 매트리스 습식·스팀 클리닝">
                          [가정 B2C] 매트리스 습식·스팀 클리닝
                        </option>
                        <option value="가정용 패브릭/가죽 소파 클리닝">
                          [가정 B2C] 패브릭·아쿠아클린·가죽 소파
                        </option>
                        <option value="매트리스 + 소파 세트 결합 케어">
                          [세트 할인] 매트리스 + 소파 동시 케어
                        </option>
                        <option value="카페·숙박·오피스 B2B 정기/대량 케어">
                          [상업 B2B] 카페 의자·숙박업소 정기 케어
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* 희망 예산대 및 작업 범위 조율 선택 */}
                  <div>
                    <label htmlFor="quote-budget" className="block text-xs font-extrabold text-banff-navy mb-1">
                      희망 예산대 (선택 · 예산에 맞춘 작업 범위 조율 가능)
                    </label>
                    <select
                      id="quote-budget"
                      name="budget_preference"
                      aria-label="희망 예산대 선택"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-banff-sky"
                    >
                      <option value="표준 정찰제 예상 금액대로 진행">
                        표준 정찰제 예상 금액대로 진행 (2인 1조 풀공정)
                      </option>
                      <option value="10만 원 이하 예산 맞춤 조율 희망">
                        10만 원 이하 예산 맞춤 조율 희망 (단면·부분 집중 케어 등)
                      </option>
                      <option value="10~15만 원대 예산 맞춤 조율 희망">
                        10~15만 원대 예산 맞춤 조율 희망
                      </option>
                      <option value="15~20만 원대 예산 맞춤 조율 희망">
                        15~20만 원대 예산 맞춤 조율 희망
                      </option>
                      <option value="타사 견적과 비교 상담 희망">
                        타사 견적과 비교·공정 상담 희망
                      </option>
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quote-date" className="block text-xs font-extrabold text-banff-navy mb-1">
                        희망 방문 날짜
                      </label>
                      <input
                        id="quote-date"
                        type="date"
                        name="preferred_date"
                        aria-label="희망 방문 날짜"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-banff-sky"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-time" className="block text-xs font-extrabold text-banff-navy mb-1">
                        희망 방문 시간대
                      </label>
                      <select
                        id="quote-time"
                        name="preferred_time"
                        aria-label="희망 방문 시간대"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-banff-sky"
                      >
                        <option value="시간 무관 (빠른 일정 우선)">시간 무관 (빠른 일정 우선)</option>
                        <option value="오전 (10:00 ~ 12:00)">오전 (10:00 ~ 12:00)</option>
                        <option value="오후 (13:00 ~ 17:00)">오후 (13:00 ~ 17:00)</option>
                        <option value="저녁 (18:00 ~ 21:00)">저녁 (18:00 ~ 21:00)</option>
                        <option value="B2B 야간·새벽 (21:00 이후)">B2B 야간·새벽 (매장 마감 후)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-message" className="block text-xs font-extrabold text-banff-navy mb-1">
                      상세 내용 및 요청사항
                    </label>
                    <textarea
                      id="quote-message"
                      name="message"
                      aria-label="상세 오염 내용 및 요청사항"
                      rows={4}
                      placeholder="예: 퀸 매트리스 오염 얼룩 케어, 희망 예산 10만 원 선에서 상담 원합니다."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-banff-sky"
                    />
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-banff-ice/60 p-4 space-y-2">
                    <label className="flex items-start gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        name="privacy_consent"
                        value="동의함"
                        required
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-banff-sky focus:ring-banff-sky"
                      />
                      <span className="text-xs sm:text-sm font-extrabold text-banff-navy">
                        [필수] 개인정보 수집 및 이용에 동의합니다.{' '}
                        <Link
                          to="/privacy"
                          target="_blank"
                          className="underline text-banff-sky font-bold ml-1"
                        >
                          [개인정보처리방침 보기]
                        </Link>
                      </span>
                    </label>
                    <p className="text-[11px] text-slate-600 pl-6 leading-relaxed">
                      · 수집 항목: 성함(업체명), 연락처, 방문 지역, 희망 서비스·일정 / 이용 목적: 견적 안내 및 방문 일정 조율 / 보유 기간: 상담 완료 후 6개월
                    </p>
                  </div>

                  {formStatus === 'error' && (
                    <p
                      id="quote-error"
                      data-quote-status="error"
                      role="alert"
                      className="text-xs font-bold text-red-600"
                    >
                      전송 중 오류가 발생했습니다. 카카오톡 채널이나 전화({SITE_CONFIG.phoneDisplay})로 문의해 주세요.
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={formStatus === 'submitting'}
                      aria-label="무료 견적 신청서 제출하기"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-banff-coral text-white font-extrabold text-base shadow-md hover:opacity-95 transition-opacity disabled:opacity-60"
                    >
                      <Send className="w-5 h-5" />
                      <span>
                        {formStatus === 'submitting' ? '전송 중...' : '무료 견적 신청하기'}
                      </span>
                    </button>
                    <a
                      href={SITE_CONFIG.kakaoChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="카카오톡 채널로 사진 상담하기"
                      className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#FEE500] text-[#191919] font-extrabold text-base hover:opacity-95 transition-opacity"
                    >
                      <MessageCircle className="w-5 h-5 fill-[#191919]" />
                      <span>카카오톡 사진 상담</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          실제 작업 상세 모달 팝업 (전·후 비교 & 공정 사진 갤러리)
         ========================================================= */}
      {selectedReport && (
        <div
          onClick={() => setSelectedReport(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-banff-navy rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-banff-mint"
          >
            {/* 모달 상단 헤더 */}
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold bg-banff-mint/70 text-banff-navy px-2.5 py-0.5 rounded-md">
                    {selectedReport.region}
                  </span>
                  <span className="text-xs font-bold text-banff-sky">{selectedReport.category}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-banff-navy mt-1">
                  {selectedReport.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                aria-label="상세창 닫기"
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-banff-navy"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 모달 본문 */}
            <div className="p-6 space-y-6">
              {/* 1. 상세 작업 리포트 */}
              <div className="grid sm:grid-cols-3 gap-3 bg-banff-ice/60 p-4 rounded-2xl border border-banff-mint/70 text-xs sm:text-sm">
                <div>
                  <span className="font-extrabold text-banff-coral block mb-1">오염 진단</span>
                  <p className="text-slate-700 leading-relaxed">{selectedReport.detailProblem}</p>
                </div>
                <div>
                  <span className="font-extrabold text-banff-sky block mb-1">투입 공정</span>
                  <p className="text-slate-700 leading-relaxed">{selectedReport.detailSolution}</p>
                </div>
                <div>
                  <span className="font-extrabold text-banff-navy block mb-1">케어 결과</span>
                  <p className="text-slate-700 leading-relaxed">{selectedReport.detailResult}</p>
                </div>
              </div>

              {/* 2. 단계별 실제 현장 작업 사진 갤러리 */}
              {selectedReport.gallery && selectedReport.gallery.length > 0 && (
                <div>
                  <h4 className="text-sm font-extrabold text-banff-navy mb-2.5">
                    실제 현장 작업 전·후 및 공정·오염수 추출 사진 ({selectedReport.gallery.length}장)
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedReport.gallery.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl overflow-hidden border border-slate-200 bg-white"
                      >
                        <img
                          src={REPORT_IMAGES[item.imageKey]}
                          alt={item.label}
                          className="w-full h-44 sm:h-52 object-cover"
                        />
                        <p className="p-2.5 text-xs font-bold text-banff-navy bg-slate-50">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 하단 액션 버튼 */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-slate-200">
                <a
                  href="#calculator"
                  onClick={() => setSelectedReport(null)}
                  className="flex-1 py-3 px-5 rounded-xl bg-banff-coral text-white font-extrabold text-sm text-center"
                >
                  동일 증상 예상 견적 계산하기
                </a>
                {selectedReport.blogUrl && (
                  <a
                    href={selectedReport.blogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-5 rounded-xl border border-banff-navy text-banff-navy font-bold text-sm inline-flex items-center justify-center gap-1.5 hover:bg-banff-ice"
                  >
                    <span>네이버 블로그 원문 보기</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

            {/* 푸터 */}
            <footer className="bg-slate-900 text-slate-300 py-10 text-xs sm:text-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6 items-start">
          <div className="space-y-1.5">
            <p className="text-base font-extrabold text-white">
              밴프클리닝 (BANFF CLEANING / BANFF PET CLEANING)
            </p>
            <p className="text-slate-400">
              매트리스·소파 습식 클리닝 | 반려동물 소변 바이오 케어 | 카페·숙박 B2B 위생 관리
            </p>
            <p className="text-slate-400 pt-1">
              출장 권역: {SITE_CONFIG.serviceAreas.join(' · ')}
            </p>
          </div>

          <div className="md:text-right space-y-1 text-slate-400">
            <p className="text-white font-bold">
              대표 상담: {SITE_CONFIG.phoneDisplay} / {SITE_CONFIG.phoneSubDisplay}
            </p>
            <p>상담 시간: 매일 10:00 ~ 22:00 (B2B 야간 작업 사전 예약 가능)</p>
          </div>
        </div>
      </footer>

      {/* 모바일 하단 3분할 플로팅 바 */}
      <MobileFloatingBar />
    </div>
  );
}

export default HomePage;
