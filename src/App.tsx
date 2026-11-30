import React, { useState } from 'react';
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
} from 'lucide-react';
import { Header } from './components/Header';
import { MobileFloatingBar } from './components/MobileFloatingBar';
import {
  SITE_CONFIG,
  PRICING_TABLE_DATA,
  FOUR_STEP_PROCESS,
  FAQ_ITEMS,
  REGIONAL_REPORTS,
} from './data/banffData';
import logoBanff from './assets/logo-banff.jpg';
import logoPet from './assets/logo-pet.png';

export function App() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleQuoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', SITE_CONFIG.web3FormsAccessKey);
    formData.append('subject', '[밴프클리닝] 홈페이지 신규 무료 견적 문의');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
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
          className="relative overflow-hidden bg-gradient-to-b from-banff-mint/45 via-banff-ice to-white pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-banff-mint/50"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              {/* 좌측 카피 & CTA */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-banff-navy text-white text-xs sm:text-sm font-bold shadow-xs">
                  <MapPin className="w-4 h-4 text-banff-mint" />
                  <span>김포 · 인천 · 일산 · 서울 전지역 출장 전문</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-banff-navy leading-[1.22]">
                  캐나다 밴프의 청정함 그대로,
                  <br />
                  <span className="text-banff-sky">매트리스·소파·반려동물</span>
                  <br />
                  4단계 바이오 습식 클리닝
                </h1>

                <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                  일반 세제로 지워지지 않는 <strong>강아지·고양이 소변 요산 악취</strong>부터
                  가정용 침대·패브릭 소파, 카페·숙박 B2B 정기 위생 관리까지.{' '}
                  <strong>365nm UV 정밀 진단 + 미국 전문 바이오 효소 + 140℃ 고온 스팀 습식 추출</strong>로
                  눈에 보이지 않는 오염까지 완벽하게 회수합니다.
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
                    <span>카톡으로 오염 사진 보내고 1분 견적받기</span>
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
                      <span>2번(통화중) {SITE_CONFIG.phoneSubDisplay}</span>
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
                    <span>수분 90% 회수 당일 건조</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-5 h-5 text-banff-sky shrink-0" />
                    <span>정찰제 투명 가격표 운영</span>
                  </div>
                </div>
              </div>

              {/* 우측 듀얼 브랜드 엠블럼 쇼케이스 */}
              <div className="lg:col-span-5">
                <div className="bg-white/90 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border-2 border-banff-mint shadow-xl">
                  <div className="grid grid-cols-2 gap-4 items-center">
                  <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-banff-ice border border-banff-mint/60">
                      <img
                        src={logoBanff}
                        alt="BANFF HOME & CAFE CLEANING 공식 로고"
                        className="w-28 h-28 sm:w-36 sm:h-36 object-contain rounded-xl"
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
                        className="w-28 h-28 sm:w-36 sm:h-36 object-contain rounded-xl"
                      />
                      <span className="mt-3 text-xs sm:text-sm font-extrabold text-banff-sky">
                        BANFF PET CLEANING
                      </span>
                      <span className="text-[11px] text-slate-600 mt-0.5">
                        반려동물 소변·바이오 특화
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 p-4 rounded-2xl bg-banff-navy text-white text-center">
                    <p className="text-xs sm:text-sm font-medium text-banff-mint">
                      출장비 0원 기본 권역 안내
                    </p>
                    <p className="text-sm sm:text-base font-bold mt-1">
                      김포 · 인천 · 일산 · 서울 강서/양천/마포/영등포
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
        <section id="services" className="py-16 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-sky">
                OUR SPECIALIZED SERVICES
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-banff-navy mt-2">
                오염 원인과 공간에 맞춘 3대 전문 케어 라인업
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3">
                단순 표면 세척이 아닌, 섬유 조직과 오염 성분을 분석하여 최적의 장비와 전용 제제를 투입합니다.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
              {/* 카드 1: 가정 케어 */}
              <article className="rounded-2xl border border-slate-200 bg-banff-ice/50 p-6 sm:p-7 flex flex-col justify-between hover:border-banff-sky transition-colors">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-banff-navy text-white flex items-center justify-center mb-5">
                    <Home className="w-6 h-6 text-banff-mint" />
                  </div>
                  <span className="text-xs font-bold text-banff-sky">BANFF HOME CARE (B2C)</span>
                  <h3 className="text-xl font-extrabold text-banff-navy mt-1">
                    가정용 매트리스 · 소파 딥클리닝
                  </h3>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    매일 피부에 닿는 침대 매트리스, 패브릭·아쿠아클린·천연가죽 소파 속 집먼지진드기, 땀, 피지,
                    음료 얼룩을 고온 스팀과 습식 추출로 깨끗하게 세탁합니다.
                  </p>
                  <ul className="mt-5 space-y-2 text-sm font-medium text-banff-navy">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>전 사이즈 매트리스(SS/Q/K/LK) 양면 케어</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>패브릭·기능성 원단 발수력 보존 세척</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>피톤치드 항균 코팅 및 진드기 기피 처리</span>
                    </li>
                  </ul>
                </div>
                <a
                  href="#pricing"
                  className="mt-6 inline-flex items-center justify-center w-full py-3 rounded-xl bg-white border border-banff-navy/20 text-banff-navy font-bold text-sm hover:bg-banff-navy hover:text-white transition-colors"
                >
                  가정 케어 표준 단가 확인
                </a>
              </article>

              {/* 카드 2: 반려동물 바이오 케어 (강조 카드) */}
              <article className="rounded-2xl border-2 border-banff-sky bg-white p-6 sm:p-7 shadow-lg flex flex-col justify-between relative">
                <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-banff-coral text-white text-xs font-extrabold">
                  반려가정 만족도 1위
                </div>
                <div>
                  <div className="w-12 h-12 rounded-xl bg-banff-sky text-white flex items-center justify-center mb-5">
                    <PawPrint className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-banff-coral">BANFF PET CLEANING</span>
                  <h3 className="text-xl font-extrabold text-banff-navy mt-1">
                    강아지·고양이 소변 바이오 집중 케어
                  </h3>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    반려동물이 마킹한 소변 속 불용성 요산(Uric Acid) 결정을 365nm UV 라이트로 찾아내고,
                    미국 전문 바이오 효소제로 분해하여 지린내 재발을 원천 차단합니다.
                  </p>
                  <ul className="mt-5 space-y-2 text-sm font-medium text-banff-navy">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-coral shrink-0" />
                      <span>365nm 특수 UV 라이트 숨은 소변 자국 탐지</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-coral shrink-0" />
                      <span>미국 전문 바이오 효소 심부 침투 요산 분해</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-coral shrink-0" />
                      <span>구토·배변 얼룩 및 펫 러그·방석 동시 케어</span>
                    </li>
                  </ul>
                </div>
                <a
                  href="#quote"
                  className="mt-6 inline-flex items-center justify-center w-full py-3 rounded-xl bg-banff-coral text-white font-extrabold text-sm hover:opacity-95 transition-opacity"
                >
                  반려동물 오염 집중 견적 문의
                </a>
              </article>

              {/* 카드 3: 상업·숙박 B2B */}
              <article className="rounded-2xl border border-slate-200 bg-banff-ice/50 p-6 sm:p-7 flex flex-col justify-between hover:border-banff-sky transition-colors">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-banff-navy text-white flex items-center justify-center mb-5">
                    <Building2 className="w-6 h-6 text-banff-mint" />
                  </div>
                  <span className="text-xs font-bold text-banff-sky">BANFF COMMERCIAL (B2B)</span>
                  <h3 className="text-xl font-extrabold text-banff-navy mt-1">
                    카페 · 호텔 · 공유오피스 정기 위생 케어
                  </h3>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    카페 패브릭 의자·붙박이 소파의 커피 얼룩과 숙박업소 객실 매트리스를 매장 영업시간에
                    지장 없도록 야간·오픈 전 맞춤 방문하여 관리합니다.
                  </p>
                  <ul className="mt-5 space-y-2 text-sm font-medium text-banff-navy">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>10석 이상 대량 작업 B2B 특별 할인 단가</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>야간·새벽·휴무일 맞춤 스케줄링 지원</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0" />
                      <span>전자세금계산서 및 위생 관리 확인서 발급</span>
                    </li>
                  </ul>
                </div>
                <a
                  href="#quote"
                  className="mt-6 inline-flex items-center justify-center w-full py-3 rounded-xl bg-white border border-banff-navy/20 text-banff-navy font-bold text-sm hover:bg-banff-navy hover:text-white transition-colors"
                >
                  B2B 정기·대량 견적 요청
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 3: HTML 텍스트 표준 가격표 (AI 크롤링 최적화)
           ========================================================= */}
        <section id="pricing" className="py-16 sm:py-20 bg-banff-ice border-y border-banff-mint/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-sky">
                TRANSPARENT STANDARD PRICING
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-banff-navy mt-2">
                밴프클리닝 투명 정찰제 표준 가격표
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3">
                현장에서 무리한 추가 요금을 요구하지 않습니다. 오염 범위와 품목 사이즈에 따른 표준 요금을 확인하세요.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md border border-banff-mint overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-banff-navy text-white text-xs sm:text-sm">
                      <th className="py-4 px-4 sm:px-6 font-bold">구분</th>
                      <th className="py-4 px-4 sm:px-6 font-bold">서비스 품목</th>
                      <th className="py-4 px-4 sm:px-6 font-bold">규격 / 기준</th>
                      <th className="py-4 px-4 sm:px-6 font-bold">표준 요금 (VAT 별도)</th>
                      <th className="py-4 px-4 sm:px-6 font-bold">포함 공정 및 비고</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                    {PRICING_TABLE_DATA.map((row, idx) => (
                      <tr key={idx} className="hover:bg-banff-ice/60 transition-colors">
                        <td className="py-4 px-4 sm:px-6 font-bold text-banff-sky whitespace-nowrap">
                          {row.category}
                        </td>
                        <td className="py-4 px-4 sm:px-6 font-extrabold text-banff-navy">
                          {row.serviceName}
                        </td>
                        <td className="py-4 px-4 sm:px-6 text-slate-700">{row.spec}</td>
                        <td className="py-4 px-4 sm:px-6 font-extrabold text-banff-coral whitespace-nowrap">
                          {row.standardPrice}
                        </td>
                        <td className="py-4 px-4 sm:px-6 text-slate-600">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600 px-1">
              <p>
                * 매트리스 + 소파 또는 2개 품목 이상 동시 신청 시 <strong>세트 결합 10% 추가 할인</strong>이 적용됩니다.
              </p>
              <p>
                * 오염 면적 및 원단 재질에 따라 사진을 보내주시면 정확한 확정 견적을 안내해 드립니다.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 4: 4단계 바이오 습식 추출 공정
           ========================================================= */}
        <section id="process" className="py-16 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-sky">
                4-STEP BIO EXTRACTION SYSTEM
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-banff-navy mt-2">
                악취와 세균을 뿌리 뽑는 4단계 바이오 정밀 공정
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3">
                단순 물청소나 스팀만 쏘는 방식은 오염물을 스펀지 안쪽으로 더 깊이 밀어 넣습니다.
                밴프클리닝은 분해 후 즉시 흡입 추출하는 표준 프로토콜을 준수합니다.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {FOUR_STEP_PROCESS.map((item) => (
                <article
                  key={item.step}
                  className="p-6 sm:p-7 rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-banff-sky transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-lg bg-banff-navy text-banff-mint text-xs font-extrabold tracking-wide">
                      {item.step}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-banff-ice text-banff-sky text-xs font-bold">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-banff-navy">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-banff-sky mt-1">
                    {item.subtitle}
                  </p>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 5: FAQ 가이드북 아코디언 (AI 크롤링 친화적 details 태그)
           ========================================================= */}
        <section id="faq" className="py-16 sm:py-20 bg-banff-ice border-y border-banff-mint/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-sky">
                FAQ GUIDEBOOK
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-banff-navy mt-2">
                자주 묻는 질문 & 클리닝 가이드북
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3">
                반려동물 소변 냄새 제거 원리, 건조 시간, 약품 안전성 등 고객님들이 가장 궁금해하시는 내용을 정리했습니다.
              </p>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((faq, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className="group rounded-2xl bg-white border border-banff-mint/80 shadow-xs overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none font-extrabold text-banff-navy text-sm sm:text-base select-none">
                    <span className="flex items-start gap-2.5">
                      <span className="text-banff-sky font-black">Q.</span>
                      <span>{faq.question}</span>
                    </span>
                    <ChevronDown className="w-5 h-5 text-banff-sky shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm text-slate-700 leading-relaxed border-t border-slate-100">
                    <div className="pt-4 flex items-start gap-2.5">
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
            SECTION 6: 서울·인천·일산·김포 지역별 작업 리포트
           ========================================================= */}
        <section id="reports" className="py-16 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-sky">
                REGIONAL CASE REPORTS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-banff-navy mt-2">
                서울 · 인천 · 일산 · 김포 실제 현장 케어 리포트
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3">
                서울 수도권 거점 출장 시스템으로 각 지역 가정과 매장의 오염 문제를 해결한 실제 작업 기록입니다.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {REGIONAL_REPORTS.map((report, idx) => (
                <article
                  key={idx}
                  className="p-6 rounded-2xl border border-slate-200 bg-banff-ice/40 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-banff-navy bg-banff-mint/60 px-2.5 py-1 rounded-md">
                        <MapPin className="w-3.5 h-3.5 text-banff-navy" />
                        {report.region}
                      </span>
                      <span className="text-xs font-bold text-banff-sky">{report.category}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-banff-navy">
                      {report.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {report.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center gap-2 text-xs font-bold text-banff-navy">
                    <Sparkles className="w-4 h-4 text-banff-coral shrink-0" />
                    <span>{report.metrics}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 7: Web3Forms 무료 이메일 견적 신청 폼 (AI 에이전트 자동 입력 최적화)
           ========================================================= */}
        <section id="quote" aria-label="무료 온라인 견적 및 방문 일정 예약 폼" className="py-16 sm:py-20 bg-banff-navy text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-extrabold uppercase tracking-wider text-banff-mint">
                FAST & FREE ESTIMATE · AI AGENT READY
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
                무료 온라인 견적 및 방문 일정 문의
              </h2>
              <p className="text-sm sm:text-base text-slate-200 mt-3">
                아래 항목을 남겨주시면 담당 매니저 확인 후 빠르게 확정 견적과 방문 가능 일정을 연락드립니다.
                본 업체는 <strong>피클(Pickle) 등 AI 개인 비서를 통한 대리 견적 접수 및 전화 문의</strong>도 동일하게 환영합니다.
              </p>
            </div>

            <div className="bg-white text-banff-navy rounded-3xl p-6 sm:p-10 shadow-2xl">
              {formStatus === 'success' ? (
                <div role="status" aria-live="polite" className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-banff-mint/50 text-banff-navy flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9 text-banff-sky" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-banff-navy">
                    견적 문의가 정상적으로 접수되었습니다!
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
                    남겨주신 내용을 확인하여 영업시간 기준 30분 이내에 연락드리겠습니다.
                    급하신 경우 전화({SITE_CONFIG.phoneDisplay}) 또는 카카오톡 채널로 바로 문의해 주세요.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormStatus('idle')}
                    className="mt-4 px-6 py-3 rounded-xl bg-banff-navy text-white font-bold text-sm"
                  >
                    추가 문의 작성하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} aria-label="밴프클리닝 견적 신청 양식" className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="quote-name" className="block text-xs font-extrabold text-banff-navy mb-1.5">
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
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-banff-sky"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-phone" className="block text-xs font-extrabold text-banff-navy mb-1.5">
                        연락처 (휴대폰) *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        aria-label="연락처 휴대폰 번호"
                        required
                        placeholder="예: 010-1234-5678"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-banff-sky"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="quote-region" className="block text-xs font-extrabold text-banff-navy mb-1.5">
                        방문 지역 (시/구/동) *
                      </label>
                      <input
                        id="quote-region"
                        type="text"
                        name="region"
                        autoComplete="address-level2"
                        aria-label="방문 희망 지역 시 구 동"
                        required
                        placeholder="예: 김포시 운양동 / 인천 청라 / 일산 백석동"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-banff-sky"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-service" className="block text-xs font-extrabold text-banff-navy mb-1.5">
                        희망 케어 서비스 선택 *
                      </label>
                      <select
                        id="quote-service"
                        name="service_type"
                        aria-label="희망 케어 서비스 선택"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-banff-sky"
                      >
                        <option value="반려동물 소변·오염 바이오 케어">
                          [BANFF PET] 반려동물 소변·오염 바이오 집중 케어
                        </option>
                        <option value="가정용 매트리스 습식·스팀 클리닝">
                          [가정 B2C] 매트리스 습식 + 고온 스팀 클리닝
                        </option>
                        <option value="가정용 패브릭/가죽 소파 클리닝">
                          [가정 B2C] 패브릭·아쿠아클린·가죽 소파 클리닝
                        </option>
                        <option value="매트리스 + 소파 세트 결합 케어">
                          [세트 할인] 매트리스 + 소파 동시 케어
                        </option>
                        <option value="카페·숙박·오피스 B2B 정기/대량 케어">
                          [상업 B2B] 카페 의자·숙박업소 정기/대량 케어
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="quote-date" className="block text-xs font-extrabold text-banff-navy mb-1.5">
                        희망 방문 날짜
                      </label>
                      <input
                        id="quote-date"
                        type="date"
                        name="preferred_date"
                        aria-label="희망 방문 날짜"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-banff-sky"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-time" className="block text-xs font-extrabold text-banff-navy mb-1.5">
                        희망 방문 시간대
                      </label>
                      <select
                        id="quote-time"
                        name="preferred_time"
                        aria-label="희망 방문 시간대"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-banff-sky"
                      >
                        <option value="시간 무관 (빠른 일정 우선)">시간 무관 (빠른 일정 우선)</option>
                        <option value="오전 (09:00 ~ 12:00)">오전 (09:00 ~ 12:00)</option>
                        <option value="오후 (13:00 ~ 17:00)">오후 (13:00 ~ 17:00)</option>
                        <option value="저녁 (18:00 ~ 21:00)">저녁 (18:00 ~ 21:00)</option>
                        <option value="B2B 야간·새벽 (21:00 이후)">B2B 야간·새벽 (매장 마감 후)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-message" className="block text-xs font-extrabold text-banff-navy mb-1.5">
                      상세 오염 내용 및 요청사항
                    </label>
                    <textarea
                      id="quote-message"
                      name="message"
                      aria-label="상세 오염 내용 및 요청사항"
                      rows={4}
                      placeholder="예: 퀸 사이즈 매트리스에 강아지 소변 얼룩이 2곳 있고 냄새가 납니다. 주차 가능합니다."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-banff-sky"
                    />
                  </div>

                  {formStatus === 'error' && (
                    <p role="alert" className="text-xs font-bold text-red-600">
                      전송 중 오류가 발생했습니다. Web3Forms Access Key 설정을 확인하거나 카카오톡 채널로 문의해 주세요.
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={formStatus === 'submitting'}
                      aria-label="무료 견적 신청서 제출하기"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-banff-coral text-white font-extrabold text-base shadow-md hover:opacity-95 transition-opacity disabled:opacity-60"
                    >
                      <Send className="w-5 h-5" />
                      <span>
                        {formStatus === 'submitting' ? '견적 요청 전송 중...' : '무료 견적 신청하기'}
                      </span>
                    </button>
                    <a
                      href={SITE_CONFIG.kakaoChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="카카오톡 채널로 사진 상담하기"
                      className="inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-[#FEE500] text-[#191919] font-extrabold text-base hover:opacity-95 transition-opacity"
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

      {/* 푸터 (사업자 및 AI 검색 크롤링용 요약 정보) */}
      <footer className="bg-slate-900 text-slate-300 py-12 text-xs sm:text-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-2">
            <p className="text-base font-extrabold text-white">
              밴프클리닝 (BANFF CLEANING / BANFF PET CLEANING)
            </p>
            <p className="text-slate-400">
              매트리스·소파 습식 클리닝 | 반려동물 소변 요산 바이오 효소 분해 | 카페·숙박 B2B 정기 위생 관리
            </p>
            <p className="text-slate-400 pt-2">
              출장 서비스 권역: {SITE_CONFIG.serviceAreas.join(' · ')}
            </p>
          </div>

          <div className="md:text-right space-y-1.5 text-slate-400">
            <p className="text-white font-bold">
              대표 상담: {SITE_CONFIG.phoneDisplay} / 통화 중 직통: {SITE_CONFIG.phoneSubDisplay}
            </p>
            <p>상담 시간: 평일·주말 08:00 ~ 22:00 (B2B 야간 작업 사전 예약 가능)</p>
          </div>
        </div>
      </footer>

      {/* 모바일 하단 3분할 플로팅 바 */}
      <MobileFloatingBar />
    </div>
  );
}

export default App;