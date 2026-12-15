// 선택한 옵션을 이 기기·브라우저의 localStorage 에 저장하고 새로고침 때 복원한다.
// 서버가 없어서 기기끼리 공유되지는 않는다. 저장값이 깨졌거나 옛 버전이면 기본값을 쓴다.
import type { Plan } from "./calc";
import {
  clothesPacks,
  clothesTiers,
  hoursList,
  nightOptions,
  premiumReady,
  tripDays,
  type ClothesPackId,
  type ClothesTier,
  type DayType,
  type Hours,
} from "./data";

// 선택지 구성이 바뀌면 이 숫자를 올려서 옛 저장값을 무시하게 한다.
const KEY = "ski-0130:v2"; // v2: 2박 3일(금~일)로 바뀐 일정. 옛 선택(3박·월요일 등)은 무시한다

export interface SavedState {
  plan: Plan;
  compareType: DayType;
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** 값이 허용 목록에 있으면 그대로, 아니면 기본값 */
function oneOf<T extends string | number>(v: unknown, allowed: readonly T[], fallback: T): T {
  return allowed.includes(v as T) ? (v as T) : fallback;
}

const nightsOpts: readonly number[] = [0, ...nightOptions.map((o) => o.nights)];
const liftOpts: readonly (Hours | "none")[] = ["none", ...hoursList.map((h) => h.id)];
const equipOpts: readonly Plan["equip"][] = premiumReady ? ["none", "standard", "premium"] : ["none", "standard"];
const clothesModeOpts: readonly Plan["clothesMode"][] = ["none", "daily", "multi"];
const tierOpts: readonly (ClothesTier | "none")[] = ["none", ...clothesTiers.map((c) => c.id)];
const packOpts: readonly ClothesPackId[] = clothesPacks.map((p) => p.id);
const compareOpts: readonly DayType[] = ["weekend", "weekday"];

/** 저장된 선택을 읽는다. 없거나 읽을 수 없으면 defaults 를 그대로 돌려준다. */
export function loadState(defaults: SavedState): SavedState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults;
    const saved: unknown = JSON.parse(raw);
    if (!isObj(saved) || !isObj(saved["plan"])) return defaults;

    const p = saved["plan"];
    const d = defaults.plan;
    const liftIn: Record<string, unknown> = isObj(p["lift"]) ? p["lift"] : {};
    const clothesIn: Record<string, unknown> = isObj(p["clothesDaily"]) ? p["clothesDaily"] : {};

    const lift = { ...d.lift };
    const clothesDaily = { ...d.clothesDaily };
    for (const day of tripDays) {
      lift[day.key] = oneOf(liftIn[day.key], liftOpts, d.lift[day.key]);
      clothesDaily[day.key] = oneOf(clothesIn[day.key], tierOpts, d.clothesDaily[day.key]);
    }

    return {
      plan: {
        nights: oneOf(p["nights"], nightsOpts, d.nights),
        shuttle: typeof p["shuttle"] === "boolean" ? p["shuttle"] : d.shuttle,
        lift,
        equip: oneOf(p["equip"], equipOpts, d.equip),
        clothesMode: oneOf(p["clothesMode"], clothesModeOpts, d.clothesMode),
        clothesDaily,
        clothesPack: oneOf(p["clothesPack"], packOpts, d.clothesPack),
      },
      compareType: oneOf(saved["compareType"], compareOpts, defaults.compareType),
    };
  } catch {
    // 저장소를 못 쓰거나(사생활 보호 모드 등) JSON 이 깨진 경우: 기본값으로 시작
    return defaults;
  }
}

export function saveState(state: SavedState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // 저장할 수 없어도 계산기는 그대로 동작한다
  }
}
