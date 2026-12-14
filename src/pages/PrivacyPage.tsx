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
      '밴프클리닝 온라인 견적 신청 및 방문 케어 상담을 위한 개인정보 수집·이용·보유·파기 기준 안내입니다.',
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
            <h2 className="font-extrabold text-banff-navy text-base">2. 개인정보의 보유 및 이용 기간</h2>
            <p className="text-slate-700">
              수집된 개인정보는 <strong>견적 상담 및 방문 케어 서비스 완료 후 6개월간 보관 후 지체 없이 파기</strong>합니다. 단, 전자상거래 등에서의 소비자보호에 관한 법률 등 관계 법령에 따라 보존할 필요가 있는 경우 해당 법령에서 정한 기간 동안 보관합니다.
            </p>
          </section>

          <section className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2 text-sm leading-relaxed">
            <h2 className="font-extrabold text-banff-navy text-base">3. 개인정보의 제3자 제공 및 처리 위탁</h2>
            <p className="text-slate-700">
              회사는 고객의 동의 없이 개인정보를 외부 업체에 판매하거나 제3자에게 제공하지 않습니다. 다만, 온라인 견적 폼 접수 데이터의 안정적인 이메일 전달을 위해 Web3Forms 전송 시스템을 이용합니다.
            </p>
          </section>

          <section className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2 text-sm leading-relaxed">
            <h2 className="font-extrabold text-banff-navy text-base">4. 정보주체의 권리 및 개인정보 보호책임자</h2>
            <p className="text-slate-700">
              고객은 언제든지 자신의 개인정보 열람·정정·삭제·처리정지를 요청할 수 있으며, 아래 연락처로 문의하시면 즉시 조치하겠습니다.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-700">
              <li><strong>개인정보 보호책임자:</strong> 밴프클리닝 대표</li>
              <li><strong>상담 연락처:</strong> {SITE_CONFIG.phoneDisplay} / {SITE_CONFIG.phoneSubDisplay} (매일 10:00 ~ 22:00)</li>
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
