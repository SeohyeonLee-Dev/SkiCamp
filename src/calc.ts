import {
  SHUTTLE_FEE,
  LODGING_NIGHTS,
  lodgingTotal,
  clothesPacks,
  rateA,
  rateB,
  tripDays,
  hoursList,
  type ClothesPackId,
  type ClothesTier,
  type DayKey,
  type DayType,
  type EquipKind,
  type Hours,
  type Mode,
} from "./data";

export const won = (n: number) => "₩" + Math.round(n).toLocaleString("ko-KR");
const ceil100 = (n: number) => Math.ceil(n / 100) * 100;

// ---------- 단가 ----------
export function liftPrice(mode: Mode, h: Hours, dt: DayType): number {
  if (mode === "B" && h !== "4h") return rateB.lift[dt][h];
  return rateA.lift[h];
}

export function equipPrice(mode: Mode, kind: EquipKind, h: Hours, dt: DayType): number {
  const a = rateA.equip[kind];
  const b = rateB.equip[kind];
  if (!a || !b) return 0; // 요금표가 없으면 화면에서 선택할 수 없다
  if (mode === "B" && h !== "4h") return b[dt][h];
  return a[h];
}

export function clothesPrice(mode: Mode, tier: ClothesTier): number {
  if (mode === "B" && tier === "full") return rateB.clothesFull;
  return rateA.clothes[tier];
}

/** 1인 숙박비 (100원 단위 올림). 총액 × (묵는 박수 ÷ 전체 박수) ÷ 숙박 인원 */
export function lodgingPerPerson(people: number, nights: number): number {
  if (nights <= 0) return 0;
  return ceil100((lodgingTotal(people) * nights) / LODGING_NIGHTS / people);
}

// ---------- 1일 기준 옵션 조합 ----------
export interface DayCombo {
  hours: Hours;
  equip: boolean; // 일반 스키 기준
  clothes: boolean; // 종일(주야) 기준
  a: number; // ① 셔틀 미이용
  bExcl: number; // ② 패키지, 셔틀비 별도
  bIncl: number; // ② 패키지, 셔틀비 포함
}

export function dayCombos(dt: DayType): DayCombo[] {
  const rows: DayCombo[] = [];
  for (const { id: hours } of hoursList) {
    for (const [equip, clothes] of [
      [false, false],
      [true, false],
      [false, true],
      [true, true],
    ] as const) {
      const sum = (mode: Mode) =>
        liftPrice(mode, hours, dt) +
        (equip ? equipPrice(mode, "standard", hours, dt) : 0) +
        (clothes ? clothesPrice(mode, "full") : 0);
      const bExcl = sum("B");
      rows.push({ hours, equip, clothes, a: sum("A"), bExcl, bIncl: bExcl + SHUTTLE_FEE });
    }
  }
  return rows;
}

// ---------- 내 선택 ----------
export interface Plan {
  nights: number; // 0 = 숙박 안 함, 2 또는 3
  shuttle: boolean;
  lift: Record<DayKey, Hours | "none">;
  equip: EquipKind | "none";
  clothesMode: "none" | "daily" | "multi";
  clothesDaily: Record<DayKey, ClothesTier | "none">;
  clothesPack: ClothesPackId;
}

export interface Line {
  name: string;
  note: string;
  amount: number;
}

export interface SkiCost {
  lines: Line[];
  total: number;
}

const hoursText = (h: Hours) => h.replace("h", "시간");
const tierLabel: Record<ClothesTier, string> = { half: "반일", mid: "주간·오후야간", full: "종일" };

/** 스키 비용 (리프트 + 장비 + 의류). 인원수와 무관하다. */
export function skiCost(plan: Plan, mode: Mode): SkiCost {
  const lines: Line[] = [];

  let lift = 0;
  let equip = 0;
  const liftNotes: string[] = [];
  const equipNotes: string[] = [];
  for (const d of tripDays) {
    const h = plan.lift[d.key];
    if (h === "none") continue;
    lift += liftPrice(mode, h, d.type);
    liftNotes.push(`${d.short} ${hoursText(h)}`);
    if (plan.equip !== "none") {
      const price = equipPrice(mode, plan.equip, h, d.type);
      equip += price;
      equipNotes.push(`${d.short} ${hoursText(h)}`);
    }
  }
  if (lift > 0) lines.push({ name: "리프트권", note: liftNotes.join(" · "), amount: lift });
  if (equip > 0) {
    const kind = plan.equip === "premium" ? "고급 스키" : "일반 스키";
    lines.push({ name: "장비 렌탈", note: `${kind} · ${equipNotes.join(" · ")}`, amount: equip });
  }

  if (plan.clothesMode === "daily") {
    let sum = 0;
    const notes: string[] = [];
    for (const d of tripDays) {
      const tier = plan.clothesDaily[d.key];
      if (tier === "none") continue;
      sum += clothesPrice(mode, tier);
      notes.push(`${d.short} ${tierLabel[tier]}`);
    }
    if (sum > 0) lines.push({ name: "의류 렌탈", note: notes.join(" · "), amount: sum });
  } else if (plan.clothesMode === "multi") {
    // 연박권은 ① 요금표에만 있어 ② 에서도 같은 금액을 적용한다
    const pack = clothesPacks.find((p) => p.id === plan.clothesPack);
    if (pack) {
      lines.push({ name: "의류 렌탈", note: `연박 ${pack.label} (연속 ${pack.days}일)`, amount: pack.price });
    }
  }

  return { lines, total: lines.reduce((s, l) => s + l.amount, 0) };
}

/** 셔틀비를 뺀 스키 비용 차이: ②(패키지 요금) − ①(제휴 요금). 음수면 셔틀 이용 쪽이 저렴. 인원과 무관. */
export function shuttleDiff(plan: Plan): number {
  return skiCost(plan, "B").total - skiCost(plan, "A").total;
}
