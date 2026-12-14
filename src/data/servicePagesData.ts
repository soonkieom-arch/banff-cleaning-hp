import type { BanffItemId } from '../components/BanffQuoteCalculator';

export interface ServicePricingRow {
  item: string;
  spec: string;
  price: string;
  duration: string;
  note: string;
}

export interface ServiceFaqItem {
  q: string;
  a: string;
}

export interface ServicePageData {
  slug: 'mattress' | 'sofa' | 'pet-care' | 'b2b';
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  defaultItemId?: BanffItemId;
  defaultChairsEnabled?: boolean;
  defaultServiceOption: string;
  highlights: string[];
  pricingRows: ServicePricingRow[];
  processSummary: { step: string; title: string; detail: string }[];
  faqs: ServiceFaqItem[];
}

export const SERVICE_PAGES: Record<ServicePageData['slug'], ServicePageData> = {
  mattress: {
    slug: 'mattress',
    badge: 'BANFF HOME CARE · 매트리스 전문',
    title: '침대 매트리스 습식·고온 스팀 클리닝',
    subtitle: '양면 집진 · 진드기·각질 제거 · 140℃ 고온 스팀 · 피톤치드 마감',
    description:
      '눈에 보이지 않는 매트리스 속 집먼지진드기 배설물, 땀 얼룩, 곰팡이 포자를 건식 HEPA 집진 후 4단계 습식 추출 공정으로 세척하고 오염수를 즉시 회수합니다.',
    defaultItemId: 'mattress',
    defaultServiceOption: '가정용 매트리스 습식·스팀 클리닝',
    highlights: [
      '추가금 없는 양면 전체 케어 기본 포함',
      '수분 90% 이상 고압 회수로 약 4~6시간 내 당일 사용 가능',
      '영유아·임산부 가정에 안전한 친환경 중성·피톤치드 마감',
    ],
    pricingRows: [
      { item: '매트리스 케어', spec: 'SS 슈퍼싱글', price: '60,000원', duration: '약 60분', note: '양면 건·습식 + 스팀 + 피톤치드' },
      { item: '매트리스 케어', spec: 'Q 퀸', price: '80,000원', duration: '약 70분', note: '양면 건·습식 + 스팀 + 피톤치드' },
      { item: '매트리스 케어', spec: 'K 킹', price: '90,000원', duration: '약 80분', note: '양면 건·습식 + 스팀 + 피톤치드' },
      { item: '매트리스 케어', spec: 'LK 라지킹', price: '100,000원', duration: '약 90분', note: '양면 건·습식 + 스팀 + 피톤치드' },
    ],
    processSummary: [
      { step: 'STEP 1', title: '고출력 HEPA 건식 집진', detail: '매트리스 양면과 모서리 틈새의 미세먼지·진드기 사체·각질을 건식 흡입합니다.' },
      { step: 'STEP 2', title: '친환경 단백질·오염 분해 전처리', detail: '땀·피지·생활 얼룩 부위에 섬유 전용 친환경 세정제를 도포해 오염을 불립니다.' },
      { step: 'STEP 3', title: '고압 습식 추출 & 140℃ 스팀', detail: '세정수 분사와 동시에 진공 흡입으로 오염수를 뽑아내고 고온 스팀 살균합니다.' },
      { step: 'STEP 4', title: '피톤치드 항균 코팅 & 건조 안내', detail: '천연 피톤치드 분무 마감 후 빠른 당일 건조를 위한 환기·제습 가이드를 안내합니다.' },
    ],
    faqs: [
      {
        q: '라텍스나 메모리폼 매트리스도 청소할 수 있나요?',
        a: '네, 가능합니다. 라텍스·메모리폼은 고온 스팀이나 과도한 수분에 약하므로 소재 특성을 확인한 뒤 저수분 습식 추출 및 전용 건식·살균 공정으로 안전하게 작업합니다.',
      },
      {
        q: '예산이 빠듯한데 상단(수면면)만 진행할 수도 있나요?',
        a: '가능합니다. 아래 견적 폼의 희망 예산대를 선택해 남겨주시면 수면면 집중 케어 등 예산에 맞춘 작업 범위로 조율해 드립니다.',
      },
    ],
  },

  sofa: {
    slug: 'sofa',
    badge: 'BANFF SOFA CARE · 패브릭·아쿠아클린·천연가죽',
    title: '패브릭·기능성 원단·천연가죽 소파 클리닝',
    subtitle: '에싸(ESSA)·자코모 등 기능성 원단 발수 보존 세척 & 가죽 보습 코팅',
    description:
      '생활 얼룩, 음료·음식물 자국, 땀과 유분으로 칙칙해진 소파를 원단 소재별 전용 약품과 고압 습식 추출 장비로 복원합니다.',
    defaultItemId: 'fabricSofa',
    defaultServiceOption: '가정용 패브릭/가죽 소파 클리닝',
    highlights: [
      '아쿠아클린·사하라·임팔라 등 기능성 원단 손상 없는 전용 약제 사용',
      '천연 가죽 소파는 전용 클리닝 후 가죽 영양 보습·코팅까지 일괄 진행',
      '매트리스와 동시 신청 시 2품목 10% 세트 할인 자동 적용',
    ],
    pricingRows: [
      { item: '패브릭·아쿠아클린 소파', spec: '3인용', price: '80,000원', duration: '약 90분', note: '좌방석·등받이·팔걸이 습식 추출' },
      { item: '패브릭·아쿠아클린 소파', spec: '4인용', price: '110,000원', duration: '약 120분', note: '전체 습식 추출 + 스팀 살균' },
      { item: '패브릭·아쿠아클린 소파', spec: '카우치형', price: '150,000원', duration: '약 150분', note: '카우치 포함 전체 풀공정' },
      { item: '천연 가죽 소파', spec: '3인 / 4인 / 4인이상', price: '9만 / 12만 / 16만원', duration: '90~150분', note: '가죽 전용 클리닝 + 보습 코팅' },
    ],
    processSummary: [
      { step: 'STEP 1', title: '원단·가죽 소재 진단 & 건식 흡입', detail: '원단 결 방향과 코팅 상태를 먼저 점검하고 틈새 이물질을 제거합니다.' },
      { step: 'STEP 2', title: '부위별 얼룩 맞춤 전처리', detail: '팔걸이 손때, 좌방석 음식물·음료 얼룩에 맞춤형 중성·효소 전처리를 진행합니다.' },
      { step: 'STEP 3', title: '고압 습식 추출 / 가죽 딥클리닝', detail: '패브릭은 내부 오염수를 회수하고, 가죽은 모공 속 유분기를 부드럽게 세척합니다.' },
      { step: 'STEP 4', title: '스팀 살균·피톤치드 / 가죽 로션 마감', detail: '원단 복원 마감 또는 천연 가죽 전용 영양 크림 도포로 갈라짐을 예방합니다.' },
    ],
    faqs: [
      {
        q: '기능성 패브릭(아쿠아클린, 에싸 등)의 발수 기능이 떨어지지 않나요?',
        a: '강알칼리 세제나 과도한 고열을 피하고 기능성 원단 전용 중성 클리너와 적정 압력 습식 추출을 적용해 원단 손상을 최소화합니다.',
      },
      {
        q: '오래된 커피나 볼펜 자국도 지워지나요?',
        a: '생활 얼룩과 음료 자국은 대부분 크게 개선되나, 염료가 섬유 깊숙이 착색된 오래된 오염은 원단 손상 방지를 위해 단계적으로 안전 범위 내에서 제거합니다.',
      },
    ],
  },

  'pet-care': {
    slug: 'pet-care',
    badge: 'BANFF PET CLEANING · 반려동물 소변 바이오 특화',
    title: '강아지·고양이 소변 악취 분해 바이오 케어',
    subtitle: '일반 세제로 안 지워지는 요산 결정 분해 · 반려동물 무해 바이오 효소 공정',
    description:
      '반려동물 소변의 암모니아와 요산 결정은 일반 물청소나 향수로 덮이지 않습니다. 전용 바이오 효소로 냄새 원인을 생물학적으로 분해한 뒤 심부 습식 추출합니다.',
    defaultItemId: 'petBio',
    defaultServiceOption: '반려동물 소변·오염 바이오 케어',
    highlights: [
      '강아지·고양이 소변 요산 결정 전용 바이오 효소 심부 침투',
      '반려동물이 핥아도 안전한 무독성·친환경 인증 제제 사용',
      '매트리스·소파 케어에 옵션 추가 또는 펫존·방석 단독 집중 케어 가능',
    ],
    pricingRows: [
      { item: '펫존·방석 케어 추가', spec: '반려동물 방석·소형 매트', price: '30,000원', duration: '약 30분', note: '본품 케어 시 추가 옵션' },
      { item: '펫 소변·악취 집중 케어', spec: '매트리스·소파 소변 오염', price: '80,000원', duration: '약 60분', note: '바이오 효소 집중 분해 + 심부 추출' },
      { item: '매트리스 + 펫 집중 세트', spec: 'Q 매트리스 + 펫 집중', price: '144,000원', duration: '약 130분', note: '2품목 10% 세트 할인 적용가' },
    ],
    processSummary: [
      { step: 'STEP 1', title: 'UV·오염 범위 확인 및 건식 집진', detail: '소변이 스며든 범위와 반려동물 털·비듬을 먼저 고출력 장비로 제거합니다.' },
      { step: 'STEP 2', title: '펫 전용 바이오 효소 심부 도포', detail: '요산 결정을 분해하는 전문 효소제를 섬유 내부 스펀지 층까지 충분히 반응시킵니다.' },
      { step: 'STEP 3', title: '고압 습식 오염수 반복 추출', detail: '분해된 소변 잔여물과 효소액을 깨끗한 헹굼수와 함께 진공으로 뽑아냅니다.' },
      { step: 'STEP 4', title: '무해 피톤치드 탈취 & 마킹 예방 안내', detail: '잔여 취기를 중화하고 반려동물의 동일 위치 재마킹을 줄이는 관리법을 안내합니다.' },
    ],
    faqs: [
      {
        q: '집에서 중성세제와 베이킹소다로 닦았는데 냄새가 다시 올라옵니다.',
        a: '소변 속 요산은 물에 녹지 않는 결정 형태로 스펀지 내부에 남아 습도가 높아지면 다시 악취를 유발합니다. 전용 바이오 효소로 요산을 분해한 뒤 습식 장비로 뽑아내야 해결됩니다.',
      },
      {
        q: '작업 직후 강아지나 고양이가 올라가도 괜찮나요?',
        a: '인체와 반려동물 모두에 무해한 친환경 제제를 사용하며, 약 4~6시간 건조 후 보송해진 상태에서 바로 사용하시면 됩니다.',
      },
    ],
  },

  b2b: {
    slug: 'b2b',
    badge: 'BANFF COMMERCIAL (B2B) · 카페·호텔·오피스',
    title: '카페 의자 · 숙박업소 · 오피스 정기 위생 케어',
    subtitle: '영업 지장 없는 야간·오픈 전 방문 · 10석 이상 대량 단가 · 전자세금계산서',
    description:
      '카페 패브릭 의자, 붙박이 소파, 호텔·모텔·게스트하우스 객실 매트리스와 사무실 의자를 일괄 관리합니다. 매장 마감 후 야간·새벽 작업 예약이 가능합니다.',
    defaultChairsEnabled: true,
    defaultServiceOption: '카페·숙박·오피스 B2B 정기/대량 케어',
    highlights: [
      '10석 이상 개당 12,000원 투명 단가 (수량별 추가 협의 가능)',
      '매장 영업 종료 후 야간·새벽·정기휴무일 맞춤 출장',
      '전자세금계산서 발급 및 정기 관리 계약서·작업 완료 리포트 제공',
    ],
    pricingRows: [
      { item: '카페 의자 · 사무용 의자', spec: '10석 이상 기본', price: '개당 12,000원', duration: '10석 약 90분', note: '커피·음료 얼룩 제거 + 스팀 살균' },
      { item: '붙박이 소파 · 라운지 소파', spec: '미터(m) 또는 인용 기준', price: '현장/사진 견적', duration: '규모별 안내', note: '대량 작업 시 단가 할인 협의' },
      { item: '숙박업소 객실 매트리스', spec: '5실 이상 대량 작업', price: '대량 특별 단가', duration: '객실당 약 40분', note: '야간·체크아웃 시간 집중 투입' },
    ],
    processSummary: [
      { step: 'STEP 1', title: '수량·영업시간 확인 및 맞춤 견적', detail: '의자·객실 수량과 희망 작업 시간(야간/오픈 전)에 맞춰 일정과 견적을 확정합니다.' },
      { step: 'STEP 2', title: '보양 작업 및 건식 집진', detail: '매장 바닥과 주변 집기를 보호한 뒤 좌방석 틈새 부스러기와 먼지를 흡입합니다.' },
      { step: 'STEP 3', title: '음료 얼룩 전처리 & 연속 습식 추출', detail: '커피·시럽·생활 오염을 분해하고 고압 습식 장비로 빠르게 세척·탈수합니다.' },
      { step: 'STEP 4', title: '살균 탈취 마감 & 세금계산서 발행', detail: '다음 날 오픈 전 건조가 완료되도록 송풍 안내 후 전자세금계산서를 발행합니다.' },
    ],
    faqs: [
      {
        q: '밤 10시 매장 마감 이후나 새벽 시간에도 방문 가능한가요?',
        a: '네, B2B 상업 공간은 영업에 지장이 없도록 사전 예약 시 야간(21시 이후) 및 오픈 전 새벽 시간대 작업을 지원합니다.',
      },
      {
        q: '견적서와 전자세금계산서 발급이 가능한가요?',
        a: '사업자등록증 확인 후 견적서 발송 및 전자세금계산서 발급이 즉시 가능합니다.',
      },
    ],
  },
};
