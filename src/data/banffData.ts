  export const SITE_CONFIG = {
    brandMain: 'BANFF CLEANING',
    brandPet: 'BANFF PET CLEANING',
    brandKo: '밴프클리닝',
    phoneDisplay: '010-3119-4566',
    phoneHref: 'tel:01031194566',
    phoneSubDisplay: '010-5661-3148',
    phoneSubHref: 'tel:01056613148',
    kakaoChannelUrl: 'https://pf.kakao.com/_KdxgrX', // 카카오톡 채널 채팅 URL로 변경
    web3FormsAccessKey: '2c2b873c-2c26-42b4-9861-3adc7b75bff9', // 4단계에서 발급받을 키 입력
    serviceAreas: ['서울특별시', '인천광역시', '고양시', '김포시'],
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
      serviceName: '매트리스 습식 + 고온 스팀 케어',
      spec: '슈퍼싱글(SS) / 퀸(Q) / 킹(K)·라지킹(LK)',
      standardPrice: '60,000원 ~ 100,000원',
      note: '양면 케어 및 진드기·피톤치드 항균 포함',
    },
    {
      category: '가정 케어 (B2C)',
      serviceName: '패브릭·아쿠아클린 소파 클리닝',
      spec: '3인용 / 4인용 / 카우치·코너형',
      standardPrice: '80,000원 ~ 150,000원',
      note: '생활 얼룩·땀·피지 오염 고압 습식 추출',
    },
    {
      category: '가정 케어 (B2C)',
      serviceName: '천연 가죽 소파 딥클리닝 & 컨디셔닝',
      spec: '3인용 ~ 4인용 이상 기준',
      standardPrice: '90,000원 ~ 160,000원',
      note: '전용 가죽 클리너 + 보습·코팅 마감',
    },
    {
      category: '반려동물 바이오 케어',
      serviceName: '강아지·고양이 소변(요산) 바이오 집중 케어',
      spec: '매트리스·소파·러그·카펫 (국소/전체)',
      standardPrice: '80,000원 ~ 180,000원',
      note: '365nm UV 진단 + 미국 전문 효소 분해 + 악취 중화',
    },
    {
      category: '반려동물 바이오 케어',
      serviceName: '반려동물 펫존(방석·캣타워·러그) 패키지',
      spec: '기본 케어 동시 신청 시 추가 옵션',
      standardPrice: '30,000원 ~ 70,000원',
      note: '반려동물 무해 친환경 바이오 제제 사용',
    },
    {
      category: '상업·숙박 (B2B)',
      serviceName: '카페·라운지 패브릭 의자 / 붙박이 소파',
      spec: '10석 이상 기준 (정기 계약 할인)',
      standardPrice: '개당 12,000원 ~ (협의)',
      note: '커피·음료 얼룩 제거, 야간·오픈 전 방문 가능',
    },
    {
      category: '상업·숙박 (B2B)',
      serviceName: '호텔·펜션·레지던스 객실 매트리스 정기 케어',
      spec: '객실 수량 및 주기별 맞춤 견적',
      standardPrice: '별도 B2B 단가표 적용',
      note: '세금계산서 발행 및 정기 위생 인증 리포트 제공',
    },
  ];
  
  export const FOUR_STEP_PROCESS = [
    {
      step: 'STEP 01',
      title: '365nm UV 정밀 오염 진단 & 건식 집진',
      subtitle: '육안으로 보이지 않는 소변 자국과 미세먼지·집먼지진드기 사체 제거',
      description:
        '파장 365nm 특수 UV 라이트로 반려동물 요산(Uric Acid) 얼룩과 숨은 유기물 오염 범위를 정밀 스캔한 뒤, 고출력 헤파(HEPA) 건식 진공 장비로 섬유 속 각질과 진드기 분변을 1차 흡입합니다.',
      badge: '정밀 스캔',
    },
    {
      step: 'STEP 02',
      title: '미국 전문 바이오 효소(Bio-Enzyme) 도포 및 분해',
      subtitle: '악취의 근원인 요산 결정과 단백질 오염을 분자 단위로 생분해',
      description:
        '일반 세제나 탈취제로 덮을 수 없는 암모니아·요산 결정을 미국 전문 바이오 효소제(Rocco & Roxie / Urine Off 계열)로 심부 침투시켜 냄새 원인균 자체를 근본적으로 분해합니다.',
      badge: '핵심 바이오 공정',
    },
    {
      step: 'STEP 03',
      title: '140℃ 고온 스팀 살균 & 섬유 불림',
      subtitle: '유해 세균·바이러스 99.9% 살균 및 찌든 때 연화 작용',
      description:
        '원단 손상을 방지하는 적정 압력의 고온 스팀을 분사하여 황색포도상구균, 대장균, 곰팡이 포자를 살균하고 섬유 깊숙이 고착된 커피·음료·피지 얼룩을 부드럽게 불려냅니다.',
      badge: '고온 멸균',
    },
    {
      step: 'STEP 04',
      title: '고압 습식 추출(Extraction) & 항균 피톤치드 마감',
      subtitle: '오염수와 세제 잔여물을 90% 이상 즉시 회수하여 당일 사용 가능',
      description:
        '온수 분사와 동시에 초강력 진공으로 오염수를 빨아들이는 습식 추출 공법으로 세제 잔여물을 남기지 않으며, 편백 피톤치드 항균 탈취 코팅으로 상쾌하게 마무리합니다.',
      badge: '잔여물 제로',
    },
  ];
  
  export const FAQ_ITEMS = [
    {
      question: '강아지·고양이 소변 냄새와 노란 얼룩이 정말 없어지나요?',
      answer:
        '반려동물 소변 속 요산(Uric Acid) 결정은 물이나 일반 세제로 닦으면 오히려 번지고 습도가 높을 때마다 악취가 재발합니다. 밴프 펫 클리닝은 365nm UV 라이트로 소변이 스며든 정확한 범위를 찾아낸 뒤, 반려동물 전용 바이오 효소제를 폼(내장재) 깊숙이 침투시켜 요산을 분해하고 습식 추출기로 뽑아내므로 재발을 최소화합니다.',
    },
    {
      question: '청소 후 매트리스나 소파 건조 시간은 얼마나 걸리나요?',
      answer:
        '고출력 습식 추출 장비가 분사된 수분의 90% 이상을 즉시 회수하기 때문에 작업 직후에도 표면이 축축하지 않고 보송한 편입니다. 실내 환기 또는 제습기·에어컨을 가동하시면 평균 3~5시간 이내에 완전 건조되어 당일 밤 바로 취침하실 수 있습니다.',
    },
    {
      question: '아이와 반려동물이 함께 쓰는 침대인데 약품이 안전한가요?',
      answer:
        '네, 안전합니다. 염소계 표백제(락스)나 독한 화학 계면활성제를 사용하지 않고, 영유아 및 반려동물 가정에서도 안심하고 사용할 수 있는 친환경 인증 세제와 생분해성 바이오 효소제만을 사용하며 맑은 물로 여러 번 헹굼 추출하여 잔여 세제를 남기지 않습니다.',
    },
    {
      question: '카페나 숙박업소 B2B 야간·새벽 작업 및 세금계산서 발행이 가능한가요?',
      answer:
        '가능합니다. 영업시간에 지장이 없도록 카페 마감 후 야간 시간대나 오픈 전 이른 오전 방문 일정을 맞춰드리며, 정식 사업자 등록 업체로서 전자세금계산서 및 견적서·거래명세서 발급을 지원합니다.',
    },
    {
      question: '출장 가능 지역은 어디까지인가요? 추가 출장비가 있나요?',
      answer:
        '김포 전지역, 인천(검단·청라·송도·계양·부평), 고양 일산(동구·서구), 서울 강서·양천·마포·영등포 권역은 기본 출장비 없이 정찰제 표준 가격으로 방문합니다. 그 외 수도권 인접 지역도 일정 조율 후 방문 가능합니다.',
    },
  ];
  
  export const REGIONAL_REPORTS = [
    {
      region: '김포 한강신도시 (운양동·장기동)',
      category: 'BANFF PET CLEANING',
      title: '퀸 사이즈 매트리스 고양이 소변 다중 오염 바이오 효소 케어',
      summary:
        'UV 정밀 탐지로 육안상 보이지 않던 4곳의 요산 얼룩을 확인하고 바이오 효소 2회 침투 및 고압 습식 추출 진행. 암모니아 악취 수치 0으로 회복 및 당일 건조 완료.',
      metrics: '소요시간 90분 | 오염수 탁도 상(重) → 맑음 확인',
    },
    {
      region: '인천 청라국제도시 (경서동)',
      category: 'BANFF CLEANING (B2C)',
      title: '4인용 아쿠아클린 패브릭 소파 음료·생활 오염 고온 스팀 추출',
      summary:
        '아이들이 쏟은 주스 얼룩과 팔걸이 피지 변색 부위를 전용 효소 전처리 후 140℃ 고온 스팀과 습식 추출로 원단 결 손상 없이 본연의 색감 복원.',
      metrics: '소요시간 80분 | 고온 스팀 살균 및 발수 보호 마감',
    },
    {
      region: '고양 일산동구 (정발산동·백석동)',
      category: 'BANFF CLEANING (B2B)',
      title: '로스터리 대형 카페 패브릭 체어 24석 & 붙박이 소파 정기 케어',
      summary:
        '영업 종료 후 밤 10시 야간 방문하여 에스프레소·라떼 얼룩이 집중된 좌석 24석을 일괄 습식 클리닝. 다음 날 오전 9시 오픈 전 완전 건조 완료.',
      metrics: '야간 B2B 작업 | 전자세금계산서 발행',
    },
    {
      region: '서울 강서구 (마곡동)',
      category: 'BANFF PET CLEANING',
      title: '노령견 배변 실수 라지킹 매트리스 & 거실 대형 러그 패키지 케어',
      summary:
        '매트리스와 거실 러그에 배어 있던 체취 및 소변 냄새를 바이오 효소 분해 공법으로 동시 케어하고 피톤치드 항균 코팅으로 마무리.',
      metrics: '소요시간 120분 | 패키지 할인 적용',
    },
  ];