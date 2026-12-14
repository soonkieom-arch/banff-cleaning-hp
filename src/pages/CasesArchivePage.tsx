import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Sparkles, ExternalLink, ChevronRight, ArrowLeft } from 'lucide-react';
import { Header } from '../components/Header';
import { MobileFloatingBar } from '../components/MobileFloatingBar';
import { useSeoMeta } from '../hooks/useSeoMeta';
import { REGIONAL_REPORTS, type RegionalReportItem } from '../data/banffData';

// HomePage와 동일한 현장 에셋 매핑
import hanamBefore1Img from '../assets/reports/hanam-1-before1.jpg';
import hanamWaterImg from '../assets/reports/hanam-6-water.jpg';
import godeokBeforeImg from '../assets/reports/godeok-1-before.jpg';
import godeokAfterImg from '../assets/reports/godeok-2-after.jpg';
import essaOverviewImg from '../assets/reports/essa-1-overview.jpg';
import essaExtractImg from '../assets/reports/essa-7-extract.jpg';
import unyangBeforeImg from '../assets/reports/unyang-1-before.jpg';
import unyangAfterImg from '../assets/reports/unyang-2-after.jpg';

const CASE_THUMBNAILS: Record<string, string> = {
  'hanam-before1': hanamBefore1Img,
  'hanam-water': hanamWaterImg,
  'godeok-before': godeokBeforeImg,
  'godeok-after': godeokAfterImg,
  'essa-overview': essaOverviewImg,
  'essa-extract': essaExtractImg,
  'unyang-before': unyangBeforeImg,
  'unyang-after': unyangAfterImg,
};

export function CasesArchivePage() {
  const [selectedRegion, setSelectedRegion] = useState<string>('전체');
  const navigate = useNavigate();

  useSeoMeta({
    title: '지역별·증상별 실제 방문 케어 사례 | 밴프클리닝',
    description:
      '서울 강동·하남, 경기 김포·일산 현장에서 직접 수행한 매트리스·패브릭 소파·반려동물 소변 오염 케어의 전·후 비교 및 오염수 추출 리포트입니다.',
    path: '/cases',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const regions = ['전체', ...Array.from(new Set(REGIONAL_REPORTS.map((r) => r.region)))];

  const filteredReports =
    selectedRegion === '전체'
      ? REGIONAL_REPORTS
      : REGIONAL_REPORTS.filter((r) => r.region === selectedRegion);

  const handleRequestSimilar = (report: RegionalReportItem) => {
    const prefill = `[작업 사례 참고 견적 문의]\n· 참고 사례: ${report.region} - ${report.title}\n· 증상/품목: ${report.category}\n· 희망 지역 및 규격: `;
    sessionStorage.setItem('banff_prefill_quote', prefill);
    navigate('/#quote');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-banff-navy pb-16 md:pb-0">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-b from-banff-mint/40 via-banff-ice to-white pt-8 pb-10 border-b border-banff-mint/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <nav aria-label="현재 위치" className="flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-4">
              <Link to="/" className="hover:text-banff-sky">홈</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-banff-navy">실제 케어 사례 리포트</span>
            </nav>

            <span className="text-xs font-extrabold uppercase tracking-wider text-banff-sky">
              REAL FIELD CASE REPORTS
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-banff-navy mt-1.5">
              지역별·증상별 실제 방문 케어 사례
            </h1>
            <p className="text-sm sm:text-base text-slate-700 mt-2.5 max-w-2xl leading-relaxed">
              서울·강동·하남, 김포·인천·일산 현장에서 직접 수행한 매트리스·소파·반려동물 소변 오염 케어의 진단 과정과 실제 결과를 투명하게 공개합니다.
            </p>

            {/* 권역 필터 탭 */}
            <div className="mt-6 flex flex-wrap gap-2">
              {regions.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                    selectedRegion === reg
                      ? 'bg-banff-navy text-white'
                      : 'bg-white border border-slate-300 text-banff-navy hover:border-banff-sky'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 사례 카드 리스트 (크롤러가 읽을 수 있도록 진단/공정/결과 텍스트 직접 노출) */}
        <section className="py-12 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            {filteredReports.map((report) => (
              <article
                key={report.id}
                className="rounded-3xl border border-slate-200 bg-banff-ice/40 overflow-hidden shadow-xs"
              >
                <div className="grid lg:grid-cols-12">
                  {/* 좌측 전/후 비교 사진 */}
                  {report.leftImageKey && report.rightImageKey && (
                    <div className="lg:col-span-5 grid grid-cols-2 gap-0.5 bg-slate-300 min-h-[220px]">
                      <div className="relative bg-slate-100">
                        <img
                          src={CASE_THUMBNAILS[report.leftImageKey]}
                          alt={`${report.region} ${report.leftBadge || '작업 전'}`}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-extrabold">
                          {report.leftBadge || '작업 전'}
                        </span>
                      </div>
                      <div className="relative bg-slate-100">
                        <img
                          src={CASE_THUMBNAILS[report.rightImageKey]}
                          alt={`${report.region} ${report.rightBadge || '작업 후'}`}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-banff-sky text-white text-[11px] font-extrabold">
                          {report.rightBadge || '작업 후'}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* 우측 상세 진단 및 결과 텍스트 */}
                  <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-banff-mint/70 text-banff-navy text-xs font-extrabold">
                          <MapPin className="w-3.5 h-3.5" />
                          {report.region}
                        </span>
                        <span className="text-xs font-bold text-banff-sky">{report.category}</span>
                      </div>

                      <h2 className="text-lg sm:text-xl font-extrabold text-banff-navy">
                        {report.title}
                      </h2>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">{report.summary}</p>

                      {report.detailProblem && (
                        <div className="mt-4 grid sm:grid-cols-3 gap-3 bg-white p-4 rounded-2xl border border-banff-mint/80 text-xs">
                          <div>
                            <span className="font-extrabold text-banff-coral block mb-1">1. 오염 진단</span>
                            <p className="text-slate-700 leading-relaxed">{report.detailProblem}</p>
                          </div>
                          <div>
                            <span className="font-extrabold text-banff-sky block mb-1">2. 투입 공정</span>
                            <p className="text-slate-700 leading-relaxed">{report.detailSolution}</p>
                          </div>
                          <div>
                            <span className="font-extrabold text-banff-navy block mb-1">3. 케어 결과</span>
                            <p className="text-slate-700 leading-relaxed">{report.detailResult}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-banff-navy">
                        <Sparkles className="w-4 h-4 text-banff-coral" />
                        <span>{report.metrics}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleRequestSimilar(report)}
                          className="px-4 py-2 rounded-xl bg-banff-coral text-white text-xs font-extrabold hover:opacity-95"
                        >
                          동일 증상 견적 문의하기
                        </button>
                        {report.blogUrl && (
                          <a
                            href={report.blogUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-banff-navy hover:border-banff-sky"
                          >
                            <span>블로그 상세 기록</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            <div className="pt-4 flex items-center justify-between">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-banff-navy hover:text-banff-sky"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>홈으로 돌아가기</span>
              </Link>
              <Link
                to="/blog"
                className="text-sm font-bold text-banff-sky hover:underline"
              >
                청소 관리 가이드 블로그 더보기 →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MobileFloatingBar />
    </div>
  );
}

export default CasesArchivePage;
