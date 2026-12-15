// 일정과 요금표. 내용이 바뀌면 이 파일만 수정하면 된다.
// 요금은 26/27시즌 대인·일반 기준, 단위: 원.

// ---------- 타입 ----------
export type Hours = "4h" | "6h" | "8h";
export type DayType = "weekend" | "weekday";
export type ClothesTier = "half" | "mid" | "full";
export type EquipKind = "standard" | "premium";
export type Mode = "A" | "B"; // A: ① 셔틀 미이용(제휴카드 할인가), B: ② 셔틀 패키지

// ---------- 날짜 ----------
/** 요금 구분(type): 금 주중, 토·일 주말 */
export const tripDays = [
  { key: "fri", date: "1/29", short: "금", type: "weekday" },
  { key: "sat", date: "1/30", short: "토", type: "weekend" },
  { key: "sun", date: "1/31", short: "일", type: "weekend" },
] as const satisfies readonly { key: string; date: string; short: string; type: DayType }[];

export type DayKey = (typeof tripDays)[number]["key"];

// ---------- 일정 ----------
export interface ScheduleItem {
  time?: string;
  text: string;
}

export interface Day {
  key: DayKey;
  items: ScheduleItem[];
}

export const trip = {
  title: "YONGPYONG SKI CAMP", // 한글로 하려면 "용평 스키 캠프"
  period: "1월 29일(금) ~ 1월 31일(일) · 2박 3일",
  place: "모나 용평", // 스키장
  lodging: "아이원 리조트 평창", // 숙소
};

export const schedule: Day[] = [
  {
    key: "fri",
    items: [
      { time: "12:00", text: "집결 및 점심 식사" },
      { time: "13:00", text: "장비 렌탈 및 스키 시작" },
      { text: "저녁 식사" },
      { time: "21:30", text: "스키 종료 및 숙소 복귀" },
      { time: "22:00", text: "정리 및 친목 시간 (+ 야식 타임~)" },
      { text: "금요일 늦은 참여도 가능해요" },
    ],
  },
  {
    key: "sat",
    items: [
      { text: "컨디션에 따라 유동적으로 진행" },
      { text: "전일과 유사한 일정으로 운영 예정" },
    ],
  },
  {
    key: "sun",
    items: [
      { time: "10:30", text: "체크아웃" },
      { time: "11:30", text: "점심 식사 후 귀가" },
      { text: "이후 스키 추가 이용 희망자는 자유롭게 이용 후 귀가" },
    ],
  },
];

// ---------- 메뉴(연락처) ----------
export const contact = {
  instagramId: "@np0._.0qn",
  instagramUrl: "https://www.instagram.com/np0._.0qn/",
  phone: "010-5341-3362", // 카카오톡 ID/번호 표시용. 바로가기 링크는 만들지 않는다.
  applyUrl: "https://naver.me/xfb2z7hK", // 신청하기 버튼/메뉴가 여는 주소
};

export const transportNote =
  "숙소는 아이원 리조트 평창이에요. 스키장까지 택시로 약 10분 거리라서 숙소와 스키장 사이는 택시로 오갈 예정입니다.";

export const scheduleNote =
  "위는 기본 일정입니다. 4시간·6시간권을 이용하거나 특정 일자에 참여하지 않는 분은 개별 일정이 다를 수 있어요.";

// ---------- 선택지 ----------
export const hoursList: { id: Hours; label: string }[] = [
  { id: "4h", label: "4시간" },
  { id: "6h", label: "6시간" },
  { id: "8h", label: "8시간" },
];

export const clothesTiers: { id: ClothesTier; label: string }[] = [
  { id: "half", label: "반일" }, // 오전 / 오후 / 야간
  { id: "mid", label: "주간·오후야간" },
  { id: "full", label: "종일(주야)" },
];

export const equipKinds: { id: EquipKind; label: string }[] = [
  { id: "standard", label: "일반 스키" },
  { id: "premium", label: "고급 스키" },
];

/** 의류 연박권 (연속 일자 이용). 일수에 따라 총액이 정해진다. */
export const clothesPacks = [
  { id: "2", label: "2일권", days: 2, price: 77000 },
  { id: "3", label: "3일권", days: 3, price: 83000 }, // 이번 일정(3일)이 최대라 4일권은 뺐다
] as const;

export type ClothesPackId = (typeof clothesPacks)[number]["id"];

// ---------- 숙박 ----------
export const PEOPLE_LIST = [6, 7, 8, 9, 10] as const;

/**
 * 숙박 총액: 아이원 리조트 평창 2박 3일(1/29~1/31) 전체. 인원에 따라 달라진다.
 * 6인 529,000원 / 7인 +40,000원 / 8~10인 +80,000원
 */
export function lodgingTotal(people: number): number {
  const BASE = 529000;
  if (people <= 6) return BASE;
  if (people === 7) return BASE + 40000;
  return BASE + 80000;
}
export const LODGING_NIGHTS = 2;

/** 숙박 선택지. 1인 숙박비 = 총액 × (묵는 박수 ÷ 2) ÷ 인원 */
export const nightOptions = [
  // 금액이 적은 쪽이 항상 왼쪽: 미숙박 → 1박 → 2박 (버튼과 숙박 표 열 순서가 모두 이 순서를 따른다)
  { nights: 1, label: "1박", range: "날짜 무관" },
  { nights: 2, label: "2박", range: "1/29~1/31" },
] as const;

export const SHUTTLE_FEE = 36000; // 왕복, 1인

// ---------- 요금표 ----------
/** ① 셔틀 미이용: 제휴카드 할인가 (리프트 20%↓, 장비 25%↓, 의류 정가) */
export const rateA = {
  lift: { "4h": 63200, "6h": 71200, "8h": 79200 } satisfies Record<Hours, number>,
  equip: {
    standard: { "4h": 33000, "6h": 36750, "8h": 40500 } satisfies Record<Hours, number>, // 2일권 81,000 (8시간 × 2와 동일)
    // TODO: 고급 스키 요금표를 받으면 채운다. null 이면 화면에서 선택할 수 없다.
    premium: null as Record<Hours, number> | null,
  },
  clothes: { half: 22000, mid: 33000, full: 50000 } satisfies Record<ClothesTier, number>,
};

/** ② 셔틀 이용 시 패키지 할인가 (4시간권은 ① 요금 적용, 의류는 종일만 패키지가) */
export const rateB = {
  lift: {
    weekday: { "6h": 52000, "8h": 58000 },
    weekend: { "6h": 61000, "8h": 68000 },
  },
  equip: {
    standard: {
      weekday: { "6h": 25000, "8h": 28000 },
      weekend: { "6h": 30000, "8h": 33000 },
    },
    // TODO: 고급 스키 패키지 요금표 (주중/주말 × 6h/8h)
    premium: null as Record<DayType, { "6h": number; "8h": number }> | null,
  },
  clothesFull: 19000, // 주중·주말 동일
};

export const premiumReady = rateA.equip.premium !== null && rateB.equip.premium !== null;
