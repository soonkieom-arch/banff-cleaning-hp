// scripts/prerender.mjs
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');
const ORIGIN = 'https://banffcleaning.co.kr';

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('[prerender] dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf-8');

const ROUTES = [
  {
    route: '/services/mattress',
    title: '침대 매트리스 습식·고온 스팀 클리닝 | 밴프클리닝 (BANFF CLEANING)',
    description:
      '양면 건·습식 추출, 집먼지진드기·각질 제거, 140℃ 고온 스팀, 피톤치드 항균 마감. SS 6만원·Q 8만원·K 9만원·LK 10만원(VAT 별도). 서울·인천·경기 출장.',
    schemaType: 'Service',
    serviceName: '침대 매트리스 습식·고온 스팀 클리닝',
    priceRange: '₩60,000 - ₩100,000',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>침대 매트리스 습식·고온 스팀 클리닝</h1>
        <p>양면 집진 · 진드기·각질 제거 · 140℃ 고온 스팀 · 피톤치드 마감 (서울·인천·경기 전 지역 출장)</p>
        <h2>매트리스 표준 요금표 (VAT 별도)</h2>
        <table>
          <thead><tr><th>규격</th><th>표준 요금</th><th>예상 소요</th><th>포함 공정</th></tr></thead>
          <tbody>
            <tr><td>SS 슈퍼싱글</td><td>60,000원</td><td>약 60분</td><td>양면 건·습식 + 스팀 + 피톤치드</td></tr>
            <tr><td>Q 퀸</td><td>80,000원</td><td>약 70분</td><td>양면 건·습식 + 스팀 + 피톤치드</td></tr>
            <tr><td>K 킹</td><td>90,000원</td><td>약 80분</td><td>양면 건·습식 + 스팀 + 피톤치드</td></tr>
            <tr><td>LK 라지킹</td><td>100,000원</td><td>약 90분</td><td>양면 건·습식 + 스팀 + 피톤치드</td></tr>
          </tbody>
        </table>
        <p>2개 품목 이상 동시 신청 시 10% 세트 할인 적용 · 희망 예산에 맞춘 수면면 집중 케어 조율 상담 가능</p>
        <p>상담 문의 (매일 10:00~22:00): 서울·강동·하남 010-3119-4546 / 김포·인천·일산 010-5661-3148</p>
      </main>
    `,
  },
  {
    route: '/services/sofa',
    title: '패브릭·아쿠아클린·천연가죽 소파 클리닝 | 밴프클리닝 (BANFF CLEANING)',
    description:
      '기능성 패브릭(아쿠아클린·에싸) 발수 보존 습식 세척 및 천연 가죽 보습 코팅. 패브릭 3인 8만원·4인 11만원·카우치 15만원(VAT 별도). 수도권 출장.',
    schemaType: 'Service',
    serviceName: '패브릭·아쿠아클린·천연가죽 소파 클리닝',
    priceRange: '₩80,000 - ₩160,000',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>패브릭·기능성 원단·천연가죽 소파 클리닝</h1>
        <p>에싸(ESSA)·자코모 등 기능성 원단 발수 보존 세척 및 천연 가죽 보습 코팅</p>
        <h2>소파 표준 요금표 (VAT 별도)</h2>
        <table>
          <thead><tr><th>품목</th><th>규격</th><th>표준 요금</th><th>비고</th></tr></thead>
          <tbody>
            <tr><td>패브릭·아쿠아클린 소파</td><td>3인용</td><td>80,000원</td><td>좌방석·등받이·팔걸이 습식 추출</td></tr>
            <tr><td>패브릭·아쿠아클린 소파</td><td>4인용</td><td>110,000원</td><td>전체 습식 추출 + 스팀 살균</td></tr>
            <tr><td>패브릭·아쿠아클린 소파</td><td>카우치형</td><td>150,000원</td><td>카우치 포함 전체 풀공정</td></tr>
            <tr><td>천연 가죽 소파</td><td>3인 / 4인 / 4인이상</td><td>9만 / 12만 / 16만원</td><td>가죽 전용 세정 + 보습 코팅</td></tr>
          </tbody>
        </table>
        <p>상담 문의 (매일 10:00~22:00): 서울·강동·하남 010-3119-4546 / 김포·인천·일산 010-5661-3148</p>
      </main>
    `,
  },
  {
    route: '/services/pet-care',
    title: '강아지·고양이 소변 악취 분해 바이오 케어 | 밴프 펫 클리닝',
    description:
      '반려동물 소변 요산 결정 전용 바이오 효소 분해 및 심부 습식 추출. 펫존 추가 30,000~70,000원, 집중 바이오 케어 80,000원(VAT 별도).',
    schemaType: 'Service',
    serviceName: '반려동물 소변·악취 바이오 분해 케어',
    priceRange: '₩30,000 - ₩180,000',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>강아지·고양이 소변 악취 분해 바이오 케어</h1>
        <p>일반 세제로 지워지지 않는 요산 결정을 반려동물 무해 바이오 효소로 분해 후 심부 습식 추출합니다.</p>
        <ul>
          <li>펫존·방석 케어 추가: 30,000 ~ 70,000원 (본품 케어 시 추가 옵션)</li>
          <li>소변·악취 집중 바이오 케어: 80,000원 (약 60분, 요산 분해 + 심부 추출)</li>
          <li>Q 매트리스 + 펫 집중 세트: 144,000원 (2품목 10% 세트 할인 적용가)</li>
        </ul>
        <p>상담 문의 (매일 10:00~22:00): 서울·강동·하남 010-3119-4546 / 김포·인천·일산 010-5661-3148</p>
      </main>
    `,
  },
  {
    route: '/services/b2b',
    title: '카페 의자 · 숙박업소 · 오피스 정기 위생 케어 (B2B) | 밴프클리닝',
    description:
      '카페 패브릭 의자 10석 이상 개당 12,000원, 붙박이 소파, 숙박업소 객실 매트리스 일괄 세척. 야간·오픈 전 방문 및 전자세금계산서 발급.',
    schemaType: 'Service',
    serviceName: '카페·숙박업소·오피스 B2B 정기 위생 케어',
    priceRange: '₩12,000~',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>카페 의자 · 숙박업소 · 오피스 정기 위생 케어 (B2B)</h1>
        <p>영업에 지장이 없도록 매장 마감 후 야간·오픈 전 새벽 시간대 방문 케어를 지원합니다.</p>
        <ul>
          <li>카페 의자·사무용 의자 (10석 이상): 개당 12,000원 (VAT 별도)</li>
          <li>붙박이 소파·숙박업소 객실 매트리스: 수량·면적별 맞춤 대량 단가 협의</li>
          <li>전자세금계산서 발행 및 정기 관리 리포트 제공</li>
        </ul>
      </main>
    `,
  },
  {
    route: '/cases',
    title: '지역별·증상별 실제 방문 케어 사례 | 밴프클리닝',
    description:
      '경기 하남시, 서울 강동구 고덕동, 경기 김포시 운양동 등 실제 방문 매트리스·소파·반려동물 소변 케어 작업 전후 리포트.',
    schemaType: 'CollectionPage',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>지역별·증상별 실제 방문 케어 사례</h1>
        <article><h2>경기 하남시 · 반려동물 소변 오염 매트리스 바이오 집중 케어</h2><p>강아지 반복 마킹 오염을 전용 바이오 효소 전처리 후 140℃ 고온 스팀과 심부 습식 추출로 개선.</p></article>
        <article><h2>서울 강동구 고덕동 · 패브릭 침대 매트리스 황변·생활 얼룩 케어</h2><p>HEPA 건식 집진 후 친환경 효소 전처리와 고압 습식 추출로 오염수 회수 및 피톤치드 마감.</p></article>
        <article><h2>에싸(ESSA) 기능성 패브릭 소파 · 발수 보존 심부 세척</h2><p>기능성 원단 전용 중성 세정제와 적정 압력 추출로 발수 기능을 보호하며 생활 오염 제거.</p></article>
        <article><h2>경기 김포시 운양동 · 패밀리 침대 매트리스 4단계 풀공정 케어</h2><p>2인 1조 방문으로 양면 집진, 스팀 살균, 심부 습식 추출 및 당일 건조 가이드 제공.</p></article>
      </main>
    `,
  },
  {
    route: '/blog',
    title: '매트리스·소파·반려동물 홈케어 관리 가이드 블로그 | 밴프클리닝',
    description:
      '천호동 매트리스 케어, 겨울철 전기장판 매트리스 관리, 고양이 토사물·소변 얼룩 제거, 사무용 의자 세척 등 실전 홈케어 가이드.',
    schemaType: 'CollectionPage',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>밴프클리닝 홈케어 관리 가이드</h1>
        <ul>
          <li><a href="/blog/cheonho-fabric-bed-frame-mattress-care">서울 천호동 패브릭 침대 프레임 및 매트리스 습식 케어 후기</a></li>
          <li><a href="/blog/winter-electric-blanket-mattress-care">겨울철 전기장판·온수매트 사용 시 매트리스 진드기·습기 관리법</a></li>
          <li><a href="/blog/cat-vomit-urine-sofa-care">고양이 토사물·소변 패브릭 소파 얼룩과 암모니아 냄새 제거 공정</a></li>
          <li><a href="/blog/fabric-office-chair-deep-cleaning">사무용·카페 패브릭 의자 땀·커피 얼룩 심부 습식 클리닝 사례</a></li>
          <li><a href="/blog/dasan-carpet-deep-cleaning">남양주 다산동 거실 대형 카펫·러그 미세먼지·얼룩 습식 세척</a></li>
        </ul>
      </main>
    `,
  },
  {
    route: '/privacy',
    title: '개인정보처리방침 | 밴프클리닝 (BANFF CLEANING)',
    description: '밴프클리닝 온라인 견적 신청 및 방문 케어 상담을 위한 개인정보 수집·이용·보유·파기 기준 안내.',
    schemaType: 'WebPage',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>개인정보처리방침</h1>
        <p>수집 항목: 성함(업체명), 연락처, 방문 지역, 희망 서비스 / 이용 목적: 견적 안내 및 방문 일정 조율 / 보유 기간: 상담 완료 후 6개월</p>
      </main>
    `,
  },
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

for (const item of ROUTES) {
  const fullUrl = `${ORIGIN}${item.route}`;
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${item.title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(item.description)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${fullUrl}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${fullUrl}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(item.title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(item.description)}" />`,
  );

  if (item.schemaType === 'Service') {
    const serviceJsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: item.serviceName,
      description: item.description,
      url: fullUrl,
      provider: {
        '@type': 'HomeAndConstructionBusiness',
        name: '밴프클리닝 (BANFF CLEANING)',
        url: `${ORIGIN}/`,
        telephone: '+82-10-3119-4546',
      },
      areaServed: ['서울특별시', '인천광역시', '경기도'],
      offers: {
        '@type': 'Offer',
        priceCurrency: 'KRW',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'KRW',
          price: item.priceRange,
        },
      },
    });
    html = html.replace(
      /<\/head>/i,
      `<script type="application/ld+json">${serviceJsonLd}</script>\n</head>`,
    );
  }

  // 비JS 크롤러가 읽을 수 있도록 #root 내부에 정적 HTML 삽입 (브라우저에서는 React가 즉시 마운트되어 교체)
  html = html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${item.staticBody}</div>`,
  );

  const outDir = path.join(DIST_DIR, item.route.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  console.log(`[prerender] generated ${item.route}/index.html`);
}
