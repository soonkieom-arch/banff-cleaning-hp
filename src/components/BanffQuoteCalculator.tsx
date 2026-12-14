import { useEffect, useMemo, useState } from "react";

/* ============================================================
 * 1. 기준 데이터 (단가 수정 시 이 영역의 price 값만 변경)
 * ============================================================ */

export type BanffRegionKey = "metro" | "west";

export interface BanffRegion {
  key: BanffRegionKey;
  label: string;
  areas: string;
  phone: string;
  tel: string;
}

export const BANFF_REGIONS: Record<BanffRegionKey, BanffRegion> = {
  metro: {
    key: "metro",
    label: "서울·강동·하남",
    areas: "서울 전역 · 강동구 · 하남시",
    phone: "010-3119-4546",
    tel: "tel:+821031194546",
  },
  west: {
    key: "west",
    label: "김포·인천·일산",
    areas: "김포 · 인천 · 일산(고양)",
    phone: "010-5661-3148",
    tel: "tel:+821056613148",
  },
};

export type BanffItemId = "mattress" | "fabricSofa" | "leatherSofa" | "carpet" | "petBio";

export interface BanffPriceOption {
  id: string;
  label: string;
  price: number;
  minutes: number;
  quoteOnly?: boolean;
}

export interface BanffItemDef {
  id: BanffItemId;
  name: string;
  caption: string;
  maxQty: number;
  options: BanffPriceOption[];
}

export const BANFF_ITEMS: BanffItemDef[] = [
  {
    id: "mattress",
    name: "매트리스 습식·고온 스팀 케어",
    caption: "양면 케어 · 진드기 제거 · 피톤치드 마감 포함",
    maxQty: 5,
    options: [
      { id: "SS", label: "SS 슈퍼싱글", price: 60000, minutes: 60 },
      { id: "Q", label: "Q 퀸", price: 80000, minutes: 70 },
      { id: "K", label: "K 킹", price: 90000, minutes: 80 },
      { id: "LK", label: "LK 라지킹", price: 100000, minutes: 90 },
    ],
  },
  {
    id: "fabricSofa",
    name: "패브릭·아쿠아클린 소파",
    caption: "생활 얼룩 고압 습식 추출 · 기능성 원단 발수 보존",
    maxQty: 3,
    options: [
      { id: "3", label: "3인용", price: 80000, minutes: 90 },
      { id: "4", label: "4인용", price: 110000, minutes: 120 },
      { id: "couch", label: "카우치형", price: 150000, minutes: 150 },
    ],
  },
  {
    id: "leatherSofa",
    name: "천연 가죽 소파 딥클리닝",
    caption: "전용 클리닝 + 보습·코팅 마감",
    maxQty: 3,
    options: [
      { id: "3", label: "3인용", price: 90000, minutes: 90 },
      { id: "4", label: "4인용", price: 120000, minutes: 120 },
      { id: "over4", label: "4인 이상", price: 160000, minutes: 150 },
    ],
  },
  {
    id: "carpet",
    name: "카펫·러그 케어",
    caption: "면적·소재 확인 후 별도 견적 (세트 할인 계산 제외)",
    maxQty: 3,
    options: [
      { id: "rug", label: "러그·소형", price: 0, minutes: 60, quoteOnly: true },
      { id: "living", label: "거실 카펫·중형", price: 0, minutes: 90, quoteOnly: true },
      { id: "large", label: "대형 카펫", price: 0, minutes: 120, quoteOnly: true },
    ],
  },
  {
    id: "petBio",
    name: "펫 바이오 케어 추가",
    caption: "강아지·고양이 소변 요산 분해 · 친환경 제제",
    maxQty: 3,
    options: [
      { id: "zone", label: "펫존·방석 추가", price: 30000, minutes: 30 },
      { id: "focus", label: "소변·악취 집중 케어", price: 80000, minutes: 60 },
    ],
  },
];

export const CHAIR_UNIT_PRICE = 12000;
export const CHAIR_MIN_QTY = 10;
export const CHAIR_MAX_QTY = 300;
export const CHAIR_BASE_MINUTES = 90;
export const CHAIR_MINUTES_PER_EXTRA_SEAT = 4;
export const SET_DISCOUNT_RATE = 0.1;

export const BANFF_SERVICE_TYPE = {
  pet: "[BANFF PET] 반려동물 소변·오염 바이오 케어",
  mattress: "[가정 B2C] 매트리스 습식·스팀 클리닝",
  sofa: "[가정 B2C] 패브릭·아쿠아클린·가죽 소파",
  set: "[세트 할인] 매트리스 + 소파 동시 케어",
  b2b: "[상업 B2B] 카페 의자·숙박업소 정기 케어",
} as const;

export interface BanffItemSelection {
  checked: boolean;
  optionId: string;
  qty: number;
}

export type BanffItemState = Record<BanffItemId, BanffItemSelection>;

export interface BanffChairSelection {
  enabled: boolean;
  qty: number;
}

/* ============================================================
 * 2. 계산 로직
 * ============================================================ */

export interface BanffQuoteLine {
  id: string;
  label: string;
  qty: number;
  unitPrice: number;
  amount: number;
  minutes: number;
  quoteOnly: boolean;
}

export interface BanffQuoteResult {
  lines: BanffQuoteLine[];
  itemCount: number;
  subtotal: number;
  discount: number;
  total: number;
  minutes: number;
  region: BanffRegion | null;
  hasQuoteOnly: boolean;
  serviceType: string | null;
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, Number.isFinite(value) ? Math.round(value) : min));

export const won = (value: number): string => value.toLocaleString("ko-KR");

export const formatDuration = (minutes: number): string => {
  if (minutes <= 0) return "0분";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `약 ${m}분`;
  return m === 0 ? `약 ${h}시간` : `약 ${h}시간 ${m}분`;
};

export function createInitialItemState(defaultCheckedItem?: BanffItemId): BanffItemState {
  const state = {} as BanffItemState;
  BANFF_ITEMS.forEach((item) => {
    state[item.id] = {
      checked: item.id === defaultCheckedItem,
      optionId: item.options[0]?.id ?? "",
      qty: 1,
    };
  });
  return state;
}

export function calcBanffQuote(
  items: BanffItemState,
  chairs: BanffChairSelection,
  regionKey: BanffRegionKey | null,
): BanffQuoteResult {
  const lines: BanffQuoteLine[] = [];

  BANFF_ITEMS.forEach((item) => {
    const selection = items[item.id];
    if (!selection || !selection.checked) return;

    const option =
      item.options.find((candidate) => candidate.id === selection.optionId) ?? item.options[0];
    if (!option) return;

    const qty = clamp(selection.qty, 1, item.maxQty);
    const quoteOnly = Boolean(option.quoteOnly) || option.price <= 0;

    lines.push({
      id: item.id,
      label: `${item.name} (${option.label})`,
      qty,
      unitPrice: option.price,
      amount: quoteOnly ? 0 : option.price * qty,
      minutes: option.minutes * qty,
      quoteOnly,
    });
  });

  if (chairs.enabled) {
    const qty = clamp(chairs.qty, CHAIR_MIN_QTY, CHAIR_MAX_QTY);
    lines.push({
      id: "chairs",
      label: `B2B 카페 의자·붙박이 소파 (${qty}석)`,
      qty,
      unitPrice: CHAIR_UNIT_PRICE,
      amount: CHAIR_UNIT_PRICE * qty,
      minutes: CHAIR_BASE_MINUTES + Math.max(0, qty - CHAIR_MIN_QTY) * CHAIR_MINUTES_PER_EXTRA_SEAT,
      quoteOnly: false,
    });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const itemCount = lines.filter((line) => !line.quoteOnly).length;
  const discount = itemCount >= 2 ? Math.round(subtotal * SET_DISCOUNT_RATE) : 0;
  const minutes = lines.reduce((sum, line) => sum + line.minutes, 0);

  const hasMattress = lines.some((line) => line.id === "mattress");
  const hasSofa = lines.some((line) => line.id === "fabricSofa" || line.id === "leatherSofa");
  const hasPet = lines.some((line) => line.id === "petBio");
  const hasChairs = lines.some((line) => line.id === "chairs");

  let serviceType: string | null = null;
  if (hasChairs) serviceType = BANFF_SERVICE_TYPE.b2b;
  else if (hasMattress && hasSofa) serviceType = BANFF_SERVICE_TYPE.set;
  else if (hasPet) serviceType = BANFF_SERVICE_TYPE.pet;
  else if (hasSofa) serviceType = BANFF_SERVICE_TYPE.sofa;
  else if (hasMattress) serviceType = BANFF_SERVICE_TYPE.mattress;

  return {
    lines,
    itemCount,
    subtotal,
    discount,
    total: subtotal - discount,
    minutes,
    region: regionKey ? BANFF_REGIONS[regionKey] : null,
    hasQuoteOnly: lines.some((line) => line.quoteOnly),
    serviceType,
  };
}

export function buildBanffQuoteSummary(result: BanffQuoteResult): string {
  const rows: string[] = ["[밴프클리닝 예상 견적 계산기 결과]"];

  rows.push(
    result.region
      ? `· 희망 권역: ${result.region.label} (${result.region.areas})`
      : "· 희망 권역: 미선택 (상담 시 확인 필요)",
  );

  if (result.region) rows.push(`· 담당 지점: ${result.region.phone}`);

  const priced = result.lines.filter((line) => !line.quoteOnly);
  const quoteOnly = result.lines.filter((line) => line.quoteOnly);

  if (priced.length > 0) {
    rows.push(`· 신청 품목: ${priced.map((line) => `${line.label} ${line.qty}건`).join(" / ")}`);
  }
  if (quoteOnly.length > 0) {
    rows.push(
      `· 별도 견적 품목: ${quoteOnly.map((line) => `${line.label} ${line.qty}건`).join(" / ")}`,
    );
  }
  if (result.lines.length === 0) rows.push("· 신청 품목: 미선택");

  rows.push(
    result.total > 0
      ? `· 예상 금액: ${won(result.total)}원 (VAT 별도)`
      : "· 예상 금액: 상담 후 안내",
  );
  if (result.discount > 0) {
    rows.push(
      `· 세트 할인: ${result.itemCount}품목 동시 신청 10% (-${won(result.discount)}원, 소계 ${won(
        result.subtotal,
      )}원)`,
    );
  }
  if (result.minutes > 0) rows.push(`· 예상 소요 시간: ${formatDuration(result.minutes)} (2인 1조 기준)`);
  if (result.serviceType) rows.push(`· 접수 구분(자동 선택): ${result.serviceType}`);
  if (result.hasQuoteOnly) rows.push("· 비고: 카펫·러그는 면적·소재 확인 후 별도 견적");
  rows.push("※ 위 금액은 표준 정찰제 기준 예상 금액이며, 현장 상태와 사진 확인 후 확정됩니다.");

  return rows.join("\n");
}

/* ============================================================
 * 3. 브라우저 동작
 * ============================================================ */

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fallback */
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-1000px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function scrollToQuoteForm(anchorId = "quote"): void {
  if (typeof document === "undefined") return;
  const section = document.getElementById(anchorId);
  if (!section) return;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
  const firstField = section.querySelector<HTMLElement>("input, textarea, select");
  firstField?.focus({ preventScroll: true });
}

const cx = (...parts: Array<string | false | null | undefined>): string =>
  parts.filter(Boolean).join(" ");

/* ============================================================
 * 4. 컴포넌트
 * ============================================================ */

export interface BanffQuoteCalculatorProps {
  onApplyQuote?: (summaryText: string) => void;
  defaultRegion?: BanffRegionKey | null;
  defaultCheckedItem?: BanffItemId;
  defaultChairsEnabled?: boolean;
  quoteAnchorId?: string;
  heading?: string;
  className?: string;
}

interface QtyStepperProps {
  value: number;
  min: number;
  max: number;
  label: string;
  onChange: (next: number) => void;
}

function QtyStepper({ value, min, max, label, onChange }: QtyStepperProps) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label={`${label} 줄이기`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 text-sm text-slate-700 disabled:opacity-40"
      >
        −
      </button>
      <span aria-live="polite" className="w-7 text-center text-sm font-semibold text-slate-900">
        {value}
      </span>
      <button
        type="button"
        aria-label={`${label} 늘리기`}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 text-sm text-slate-700 disabled:opacity-40"
      >
        +
      </button>
    </div>
  );
}

export function BanffQuoteCalculator({
  onApplyQuote,
  defaultRegion = null,
  defaultCheckedItem,
  defaultChairsEnabled = false,
  quoteAnchorId = "quote",
  heading = "실시간 예상 견적 계산기",
  className,
}: BanffQuoteCalculatorProps) {
  const [region, setRegion] = useState<BanffRegionKey | null>(defaultRegion);
  const [items, setItems] = useState<BanffItemState>(() =>
    createInitialItemState(defaultCheckedItem),
  );
  const [chairs, setChairs] = useState<BanffChairSelection>({
    enabled: defaultChairsEnabled,
    qty: CHAIR_MIN_QTY,
  });
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setItems(createInitialItemState(defaultCheckedItem));
    setChairs({ enabled: defaultChairsEnabled, qty: CHAIR_MIN_QTY });
    setNotice(null);
  }, [defaultCheckedItem, defaultChairsEnabled]);

  const result = useMemo(() => calcBanffQuote(items, chairs, region), [items, chairs, region]);
  const summary = useMemo(() => buildBanffQuoteSummary(result), [result]);
  const hasSelection = result.lines.length > 0;
  const chairQty = clamp(chairs.qty, CHAIR_MIN_QTY, CHAIR_MAX_QTY);

  const toggleItem = (id: BanffItemId) => {
    setNotice(null);
    setItems((prev) => ({ ...prev, [id]: { ...prev[id], checked: !prev[id].checked } }));
  };

  const changeOption = (id: BanffItemId, optionId: string) => {
    setItems((prev) => ({ ...prev, [id]: { ...prev[id], optionId } }));
  };

  const changeQty = (id: BanffItemId, qty: number) => {
    const item = BANFF_ITEMS.find((candidate) => candidate.id === id);
    const max = item ? item.maxQty : 9;
    setItems((prev) => ({ ...prev, [id]: { ...prev[id], qty: clamp(qty, 1, max) } }));
  };

  const handleApply = () => {
    if (!hasSelection) return;
    if (onApplyQuote) {
      onApplyQuote(summary);
      setNotice("계산 내용을 아래 견적 폼에 넣었습니다. 성함·연락처·희망 예산대를 확인 후 신청해 주세요.");
      return;
    }
    void copyToClipboard(summary).then((ok) => {
      setNotice(
        ok
          ? "계산 내용을 복사했습니다. 아래 견적 폼의 '상세 내용'에 붙여넣어 주세요."
          : "아래 '내용 복사' 버튼으로 계산 내용을 복사해 주세요.",
      );
      scrollToQuoteForm(quoteAnchorId);
    });
  };

  const handleCopy = () => {
    if (!hasSelection) return;
    void copyToClipboard(summary).then((ok) => {
      setNotice(ok ? "계산 내용을 복사했습니다." : "복사에 실패했습니다. 내용을 직접 선택해 주세요.");
    });
  };

  return (
    <section
      aria-labelledby="banff-quote-calculator-title"
      className={cx(
        "w-full rounded-3xl border border-banff-mint bg-white p-5 shadow-md sm:p-7",
        className,
      )}
    >
      <header>
        <p className="text-[11px] font-extrabold tracking-[0.22em] text-banff-sky">
          FAST ESTIMATE · 직영 정찰제
        </p>
        <h2
          id="banff-quote-calculator-title"
          className="mt-1 text-xl font-extrabold tracking-tight text-banff-navy sm:text-2xl"
        >
          {heading}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          품목을 고르면 중개 수수료 없는 직영 정찰제 기준 예상 금액과 소요 시간이 즉시 계산됩니다. (부가세 별도)
        </p>
      </header>

      {/* 1. 권역 */}
      <div className="mt-6">
        <h3 className="text-sm font-extrabold text-banff-navy">1. 방문 권역</h3>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {(Object.keys(BANFF_REGIONS) as BanffRegionKey[]).map((key) => {
            const option = BANFF_REGIONS[key];
            const active = region === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setRegion(active ? null : key)}
                className={cx(
                  "rounded-2xl border px-4 py-3 text-left transition",
                  active
                    ? "border-banff-sky bg-banff-ice"
                    : "border-slate-200 bg-white hover:border-slate-300",
                )}
              >
                <span className="block text-sm font-extrabold text-banff-navy">{option.label}</span>
                <span className="mt-0.5 block text-xs text-slate-500">{option.areas}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-slate-500">
          {result.region ? (
            <>
              담당 지점{" "}
              <a
                href={result.region.tel}
                className="font-bold text-banff-sky underline underline-offset-2"
              >
                {result.region.phone}
              </a>
              {" "}로 바로 연결됩니다.
            </>
          ) : (
            "권역을 선택하면 담당 지점 직통 전화번호가 표시됩니다."
          )}
        </p>
      </div>

      {/* 2. 품목 */}
      <div className="mt-6">
        <h3 className="text-sm font-extrabold text-banff-navy">2. 케어 품목 (복수 선택 시 10% 세트 할인)</h3>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {BANFF_ITEMS.map((item) => {
            const selection = items[item.id];
            const active = selection.checked;
            const current =
              item.options.find((option) => option.id === selection.optionId) ?? item.options[0];
            return (
              <div
                key={item.id}
                className={cx(
                  "rounded-2xl border p-4 transition",
                  active ? "border-banff-sky bg-banff-ice/70" : "border-slate-200 bg-white",
                )}
              >
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-start gap-3 text-left"
                >
                  <span
                    aria-hidden="true"
                    className={cx(
                      "mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-md border text-[11px] font-bold",
                      active
                        ? "border-banff-sky bg-banff-sky text-white"
                        : "border-slate-300 bg-white text-transparent",
                    )}
                  >
                    ✓
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-extrabold text-banff-navy">{item.name}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                      {item.caption}
                    </span>
                  </span>
                </button>

                {active && (
                  <div className="mt-3 space-y-2">
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-medium text-slate-600">규격</span>
                      <select
                        value={selection.optionId}
                        onChange={(event) => changeOption(item.id, event.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-banff-navy focus:border-banff-sky focus:outline-none"
                      >
                        {item.options.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.quoteOnly || option.price <= 0
                              ? `${option.label} · 별도 견적`
                              : `${option.label} · ${won(option.price)}원`}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-slate-600">수량</span>
                      {item.maxQty > 1 ? (
                        <QtyStepper
                          value={selection.qty}
                          min={1}
                          max={item.maxQty}
                          label={`${item.name} 수량`}
                          onChange={(next) => changeQty(item.id, next)}
                        />
                      ) : (
                        <span className="text-sm font-semibold text-banff-navy">{selection.qty}</span>
                      )}
                    </div>

                    {current && !current.quoteOnly && current.price > 0 && (
                      <p className="text-right text-xs font-extrabold text-banff-sky">
                        {won(current.price * selection.qty)}원
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. B2B 의자 */}
      <div
        className={cx(
          "mt-3 rounded-2xl border p-4 transition",
          chairs.enabled ? "border-banff-sky bg-banff-ice/70" : "border-slate-200 bg-white",
        )}
      >
        <button
          type="button"
          aria-pressed={chairs.enabled}
          onClick={() => {
            setNotice(null);
            setChairs((prev) => ({ ...prev, enabled: !prev.enabled }));
          }}
          className="flex w-full items-start gap-3 text-left"
        >
          <span
            aria-hidden="true"
            className={cx(
              "mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-md border text-[11px] font-bold",
              chairs.enabled
                ? "border-banff-sky bg-banff-sky text-white"
                : "border-slate-300 bg-white text-transparent",
            )}
          >
            ✓
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-extrabold text-banff-navy">
              B2B 카페 의자 · 붙박이 소파
            </span>
            <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
              10석 이상 · 개당 {won(CHAIR_UNIT_PRICE)}원 · 야간·오픈 전 방문, 세금계산서 발급
            </span>
          </span>
        </button>

        {chairs.enabled && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-[11px] font-medium text-slate-600">
              의자 수량
              <input
                type="number"
                inputMode="numeric"
                min={CHAIR_MIN_QTY}
                max={CHAIR_MAX_QTY}
                step={1}
                value={Number.isFinite(chairs.qty) && chairs.qty > 0 ? chairs.qty : ""}
                onChange={(event) =>
                  setChairs((prev) => ({
                    ...prev,
                    qty: event.target.value === "" ? 0 : Number(event.target.value),
                  }))
                }
                className="w-20 rounded-xl border border-slate-300 px-2 py-1.5 text-right text-sm font-semibold text-banff-navy focus:border-banff-sky focus:outline-none"
              />
              <span className="text-slate-500">석</span>
            </label>
            <span className="text-sm font-extrabold text-banff-sky">
              {won(CHAIR_UNIT_PRICE * chairQty)}원
            </span>
          </div>
        )}
        {chairs.enabled && chairs.qty < CHAIR_MIN_QTY && (
          <p className="mt-2 text-xs text-amber-600">
            {chairs.qty > 0
              ? `10석 미만은 계산 시 10석 기준(${won(CHAIR_UNIT_PRICE * CHAIR_MIN_QTY)}원)으로 안내됩니다.`
              : "의자 수량(10석 이상)을 입력해 주세요."}
          </p>
        )}
      </div>

      {/* 4. 결과 */}
      <div className="mt-6 overflow-hidden rounded-2xl bg-banff-navy text-white">
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-banff-mint">표준 정찰제 예상 견적</h3>
            {result.itemCount >= 2 && (
              <span className="rounded-full bg-banff-mint/20 px-2.5 py-1 text-[11px] font-extrabold text-banff-mint">
                2품목 10% 세트 할인 적용
              </span>
            )}
          </div>

          <p className="mt-2 text-3xl font-extrabold tracking-tight">
            {result.total > 0 ? `${won(result.total)}원` : "—"}
            <span className="ml-1.5 text-sm font-normal text-slate-300">(VAT 별도)</span>
          </p>

          <ul className="mt-4 space-y-1.5 border-t border-white/15 pt-4 text-sm">
            {result.lines.length === 0 && (
              <li className="text-slate-300">품목을 선택하면 예상 금액과 소요 시간이 계산됩니다.</li>
            )}
            {result.lines.map((line) => (
              <li key={line.id} className="flex items-start justify-between gap-3">
                <span className="min-w-0 text-slate-200">
                  {line.label}
                  {line.qty > 1 ? ` × ${line.qty}` : ""}
                </span>
                <span className="flex-none font-bold">
                  {line.quoteOnly ? "별도 견적" : `${won(line.amount)}원`}
                </span>
              </li>
            ))}
          </ul>

          {result.discount > 0 && (
            <div className="mt-2 flex items-center justify-between text-sm font-bold text-banff-mint">
              <span>세트 할인 ({result.itemCount}품목 · 10%)</span>
              <span>-{won(result.discount)}원</span>
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
            <span>예상 소요 {formatDuration(result.minutes)} · 2인 1조 풀공정</span>
            {result.region ? (
              <span>
                담당{" "}
                <a
                  href={result.region.tel}
                  className="font-bold text-white underline decoration-white/40 underline-offset-2"
                >
                  {result.region.phone}
                </a>
              </span>
            ) : (
              <span>권역 미선택</span>
            )}
          </div>

          {result.hasQuoteOnly && (
            <p className="mt-2 text-xs text-amber-300">
              카펫·러그는 면적·소재 확인 후 별도 견적이며, 세트 할인 계산에서 제외됩니다.
            </p>
          )}

          {/* 희망 예산 맞춤 조율 & 직영 안내 */}
          <div className="mt-4 rounded-xl bg-white/10 p-3.5 text-xs leading-relaxed text-slate-200">
            <p className="font-bold text-banff-mint">
              희망 예산에 맞춘 작업 범위(단면·부분 집중 케어) 조율도 가능합니다
            </p>
            <p className="mt-1 text-slate-300">
              플랫폼 중개 수수료가 없는 직영 표준가이며, 생각하신 예산대가 있다면 아래 견적 신청 폼에서{" "}
              <strong className="text-white">「희망 예산대」</strong>를 선택해 남겨주세요. 오염 범위에 맞춰 최적 공정을 안내해 드립니다.
            </p>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleApply}
              disabled={!hasSelection}
              className="rounded-xl bg-banff-coral px-4 py-3 text-sm font-extrabold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/50"
            >
              이 내용으로 견적 신청
            </button>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!hasSelection}
              className="rounded-xl border border-white/25 px-4 py-3 text-sm font-bold text-white transition hover:border-white/50 disabled:cursor-not-allowed disabled:border-white/10 disabled:text-white/40"
            >
              내용 복사
            </button>
          </div>

          {notice && (
            <p aria-live="polite" className="mt-3 text-xs font-bold leading-relaxed text-banff-mint">
              {notice}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default BanffQuoteCalculator;
