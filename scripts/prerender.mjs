// scripts/prerender.mjs
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');
const ORIGIN = 'https://banffcleaning.co.kr';
const OG_IMAGE = `${ORIGIN}/og-banff.jpg`;

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('[prerender] dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf-8');

const HOME_STATIC_BODY = `
  <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
    <h1>밴프클리닝 (BANFF CLEANING / BANFF PET CLEANING) — 매트리스·소파·반려동물 4단계 바이오 습식 클리닝</h1>
    <p>서울·인천·경기 전 지역 출장 방문 매트리스, 패브릭/가죽 소파, 카페·숙박 B2B 케어 및 강아지·고양이 소변 악취 바이오 효소 습식 추출 전문 브랜드입니다.</p>
    <p>상담 문의 (매일 10:00~22:00): 서울·강동·하남 010-3119-4546 / 김포·인천·일산 010-5661-3148</p>

    <h2>투명 정찰제 표준 가격표 (VAT 별도)</h2>
    <table>
      <thead><tr><th>구분</th><th>서비스 품목</th><th>규격 / 기준</th><th>표준 요금</th><th>포함 공정</th></tr></thead>
      <tbody>
        <tr><td>가정 B2C</td><td>침대 매트리스 습식·스팀 케어</td><td>SS / Q / K / LK</td><td>6만 / 8만 / 9만 / 10만원</td><td>양면 건·습식 + 140℃ 스팀 + 피톤치드</td></tr>
        <tr><td>가정 B2C</td><td>패브릭·아쿠아클린 소파 케어</td><td>3인 / 4인 / 카우치</td><td>8만 / 11만 / 15만원</td><td>발수 보존 습식 추출 + 스팀 살균</td></tr>
        <tr><td>가정 B2C</td><td>천연 가죽 소파 딥클리닝</td><td>3인 / 4인 / 4인이상</td><td>9만 / 12만 / 16만원</td><td>가죽 전용 세정 + 보습 코팅 마감</td></tr>
        <tr><td>반려동물 특화</td><td>펫존·방석 케어 추가 / 소변 집중 바이오</td><td>추가 옵션 / 집중 케어</td><td>3~7만원 / 8만원</td><td>요산 결정 바이오 효소 분해 + 심부 추출</td></tr>
        <tr><td>상업 B2B</td><td>카페 패브릭 의자·붙박이 소파</td><td>10석 이상 기준</td><td>개당 12,000원</td><td>야간·오픈 전 방문, 전자세금계산서 발급</td></tr>
      </tbody>
    </table>
    <p>* 2개 품목 이상 동시 신청 시 10% 세트 할인 적용 · 희망 예산대에 맞춘 작업 범위 조율 상담 가능</p>

    <h2>4단계 바이오 습식 추출 공정</h2>
    <ol>
      <li><strong>STEP 1. 건식 집진 및 오염 진단:</strong> HEPA 고성능 집진기로 매트리스·소파 심부의 집먼지진드기 사체·각질·반려동물 털을 먼저 흡입합니다.</li>
      <li><strong>STEP 2. 친환경 바이오 효소 전처리:</strong> 영유아·반려동물 가정에 안전한 생분해성 효소제를 도포해 소변 요산 결정과 단백질 얼룩을 분해합니다.</li>
      <li><strong>STEP 3. 140℃ 고온 스팀 및 심부 습식 추출:</strong> 고온 스팀 살균 후 고압 습식 추출기로 섬유 깊숙한 오염수를 즉시 회수합니다.</li>
      <li><strong>STEP 4. 피톤치드 항균 마감 및 건조 가이드:</strong> 수분의 90% 이상을 즉시 탈수하여 실내 환기·제습기 가동 시 평균 5~8시간 이내 건조됩니다.</li>
    </ol>

    <h2>자주 묻는 질문 (FAQ)</h2>
    <ul>
      <li><strong>Q. 강아지·고양이 소변 냄새와 노란 얼룩이 개선되나요?</strong> A. 전용 바이오 효소제로 악취 원인인 요산 결정을 분해하고 습식 추출기로 회수하여 냄새 재발을 최소화합니다.</li>
      <li><strong>Q. 청소 후 건조 시간은 얼마나 걸리나요?</strong> A. 장비로 수분의 90% 이상을 즉시 탈수하므로 실내 환기나 제습기·에어컨 가동 시 평균 5~8시간 이내에 건조됩니다.</li>
      <li><strong>Q. 아이와 반려동물이 함께 쓰는 침대인데 약품이 안전한가요?</strong> A. 염소계 표백제(락스)를 사용하지 않고 친환경 생분해성 효소제만 사용하며 맑은 물로 여러 번 헹굼 추출합니다.</li>
      <li><strong>Q. 카페·숙박업소 야간 작업과 세금계산서 발행이 가능한가요?</strong> A. 매장 마감 후 야간이나 오픈 전 방문 일정을 맞춰드리며 전자세금계산서 발급을 지원합니다.</li>
    </ul>

    <h2>지역별 실제 케어 사례 요약</h2>
    <ul>
      <li>경기 하남시 · 반려동물 소변 오염 매트리스 바이오 집중 케어</li>
      <li>서울 강동구 고덕동 · 패브릭 침대 매트리스 황변·생활 얼룩 케어</li>
      <li>에싸(ESSA) 기능성 패브릭 소파 · 발수 보존 심부 세척</li>
      <li>경기 김포시 운양동 · 패밀리 침대 매트리스 4단계 풀공정 케어</li>
    </ul>
  </main>
`;

const ROUTES = [
  {
    route: '/services/mattress',
    title: '침대 매트리스 습식·고온 스팀 클리닝 | 밴프클리닝 (BANFF CLEANING)',
    description:
      '양면 건·습식 추출, 집먼지진드기·각질 제거, 140℃ 고온 스팀, 피톤치드 항균 마감. SS 6만원·Q 8만원·K 9만원·LK 10만원(VAT 별도). 서울·인천·경기 출장.',
    schemaType: 'Service',
    serviceName: '침대 매트리스 습식·고온 스팀 클리닝',
    minPrice: 60000,
    maxPrice: 100000,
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
    minPrice: 80000,
    maxPrice: 160000,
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
    minPrice: 30000,
    maxPrice: 180000,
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
    minPrice: 12000,
    maxPrice: 500000,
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
      '천호동 매트리스 케어, 겨울철 전기장판 매트리스 관리, 고양이 토사물·소변 얼룩 제거, 사무용 의자 세척, 다산동 카펫 세척 실전 가이드.',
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
    route: '/blog/cheonho-fabric-bed-frame-mattress-care',
    title: '서울 천호동 패브릭 침대 프레임 및 매트리스 습식 케어 후기 | 밴프클리닝',
    description:
      '서울 강동구 천호동 가정의 패브릭 침대 프레임과 매트리스 생활 얼룩·각질을 HEPA 건식 집진, 바이오 효소 전처리, 140℃ 고온 스팀 및 심부 습식 추출로 관리한 실제 작업 기록입니다.',
    schemaType: 'Article',
    datePublished: '2026-12-05',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>서울 천호동 패브릭 침대 프레임 및 매트리스 습식 케어 후기</h1>
        <p>세탁이 어려운 패브릭 침대 헤드보드·프레임과 매트리스의 땀 얼룩 및 미세먼지를 4단계 바이오 습식 추출 공정으로 세척한 현장 리포트입니다.</p>
        <p>HEPA 건식 집진 → 친환경 바이오 효소 전처리 → 140℃ 고온 스팀 살균 → 고압 습식 추출 및 피톤치드 항균 마감 순서로 진행했습니다.</p>
      </main>
    `,
  },
  {
    route: '/blog/winter-electric-blanket-mattress-care',
    title: '겨울철 전기장판·온수매트 사용 시 매트리스 진드기·습기 관리법 | 밴프클리닝',
    description:
      '겨울철 온열매트와 매트리스 사이 온도 차로 발생하는 결로·습기, 집먼지진드기 번식 예방법과 주기적인 습식·스팀 클리닝 관리 기준을 안내합니다.',
    schemaType: 'Article',
    datePublished: '2026-12-07',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>겨울철 전기장판·온수매트 사용 시 매트리스 진드기·습기 관리법</h1>
        <p>겨울철 난방 기구와 매트리스 바닥면 사이에 습기가 차면 곰팡이와 집먼지진드기가 빠르게 번식할 수 있습니다.</p>
        <p>주 1회 매트리스 통풍·뒤집기, 방수 커버 활용과 더불어 6개월~1년 주기의 고온 스팀·습식 추출 케어로 속까지 위생적으로 관리하세요.</p>
      </main>
    `,
  },
  {
    route: '/blog/cat-vomit-urine-sofa-care',
    title: '고양이 토사물·소변 패브릭 소파 얼룩과 암모니아 냄새 제거 공정 | 밴프클리닝',
    description:
      '일반 중성세제나 탈취제로 지워지지 않는 고양이 헤어볼 토사물과 소변 요산 결정을 반려동물 무해 바이오 효소로 분해하고 심부 추출하는 전문 케어 가이드입니다.',
    schemaType: 'Article',
    datePublished: '2026-12-09',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>고양이 토사물·소변 패브릭 소파 얼룩과 암모니아 냄새 제거 공정</h1>
        <p>고양이 소변 속 요산 결정은 마른 뒤에도 습기를 만나면 암모니아 악취를 다시 발생시킵니다.</p>
        <p>전용 바이오 효소제를 심부 스펀지층까지 침투시켜 요산 결정을 분해한 뒤 고압 습식 추출기로 맑은 물이 나올 때까지 반복 헹굼 추출합니다.</p>
      </main>
    `,
  },
  {
    route: '/blog/fabric-office-chair-deep-cleaning',
    title: '사무용·카페 패브릭 의자 땀·커피 얼룩 심부 습식 클리닝 사례 | 밴프클리닝',
    description:
      '카페 패브릭 체어와 오피스 사무용 의자 좌방석에 스며든 커피 음료 얼룩과 땀 오염을 대량 일괄 습식 추출로 복원한 B2B 현장 사례입니다.',
    schemaType: 'Article',
    datePublished: '2026-12-11',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>사무용·카페 패브릭 의자 땀·커피 얼룩 심부 습식 클리닝 사례</h1>
        <p>장시간 사용하는 사무용 의자와 카페 좌석은 음료 얼룩과 피지 오염이 쌓이기 쉽습니다.</p>
        <p>10석 이상 개당 12,000원(VAT 별도) 정찰제로 야간·오픈 전 방문 작업 및 전자세금계산서 발급을 지원합니다.</p>
      </main>
    `,
  },
  {
    route: '/blog/dasan-carpet-deep-cleaning',
    title: '남양주 다산동 거실 대형 카펫·러그 미세먼지·얼룩 습식 세척 | 밴프클리닝',
    description:
      '남양주 다산동 가정 거실의 대형 러그·카펫 속 미세먼지와 생활 오염을 현장 방문 건식 집진 및 고압 습식 추출로 세척한 사례입니다.',
    schemaType: 'Article',
    datePublished: '2026-12-13',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>남양주 다산동 거실 대형 카펫·러그 미세먼지·얼룩 습식 세척</h1>
        <p>가정용 세탁기에 넣기 어려운 대형 거실 카펫·러그를 현장에서 직접 건식 집진, 효소 전처리, 고압 습식 추출 및 피톤치드 항균 마감으로 케어했습니다.</p>
      </main>
    `,
  },
  {
    route: '/privacy',
    title: '개인정보처리방침 | 밴프클리닝 (BANFF CLEANING)',
    description:
      '밴프클리닝 온라인 견적 신청 및 방문 케어 상담을 위한 개인정보 수집·이용·보유·파기 절차 및 정보주체 권리 안내.',
    schemaType: 'WebPage',
    staticBody: `
      <main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.6;">
        <h1>개인정보처리방침</h1>
        <h2>1. 수집 항목 및 목적</h2>
        <p>필수 항목: 성함(업체명), 연락처, 방문 지역, 희망 서비스 / 목적: 견적 산출 및 방문 일정 안내</p>
        <h2>2. 보유 기간 및 파기 절차·방법</h2>
        <p>상담 및 서비스 완료 후 6개월간 보관 후 지체 없이 파기합니다. 전자적 파일은 복구 불가능한 기술적 방법으로 영구 삭제하며, 출력물은 분쇄·소각 파기합니다.</p>
        <h2>3. 쿠키 및 자동 수집 장치 안내</h2>
        <p>별도의 추적 쿠키를 운영하지 않으며, 견적 내용 임시 전달용 세션 스토리지는 브라우저 종료 시 자동 삭제됩니다.</p>
        <h2>4. 권리 행사 및 권익침해 구제기관</h2>
        <p>정보주체 및 법정대리인·위임 대리인은 언제든지 열람·정정·삭제를 요청할 수 있습니다. 권익침해 구제기관: 개인정보분쟁조정위원회(1833-6972), 개인정보침해신고센터(118).</p>
      </main>
    `,
  },
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function buildPageHtml(item) {
  const fullUrl = item.route === '/' ? `${ORIGIN}/` : `${ORIGIN}${item.route}`;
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

  if (item.noindex) {
    html = html.replace(
      /<\/head>/i,
      `<meta name="robots" content="noindex, nofollow" />\n</head>`,
    );
  }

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
          minPrice: item.minPrice,
          maxPrice: item.maxPrice,
        },
      },
    });
    html = html.replace(
      /<\/head>/i,
      `<script type="application/ld+json">${serviceJsonLd}</script>\n</head>`,
    );
  } else if (item.schemaType === 'Article') {
    const articleJsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: item.title.replace(' | 밴프클리닝', ''),
      description: item.description,
      image: [OG_IMAGE],
      datePublished: item.datePublished || '2026-12-10',
      dateModified: '2026-12-15',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': fullUrl,
      },
      author: {
        '@type': 'Organization',
        name: '밴프클리닝 (BANFF CLEANING)',
        url: `${ORIGIN}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: '밴프클리닝 (BANFF CLEANING)',
        logo: {
          '@type': 'ImageObject',
          url: OG_IMAGE,
        },
      },
    });
    html = html.replace(
      /<\/head>/i,
      `<script type="application/ld+json">${articleJsonLd}</script>\n</head>`,
    );
  }

  html = html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${item.staticBody}</div>`,
  );

  return html;
}

// 1. 홈(/) 정적 본문 삽입 (dist/index.html 업데이트)
const homeHtml = baseHtml.replace(
  /<div id="root"><\/div>/i,
  `<div id="root">${HOME_STATIC_BODY}</div>`,
);
fs.writeFileSync(BASE_HTML_PATH, homeHtml, 'utf-8');
console.log('[prerender] updated /index.html with static body');

// 2. 서브페이지 12개 정적 HTML 생성
for (const item of ROUTES) {
  const html = buildPageHtml(item);
  const outDir = path.join(DIST_DIR, item.route.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  console.log(`[prerender] generated ${item.route}/index.html`);
}

// 3. 실제 HTTP 404 응답용 dist/404.html 생성
const notFoundHtml = buildPageHtml({
  route: '/404',
  title: '페이지를 찾을 수 없습니다 (404) | 밴프클리닝',
  description: '요청하신 페이지를 찾을 수 없습니다.',
  noindex: true,
  staticBody: `
    <main style="max-width:640px;margin:60px auto;padding:24px;font-family:sans-serif;text-align:center;">
      <h1>404 - 요청하신 페이지를 찾을 수 없습니다</h1>
      <p>주소가 변경되었거나 삭제된 페이지입니다. <a href="/">밴프클리닝 홈으로 이동</a></p>
    </main>
  `,
});
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');
console.log('[prerender] generated /404.html (noindex)');
