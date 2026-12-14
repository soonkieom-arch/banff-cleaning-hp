import { useEffect } from 'react';
import { Link, useParams, Navigate, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { Header } from '../components/Header';
import { MobileFloatingBar } from '../components/MobileFloatingBar';
import { BanffQuoteCalculator } from '../components/BanffQuoteCalculator';
import { useSeoMeta } from '../hooks/useSeoMeta';
import { SERVICE_PAGES, type ServicePageData } from '../data/servicePagesData';
import { SITE_CONFIG } from '../data/banffData';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const service: ServicePageData | undefined =
    slug && slug in SERVICE_PAGES
      ? SERVICE_PAGES[slug as ServicePageData['slug']]
      : undefined;

  useSeoMeta({
    title: service
      ? `${service.title} | 밴프클리닝 (BANFF CLEANING)`
      : '전문 클리닝 서비스 | 밴프클리닝',
    description: service
      ? `${service.subtitle}. ${service.description}`
      : '서울·인천·경기 출장 매트리스·소파·반려동물 소변 바이오 습식 클리닝.',
    path: service ? `/services/${service.slug}` : '/services/mattress',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [service]);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const handleApplyFromDetail = (summaryText: string) => {
    sessionStorage.setItem('banff_prefill_quote', summaryText);
    navigate('/#quote');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-banff-navy pb-16 md:pb-0">
      <Header />

      <main className="flex-1">
        {/* 상단 브레드크럼 및 히어로 */}
        <section className="bg-gradient-to-b from-banff-mint/40 via-banff-ice to-white pt-8 pb-12 border-b border-banff-mint/60">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <nav aria-label="현재 위치" className="flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-5">
              <Link to="/" className="hover:text-banff-sky">홈</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span>전문 서비스</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-banff-navy">{service.title}</span>
            </nav>

            <span className="inline-block px-3 py-1 rounded-full bg-banff-navy text-banff-mint text-xs font-extrabold">
              {service.badge}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-banff-navy mt-3 leading-tight">
              {service.title}
            </h1>
            <p className="text-sm sm:text-base font-bold text-banff-sky mt-2">
              {service.subtitle}
            </p>
            <p className="text-sm sm:text-base text-slate-700 mt-4 leading-relaxed max-w-3xl">
              {service.description}
            </p>

            {/* 핵심 특장점 */}
            <div className="mt-6 grid sm:grid-cols-3 gap-3">
              {service.highlights.map((point, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white border border-banff-mint shadow-xs text-xs sm:text-sm font-bold text-banff-navy"
                >
                  <CheckCircle2 className="w-4 h-4 text-banff-sky shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* 빠른 상담 CTA */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#service-calculator"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-banff-coral text-white font-extrabold text-sm shadow-sm hover:opacity-95"
              >
                이 서비스 예상 견적 계산하기
              </a>
              <a
                href={SITE_CONFIG.kakaoChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-[#FEE500] text-[#191919] font-extrabold text-sm"
              >
                <MessageCircle className="w-4 h-4 fill-[#191919]" />
                <span>카톡 사진 1분 견적</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-banff-navy text-white font-bold text-sm"
              >
                <Phone className="w-4 h-4 text-banff-mint" />
                <span>서울·강동·하남 {SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={SITE_CONFIG.phoneSubHref}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white border border-banff-navy text-banff-navy font-bold text-sm"
              >
                <Phone className="w-4 h-4 text-banff-sky" />
                <span>김포·인천·일산 {SITE_CONFIG.phoneSubDisplay}</span>
              </a>
            </div>
          </div>
        </section>

        {/* 품목별 HTML 정찰제 가격표 */}
        <section className="py-12 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-banff-navy mb-4">
              {service.title} 표준 요금표 (VAT 별도)
            </h2>
            <div className="rounded-2xl border border-banff-mint overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-banff-navy text-white text-xs sm:text-sm">
                      <th className="py-3 px-4 font-bold">품목</th>
                      <th className="py-3 px-4 font-bold">규격 / 기준</th>
                      <th className="py-3 px-4 font-bold">표준 요금</th>
                      <th className="py-3 px-4 font-bold">예상 소요</th>
                      <th className="py-3 px-4 font-bold">포함 공정 및 비고</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                    {service.pricingRows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-banff-ice/50">
                        <td className="py-3 px-4 font-extrabold text-banff-navy">{row.item}</td>
                        <td className="py-3 px-4 text-slate-700">{row.spec}</td>
                        <td className="py-3 px-4 font-extrabold text-banff-coral whitespace-nowrap">{row.price}</td>
                        <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{row.duration}</td>
                        <td className="py-3 px-4 text-slate-600">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="mt-2.5 text-xs text-slate-500">
              * 2개 품목 이상 동시 신청 시 10% 세트 할인 적용 · 희망 예산대에 맞춘 단면/부분 집중 케어 조율 상담 가능
            </p>
          </div>
        </section>

        {/* 전용 4단계 공정 */}
        <section className="py-12 bg-banff-ice border-y border-banff-mint/60">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-banff-navy mb-5">
              진행 공정 안내
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {service.processSummary.map((p) => (
                <div key={p.step} className="p-5 rounded-2xl bg-white border border-slate-200">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-banff-navy text-banff-mint text-xs font-extrabold">
                    {p.step}
                  </span>
                  <h3 className="text-base font-extrabold text-banff-navy mt-2">{p.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{p.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 해당 품목이 자동 선택된 실시간 계산기 */}
        <section id="service-calculator" className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <BanffQuoteCalculator
              defaultCheckedItem={service.defaultItemId}
              defaultChairsEnabled={service.defaultChairsEnabled}
              onApplyQuote={handleApplyFromDetail}
              heading={`${service.title} 예상 견적 계산기`}
            />
          </div>
        </section>

        {/* 품목별 자주 묻는 질문 */}
        <section className="py-12 bg-banff-ice border-t border-banff-mint/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
            <h2 className="text-xl font-extrabold text-banff-navy">자주 묻는 질문</h2>
            {service.faqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white border border-banff-mint">
                <p className="font-extrabold text-banff-navy text-sm sm:text-base">Q. {faq.q}</p>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">A. {faq.a}</p>
              </div>
            ))}

            {/* 다른 전문 서비스 바로가기 */}
            <div className="pt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-banff-navy hover:text-banff-sky"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>메인 화면 전체 보기</span>
              </Link>
              <div className="flex flex-wrap gap-2">
                {Object.values(SERVICE_PAGES)
                  .filter((item) => item.slug !== service.slug)
                  .map((other) => (
                    <Link
                      key={other.slug}
                      to={`/services/${other.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-banff-navy hover:border-banff-sky"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-banff-sky" />
                      <span>{other.title}</span>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <MobileFloatingBar />
    </div>
  );
}

export default ServiceDetailPage;
