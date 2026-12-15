import { Link } from 'react-router-dom';
import { Home, Calculator } from 'lucide-react';
import { Header } from '../components/Header';
import { MobileFloatingBar } from '../components/MobileFloatingBar';
import { useSeoMeta } from '../hooks/useSeoMeta';

export function NotFoundPage() {
  useSeoMeta({
    title: '페이지를 찾을 수 없습니다 (404) | 밴프클리닝',
    description: '요청하신 페이지를 찾을 수 없습니다. 밴프클리닝 홈 또는 실시간 예상 견적 계산기를 이용해 주세요.',
    path: '/404',
    noindex: true,
  });

  return (
    <div className="min-h-screen flex flex-col bg-white text-banff-navy pb-16 md:pb-0">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full text-center space-y-4">
          <p className="text-xs font-extrabold tracking-widest text-banff-sky">404 NOT FOUND</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-banff-navy">
            요청하신 페이지를 찾을 수 없습니다
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            주소가 변경되었거나 삭제된 페이지입니다. 아래 버튼을 통해 서비스 안내와 실시간 예상 견적을 확인해 주세요.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row gap-2.5 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-banff-navy text-white font-bold text-sm"
            >
              <Home className="w-4 h-4" />
              <span>홈으로 이동</span>
            </Link>
            <Link
              to="/#calculator"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-banff-coral text-white font-bold text-sm"
            >
              <Calculator className="w-4 h-4" />
              <span>예상 견적 계산하기</span>
            </Link>
          </div>
        </div>
      </main>
      <MobileFloatingBar />
    </div>
  );
}

export default NotFoundPage;
