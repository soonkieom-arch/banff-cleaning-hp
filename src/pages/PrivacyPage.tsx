import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Header } from '../components/Header';
import { MobileFloatingBar } from '../components/MobileFloatingBar';
import { useSeoMeta } from '../hooks/useSeoMeta';
import { SITE_CONFIG } from '../data/banffData';

export function PrivacyPage() {
  useSeoMeta({
    title: '개인정보처리방침 | 밴프클리닝 (BANFF CLEANING)',
    description:
      '밴프클리닝 온라인 견적 신청 및 방문 케어 상담을 위한 개인정보 수집·이용·보유·파기 절차 및 정보주체 권리 안내입니다.',
    path: '/privacy',
  });

  return (
    <div className="min-h-screen flex flex-col bg-white text-banff-navy pb-16 md:pb-0">
      <Header />

      <main className="flex-1 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-banff-ice text-banff-sky text-xs font-extrabold">
            <ShieldCheck className="w-4 h-4" />
            <span>PRIVACY POLICY</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-banff-navy">
            개인정보처리방침
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            밴프클리닝(이하 &apos;회사&apos;)은 「개인정보 보호법」 제30조에 따라 고객의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 다음과 같이 개인정보처리방침을 수립·공개합니다.
          </p>

          <section className="p-5 rounded-2xl border border-slate-200 bg-banff-ice/40 space-y-3 text-sm leading-relaxed">
            <h2 className="font-extrabold text-banff-navy text-base">1. 개인정보의 수집·이용 목적 및 항목</h2>
            <p className="text-slate-700">
              회사는 온라인 견적 산출, 방문 출장 가능 여부 확인, 예약 일정 안내 및 현장 방문 케어 서비스 제공을 위해 최소한의 개인정보만을 수집합니다.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-700">
              <li><strong>필수 수집 항목:</strong> 성함(또는 업체명), 연락처(휴대폰 번호), 방문 희망 지역(시/구/동), 희망 케어 서비스</li>
              <li><strong>선택 수집 항목:</strong> 희망 예산대, 희망 방문 날짜 및 시간대, 오염 상세 내용 및 요청사항</li>
            </ul>
          </section>

          <section className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2 text-sm leading-relaxed">
            <h2 className="font-extrabold text-banff-navy text-base">2. 개인정보의 보유 기간 및 파기 절차·방법</h2>
            <p className="text-slate-700">
              수집된 개인정보는 <strong>견적 상담 및 방문 케어 서비스 완료 후 6개월간 보관 후 지체 없이 파기</strong>합니다. 단, 관계 법령에 따라 보존할 필요가 있는 경우 해당 법령이 정한 기간 동안 보관합니다.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-700">
              <li><strong>파기 절차:</strong> 보유 기간이 경과하거나 처리 목적이 달성된 개인정보는 내부 확인 후 즉시 파기 대상으로 선정하여 삭제합니다.</li>
              <li><strong>파기 방법:</strong> 전자적 파일 형태로 저장된 개인정보는 기록을 재생할 수 없는 기술적 방법을 사용하여 영구 삭제하며, 종이 문서에 출력된 개인정보는 분쇄기로 분쇄하거나 소각하여 파기합니다.</li>
            </ul>
          </section>

          <section className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2 text-sm leading-relaxed">
            <h2 className="font-extrabold text-banff-navy text-base">3. 개인정보의 제3자 제공 및 처리 위탁</h2>
            <p className="text-slate-700">
              회사는 고객의 동의 없이 개인정보를 외부 업체에 판매하거나 제3자에게 제공하지 않습니다. 다만, 온라인 견적 폼 접수 데이터의 안정적인 이메일 전달을 위해 Web3Forms 전송 시스템을 이용합니다.
            </p>
          </section>

          <section className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2 text-sm leading-relaxed">
            <h2 className="font-extrabold text-banff-navy text-base">4. 쿠키(Cookie) 및 자동 수집 장치의 설치·운영 안내</h2>
            <p className="text-slate-700">
              회사는 이용자의 개인정보를 추적하거나 맞춤형 광고를 제공하기 위한 별도의 쿠키(Cookie)를 저장·운영하지 않습니다. 다만, 페이지 간 견적 내용 임시 전달을 위해 브라우저 세션 스토리지(sessionStorage)가 일시 사용될 수 있으며 브라우저 종료 시 자동 삭제됩니다.
            </p>
          </section>

          <section className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2 text-sm leading-relaxed">
            <h2 className="font-extrabold text-banff-navy text-base">5. 정보주체 및 법정대리인의 권리·의무와 행사 방법</h2>
            <p className="text-slate-700">
              고객(정보주체)은 언제든지 자신의 개인정보 열람·정정·삭제·처리정지를 요구할 수 있으며, 정보주체의 법정대리인이나 위임을 받은 대리인을 통해서도 권리를 행사할 수 있습니다. 전화 또는 카카오톡 채널로 요청하시면 본인 확인 후 지체 없이 조치하겠습니다.
            </p>
          </section>

          <section className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2 text-sm leading-relaxed">
            <h2 className="font-extrabold text-banff-navy text-base">6. 개인정보 보호책임자 및 권익침해 구제방법</h2>
            <ul className="list-disc pl-5 space-y-1 text-slate-700">
              <li><strong>개인정보 보호책임자:</strong> 밴프클리닝 대표자</li>
              <li><strong>사업장 거점:</strong> 경기도 김포시 장기동 (수도권 전역 출장 방문)</li>
              <li><strong>상담 연락처:</strong> {SITE_CONFIG.phoneDisplay} / {SITE_CONFIG.phoneSubDisplay} (매일 10:00 ~ 22:00)</li>
              <li><strong>권익침해 구제기관:</strong> 개인정보분쟁조정위원회(1833-6972), 개인정보침해신고센터(118), 대검찰청(1301), 경찰청(182)</li>
              <li><strong>시행일자:</strong> 2026년 12월 1일</li>
            </ul>
          </section>

          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-banff-navy hover:text-banff-sky"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>홈으로 돌아가기</span>
            </Link>
          </div>
        </div>
      </main>

      <MobileFloatingBar />
    </div>
  );
}

export default PrivacyPage;
