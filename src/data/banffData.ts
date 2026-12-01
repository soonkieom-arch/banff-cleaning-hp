export const SITE_CONFIG = {
  brandMain: 'BANFF CLEANING',
  brandPet: 'BANFF PET CLEANING',
  brandKo: '밴프클리닝',
  phoneDisplay: '010-3119-4566',
  phoneHref: 'tel:01031194566',
  phoneSubDisplay: '010-5661-3148',
  phoneSubHref: 'tel:01056613148',
  kakaoChannelUrl: 'https://pf.kakao.com/_KdxgrX',
  web3FormsAccessKey: '2c2b873c-2c26-42b4-9861-3adc7b75bff9',
  serviceAreas: ['서울 · 인천 · 경기 전 지역 출장'],
};

export interface PriceItem {
  category: '가정 케어 (B2C)' | '반려동물 바이오 케어' | '상업·숙박 (B2B)';
  serviceName: string;
  spec: string;
  standardPrice: string;
  note: string;
}

export const PRICING_TABLE_DATA: PriceItem[] = [
  {
    category: '가정 케어 (B2C)',
    serviceName: '매트리스 습식·스팀 케어',
    spec: 'SS / Q / K·LK',
    standardPrice: '60,000 ~ 100,000원',
    note: '양면 케어·진드기·피톤치드 포함',
  },
  {
    category: '가정 케어 (B2C)',
    serviceName: '패브릭·아쿠아클린 소파',
    spec: '3인 / 4인 / 카우치형',
    standardPrice: '80,000 ~ 150,000원',
    note: '생활 얼룩·피지 고압 습식 추출',
  },
  {
    category: '가정 케어 (B2C)',
    serviceName: '천연 가죽 소파 딥클리닝',
    spec: '3인 ~ 4인 이상',
    standardPrice: '90,000 ~ 160,000원',
    note: '전용 클리닝 + 보습·코팅 마감',
  },
  {
    category: '반려동물 바이오 케어',
    serviceName: '강아지·고양이 소변 바이오 케어',
    spec: '매트리스·소파·러그',
    standardPrice: '80,000 ~ 180,000원',
    note: 'UV 진단 + 미국 효소 요산 분해',
  },
  {
    category: '반려동물 바이오 케어',
    serviceName: '펫존(방석·캣타워) 추가',
    spec: '기본 케어 동시 신청 시',
    standardPrice: '30,000 ~ 70,000원',
    note: '반려동물 무해 친환경 제제',
  },
  {
    category: '상업·숙박 (B2B)',
    serviceName: '카페 의자 · 붙박이 소파',
    spec: '10석 이상 기준',
    standardPrice: '개당 12,000원 ~',
    note: '야간·오픈 전 방문 / 정기 할인',
  },
  {
    category: '상업·숙박 (B2B)',
    serviceName: '호텔·숙박 객실 매트리스',
    spec: '객실 수량·주기별 협의',
    standardPrice: 'B2B 별도 단가표',
    note: '세금계산서·위생 인증서 발급',
  },
];

export const FOUR_STEP_PROCESS = [
  {
    step: 'STEP 01',
    title: '365nm UV 오염 진단 & 건식 집진',
    subtitle: '숨은 소변 자국 정밀 스캔 및 진드기·미세먼지 제거',
    description:
      '특수 UV 라이트로 보이지 않는 소변 자국을 찾고, 고출력 HEPA 장비로 진드기와 미세먼지를 1차 흡입합니다.',
    badge: '정밀 스캔',
  },
  {
    step: 'STEP 02',
    title: '미국 전문 바이오 효소 요산 분해',
    subtitle: '악취 원인인 요산 결정을 분자 단위로 생분해',
    description:
      '일반 세제로 안 지워지는 암모니아·요산 결정을 미국 전문 바이오 효소제로 심부 침투시켜 근본 분해합니다.',
    badge: '핵심 바이오 공정',
  },
  {
    step: 'STEP 03',
    title: '고압 습식 추출 & 오염수 즉시 회수',
    subtitle: '심부 오염수·세제 90% 이상 즉시 회수로 당일 건조',
    description:
      '초강력 습식 추출 장비로 섬유 속 오염수와 잔여 세제를 맑은 물이 나올 때까지 반복 헹굼·회수합니다.',
    badge: '잔여물 제로',
  },
  {
    step: 'STEP 04',
    title: '140℃ 고온 스팀 멸균 & 피톤치드 마감',
    subtitle: '건·습식 세척 후 유해 세균 99.9% 최종 고온 살균',
    description:
      '건식·습식 세척을 모두 마친 뒤 고온 스팀으로 잔여 세균·진드기를 최종 멸균하고 편백 피톤치드로 마무리합니다.',
    badge: '최종 고온 멸균',
  },
];

export const FAQ_ITEMS = [
  {
    question: '강아지·고양이 소변 냄새와 노란 얼룩이 정말 없어지나요?',
    answer:
      '네. 365nm UV 라이트로 스며든 범위를 정확히 찾은 뒤, 전용 바이오 효소제로 악취 원인인 요산 결정을 분해하고 습식 추출기로 뽑아내 재발을 막습니다.',
  },
  {
    question: '청소 후 매트리스나 소파 건조 시간은 얼마나 걸리나요?',
    answer:
      '수분의 90% 이상을 장비로 즉시 회수하므로, 실내 환기나 제습기·에어컨 가동 시 평균 3~5시간 이내에 건조되어 당일 밤 바로 취침할 수 있습니다.',
  },
  {
    question: '아이와 반려동물이 함께 쓰는 침대인데 약품이 안전한가요?',
    answer:
      '염소계 표백제(락스)를 쓰지 않고 영유아·반려동물 가정에 안전한 친환경 생분해성 효소제만 사용하며, 맑은 물로 여러 번 헹굼 추출합니다.',
  },
  {
    question: '카페·숙박업소 야간 작업과 세금계산서 발행이 가능한가요?',
    answer:
      '가능합니다. 영업에 지장 없도록 마감 후 야간이나 오픈 전 방문 일정을 맞춰드리며, 전자세금계산서와 견적서 발급을 지원합니다.',
  },
  {
    question: '출장 가능 지역과 출장비 기준은 어떻게 되나요?',
    answer:
      '서울 · 인천 · 경기 전 지역 출장 방문이 가능합니다. 표준 정찰제로 투명하게 운영되며, 지역 및 품목에 따른 상세 견적은 사진 전송 시 즉시 안내해 드립니다.',
  },
];

export interface ProcessGalleryItem {
  imageKey: string;
  label: string;
}

export interface RegionalReportItem {
  id: string;
  region: string;
  category: string;
  title: string;
  summary: string;
  metrics: string;
  blogUrl?: string;
  leftImageKey?: string;
  leftBadge?: string;
  rightImageKey?: string;
  rightBadge?: string;
  detailProblem?: string;
  detailSolution?: string;
  detailResult?: string;
  gallery?: ProcessGalleryItem[];
}

export const REGIONAL_REPORTS: RegionalReportItem[] = [
  {
    id: 'hanam-dog-sofa',
    region: '경기 하남시',
    category: 'BANFF PET CLEANING',
    title: '그레이 패브릭 소파 강아지 소변 얼룩·악취 바이오 케어',
    summary:
      '좌방석과 등받이 틈새에 스며든 반려견 소변 자국을 HEPA 건식 집진 후 미국 바이오 효소 분해, 고압 습식 추출 및 고온 스팀 살균으로 오염수까지 완벽 회수.',
    metrics: '고압 습식 추출 · 암모니아 악취 제로',
    blogUrl: 'https://blog.naver.com/banffcleanning/224442333292',
    leftImageKey: 'hanam-before1',
    leftBadge: '작업 전 오염 상태',
    rightImageKey: 'hanam-water',
    rightBadge: '습식 추출 오염수 확인',
    detailProblem:
      '반려견이 패브릭 소파 좌방석과 등받이 봉제선 틈새에 반복적으로 소변을 보아 넓게 얼룩이 번지고 암모니아 지린내가 심하게 배어 있던 상태였습니다.',
    detailSolution:
      '1) 고출력 HEPA 건식 장비로 섬유 속 반려견 털·각질·먼지를 1차 집진 → 2) 미국 전문 바이오 효소를 스펀지 심부까지 침투시켜 요산 결정 분해 → 3) 고압 습식 추출기로 우유빛 오염수를 반복 회수 후 140℃ 고온 스팀으로 최종 살균 마감했습니다.',
    detailResult:
      '스펀지 심부에 고여 있던 소변 오염수와 암모니아 악취 성분이 습식 추출 탱크로 깨끗하게 회수되어 냄새 재발 없이 산뜻하게 복원되었습니다.',
    gallery: [
      { imageKey: 'hanam-before1', label: '작업 전 1: 등받이·방석 틈새 소변 얼룩' },
      { imageKey: 'hanam-before2', label: '작업 전 2: 좌방석 봉제선 스며든 오염 자국' },
      { imageKey: 'hanam-hepa', label: '1단계: HEPA 건식 집진 필터 포집 오염물' },
      { imageKey: 'hanam-extract', label: '2단계: 고압 습식 추출 노즐 심부 세척' },
      { imageKey: 'hanam-water', label: '2단계(추출 결과): 소파 내부에서 회수된 탁한 오염수' },
      { imageKey: 'hanam-steam', label: '3단계(마무리): 고온 스팀 최종 살균 케어' },
    ],
  },
  {
    id: 'seoul-godeok-mattress',
    region: '서울 강동구 (고덕동)',
    category: 'BANFF HOME & PET CARE',
    title: '텐셀(TENCEL) 매트리스 다중 황변·소변 얼룩 정밀 복원',
    summary:
      '매트리스 상단 전반에 겹겹이 번진 노란 테두리 오염을 HEPA 건식 집진 후 바이오 효소 거품 브러싱, 습식 추출 및 고온 스팀 살균으로 원단 손상 없이 순백색 복원.',
    metrics: '전·후 황변 얼룩 100% 복원 · 오염수 완벽 추출',
    blogUrl: 'https://blog.naver.com/banffcleanning/224460050951',
    leftImageKey: 'godeok-before',
    leftBadge: '작업 전 (BEFORE)',
    rightImageKey: 'godeok-after',
    rightBadge: '작업 후 (AFTER)',
    detailProblem:
      '부드러운 텐셀(TENCEL) 니트 원단 매트리스 표면에 소변 및 체액 오염이 여러 차례 겹치면서 짙은 노란색 테두리(워터마크)가 넓게 고착된 상태였습니다.',
    detailSolution:
      '1) HEPA 건식 집진으로 섬유 속 미세먼지·각질을 제거 → 2) 얼룩 경계선 따라 바이오 효소 도포 및 전용 거품 브러싱으로 색소 연화 → 3) 고압 습식 추출 노즐로 심부 오염수를 반복 회수한 뒤 고온 스팀으로 최종 살균 마감했습니다.',
    detailResult:
      '섬세한 텐셀 원단의 보풀이나 수축 없이 짙었던 황변 테두리가 흔적 없이 사라졌으며, 살균 건조 마감 후 바로 사용 가능한 상태로 복원되었습니다.',
    gallery: [
      { imageKey: 'godeok-before', label: '작업 전: 텐셀 매트리스 전체 다중 황변 얼룩' },
      { imageKey: 'godeok-after', label: '작업 후: 황변 얼룩 완벽 제거 및 살균 마감' },
      { imageKey: 'godeok-hepa', label: '1단계: HEPA 건식 집진 필터 포집 먼지·진드기' },
      { imageKey: 'godeok-brush', label: '2단계: 전용 효소 거품 브러싱 얼룩 연화' },
      { imageKey: 'godeok-extract', label: '2단계: 고압 습식 추출 노즐 심부 세척' },
      { imageKey: 'godeok-water', label: '2단계(추출 결과): 매트리스 내부에서 회수된 오염수' },
      { imageKey: 'godeok-steam', label: '3단계(마무리): 고온 스팀 최종 살균 케어' },
    ],
  },
  {
    id: 'essa-premium-sofa',
    region: '에싸(ESSA) 프리미엄 소파',
    category: 'BANFF HOME CARE (B2C)',
    title: '에싸(ESSA) 기능성 패브릭 카우치 소파 분해·습식 정밀 케어',
    summary:
      '일반 물세척 시 얼룩 번짐이나 결 손상이 우려되는 고밀도 초극세사 에싸 소파를 쿠션 전량 분리 후 내부 프레임 HEPA 집진부터 원단 결 맞춤 습식 추출까지 완벽 케어.',
    metrics: '고밀도 원단 결 보존 · 내부 먼지·오염수 동시 제거',
    blogUrl: 'https://blog.naver.com/banffcleanning/224458428757',
    leftImageKey: 'essa-overview',
    leftBadge: '에싸(ESSA) 소파 현장 케어',
    rightImageKey: 'essa-extract',
    rightBadge: '심부 오염수 고압 습식 추출',
    detailProblem:
      '고밀도 초극세사 기능성 원단 특성상 가정 내 물티슈·일반 세제 사용 시 얼룩이 넓게 번지고, 쿠션 하부 프레임 틈새에 미세먼지와 머리카락이 다량 축적되어 있었습니다.',
    detailSolution:
      '1) 등쿠션·좌방석 분리 후 소파 하부 ESSA 프레임까지 HEPA 건식 집진 → 2) 원단 전용 중성 바이오 효소 도포 및 틈새 보호 전처리 → 3) 투명 습식 추출 노즐로 섬유 결 방향을 따라 압력을 조절해 심부 거품과 오염수를 반복 회수했습니다.',
    detailResult:
      '에싸 특유의 부드러운 터치감과 발수·방오 기능을 손상시키지 않으면서 내부 먼지와 섬유 속 피지·생활 오염수를 깨끗이 추출해 본연의 밝은 아이보리 톤을 되찾았습니다.',
    gallery: [
      { imageKey: 'essa-overview', label: '현장 전경: 에싸(ESSA) 카우치형 소파 전체 케어' },
      { imageKey: 'essa-frame', label: '1단계(하부): 쿠션 분리 후 소파 내부 프레임 건식 집진' },
      { imageKey: 'essa-hepa', label: '1단계(집진 결과): HEPA 필터에 포집된 내부 먼지·이물질' },
      { imageKey: 'essa-pretreat', label: '2단계: 기능성 원단 전용 약제 도포 및 봉제선 보호' },
      { imageKey: 'essa-seat', label: '3단계(좌방석): 초극세사 원단 결 맞춤 습식 추출' },
      { imageKey: 'essa-armrest', label: '3단계(측면): 팔걸이·모서리 라인 정밀 습식 세척' },
      { imageKey: 'essa-extract', label: '4단계(추출 결과): 투명 노즐로 회수되는 심부 오염수' },
    ],
  },
  {
    id: 'gimpo-unyang-mattress',
    region: '경기 김포시 (운양동)',
    category: 'BANFF HOME CARE (B2C)',
    title: '가정용 퀼팅 매트리스 다중 얼룩 제거 & 고온 스팀 습식 케어',
    summary:
      '화이트·그레이 퀼팅 매트리스 모서리에 고착된 갈색 오염 얼룩과 내부 미세먼지를 파워 브러시 HEPA 건식 집진, 고압 습식 추출 후 마지막 초고온 스팀 멸균으로 완벽 복원.',
    metrics: '건·습식 정밀 추출 · 최종 고온 스팀 멸균 마감',
    blogUrl: 'https://blog.naver.com/banffcleanning/224497047772',
    leftImageKey: 'unyang-before',
    leftBadge: '작업 전 오염 얼룩',
    rightImageKey: 'unyang-after',
    rightBadge: '얼룩 제거·복원 완료',
    detailProblem:
      '화이트 퀼팅 매트리스 모서리 봉제선 부위에 갈색 액체 오염 얼룩이 깊게 스며들어 테두리가 고착되었고, 여러 매트리스 내부에 각질·미세먼지가 축적된 상태였습니다.',
    detailSolution:
      '1) 파워 브러시 HEPA 건식 장비로 매트리스 전 면적의 진드기·미세먼지·머리카락을 1차 집진 → 2) 바이오 효소 전처리 후 투명 습식 추출 노즐로 맑은 물이 나올 때까지 고착 얼룩과 심부 오염수를 반복 회수 → 3) 건·습식 세척을 모두 마친 마지막 단계에서 패드형 스팀과 초고온 스팀 집중 분사로 원단 표면과 심부를 최종 멸균 마감했습니다.',
    detailResult:
      '모서리에 깊게 배어 있던 갈색 얼룩이 흔적 없이 순백색으로 복원되었으며, 심부 오염수 추출 후 마지막 고온 스팀 멸균까지 완료되어 위생적인 수면 환경을 되찾았습니다.',
    gallery: [
      { imageKey: 'unyang-before', label: '작업 전: 화이트 퀼팅 매트리스 모서리 오염 얼룩' },
      { imageKey: 'unyang-after', label: '작업 후: 오염 얼룩 흔적 없이 순백색 복원 완료' },
      { imageKey: 'unyang-vacuum', label: '1단계(건식 집진): 파워 브러시 HEPA 건식 딥클리닝' },
      { imageKey: 'unyang-hepa', label: '1단계(집진 결과): HEPA 필터에 포집된 미세먼지·머리카락' },
      { imageKey: 'unyang-extract1', label: '2단계(습식 추출 1): 그레이 퀼팅 매트리스 고압 습식 세척' },
      { imageKey: 'unyang-extract2', label: '2단계(습식 추출 2): 화이트 퀼팅 매트리스 정밀 얼룩 추출' },
      { imageKey: 'unyang-extract3', label: '2단계(습식 추출 3): 패턴 매트리스 전 면적 심부 추출' },
      { imageKey: 'unyang-water', label: '2단계(오염수 회수): 투명 탱크로 회수된 매트리스 내부 오염수' },
      { imageKey: 'unyang-steam1', label: '3단계(마무리 살균): 건·습식 완료 후 패드형 스팀 원단 표면 살균' },
      { imageKey: 'unyang-steam2', label: '3단계(마무리 멸균): 초고온 스팀 분사로 매트리스 심부 최종 멸균' },
    ],
  },
];