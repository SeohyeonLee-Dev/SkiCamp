import "./style.css";
import {
  LODGING_NIGHTS,
  lodgingTotal,
  PEOPLE_LIST,
  contact,
  SHUTTLE_FEE,
  clothesPacks,
  clothesTiers,
  equipKinds,
  hoursList,
  nightOptions,
  premiumReady,
  schedule,
  scheduleNote,
  transportNote,
  trip,
  tripDays,
  type DayKey,
  type DayType,
  type Mode,
} from "./data";
import {
  clothesPrice,
  dayCombos,
  equipPrice,
  liftPrice,
  lodgingPerPerson,
  shuttleDiff,
  skiCost,
  won,
  type DayCombo,
  type Plan,
} from "./calc";
import { loadState, saveState, type SavedState } from "./storage";
import { saveAsImage } from "./saveImage";

const ICON_INSTAGRAM = `<svg class="menu-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>`;
const ICON_CHAT = `<svg class="menu-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z"/></svg>`;

// 단독 배포(Lambda)에서는 다른 일정 페이지로 가는 링크를 숨긴다.
const standalone = document.documentElement.hasAttribute("data-standalone");

// ---------- 상태 ----------
// 기본값은 전부 "이용 안 함" (합계 0원). 각자 필요한 것만 골라서 계산한다.
const defaults: SavedState = {
  plan: {
    nights: 0,
    shuttle: false,
    lift: { fri: "none", sat: "none", sun: "none" },
    equip: "none",
    clothesMode: "none",
    clothesDaily: { fri: "none", sat: "none", sun: "none" },
    clothesPack: "2",
  },
  compareType: "weekend",
};
// 이 기기에 저장된 선택이 있으면 복원한다 (새로고침해도 유지)
const restored = loadState(defaults);
const plan: Plan = restored.plan;
let compareType: DayType = restored.compareType;

const modeOf = (): Mode => (plan.shuttle ? "B" : "A");

// ---------- 템플릿 ----------
interface Opt {
  id: string;
  label: string;
  price?: string; // data-p 키 (모드에 따라 바뀌는 가격 표시)
  sub?: string; // 고정 보조 문구
  disabled?: boolean;
}

function segmented(name: string, options: Opt[], checked: string, extra = ""): string {
  return `<div class="seg-group c${options.length} ${extra}" role="radiogroup">${options
    .map((o) => {
      const small = o.price ? `<small data-p="${o.price}"></small>` : o.sub ? `<small>${o.sub}</small>` : "";
      return `<label class="seg"><input type="radio" name="${name}" value="${o.id}"${o.id === checked ? " checked" : ""}${o.disabled ? " disabled" : ""}>
        <span>${o.label}${small}</span></label>`;
    })
    .join("")}<i class="seg-ind" aria-hidden="true"></i></div>`;
}

// 비용이 0원인 선택지("이용 안 함")를 항상 맨 왼쪽에 둔다
const yesNo = (yes: string, no: string): Opt[] => [
  { id: "no", label: no },
  { id: "yes", label: yes },
];

const dayChip = (key: DayKey): string => {
  const d = tripDays.find((x) => x.key === key);
  return d ? `<span class="dlabel d-${d.key}">${d.date} (${d.short})</span>` : "";
};

function scheduleHtml(): string {
  return schedule
    .map(
      (d) => `
      <div class="day d-${d.key}">
        <div class="day-head">${dayChip(d.key)}</div>
        <ul class="items">${d.items
          .map((i) => `<li><time>${i.time ?? "·"}</time><span>${i.text}</span></li>`)
          .join("")}</ul>
      </div>`,
    )
    .join("");
}

/** 인원별 숙박 총액과 1인 숙박비. 선택한 박수 열을 굵게 표시한다. */
function lodgingTableHtml(): string {
  return PEOPLE_LIST.map(
    (n) =>
      `<tr><td>${n}인</td><td class="dim">${won(lodgingTotal(n))}</td>${nightOptions
        .map((o) => `<td class="${o.nights === plan.nights ? "strong" : "dim"}">${won(lodgingPerPerson(n, o.nights))}</td>`)
        .join("")}</tr>`,
  ).join("");
}

function cat(no: string, title: string, body: string, id = ""): string {
  return `
  <div class="cat"${id ? ` id="${id}"` : ""}>
    <div class="cat-head"><span class="cat-no">${no}</span><h3 class="cat-title">${title}</h3></div>
    ${body}
  </div>`;
}

function sub(no: string, title: string, body: string): string {
  return `
  <div class="subcat">
    <div class="sub-head"><span class="sub-no">${no}</span><span class="sub-title">${title}</span></div>
    ${body}
  </div>`;
}

function dateRow(key: DayKey, control: string): string {
  return `<div class="daterow">${dayChip(key)}${control}</div>`;
}

function liftHtml(): string {
  return tripDays
    .map((d) =>
      dateRow(
        d.key,
        segmented(
          `lift-${d.key}`,
          [
            { id: "none", label: "이용 안 함" },
            ...hoursList.map((h) => ({ id: h.id, label: h.label, price: `lift|${d.key}|${h.id}` })),
          ],
          plan.lift[d.key],
        ),
      ),
    )
    .join("");
}

function equipHtml(): string {
  const opts: Opt[] = [
    { id: "none", label: "렌탈 안 함" },
    ...equipKinds.map((k) => ({
      id: k.id,
      label: k.label,
      sub: k.id === "premium" && !premiumReady ? "요금 준비 중" : undefined,
      disabled: k.id === "premium" && !premiumReady,
    })),
  ];
  return `${segmented("equip", opts, plan.equip)}<p class="hint" id="equipHint"></p>`;
}

function clothesHtml(): string {
  const daily = tripDays
    .map((d) =>
      dateRow(
        d.key,
        segmented(
          `clothes-${d.key}`,
          [
            { id: "none", label: "이용 안 함" },
            ...clothesTiers.map((c) => ({ id: c.id, label: c.label, price: `clothes|${d.key}|${c.id}` })),
          ],
          plan.clothesDaily[d.key],
        ),
      ),
    )
    .join("");
  const packs = `${segmented(
    "clothesPack",
    clothesPacks.map((p) => ({ id: p.id, label: p.label, sub: won(p.price) })),
    plan.clothesPack,
  )}<p class="hint">연속된 날짜에 이용하는 요금이에요.</p>`;
  return `
    ${segmented(
      "clothesMode",
      [
        { id: "none", label: "렌탈 안 함" },
        { id: "daily", label: "날짜별" },
        { id: "multi", label: "연박권", sub: "연속 이용" },
      ],
      plan.clothesMode,
    )}
    <div id="clothesDaily" class="panel" hidden>${daily}</div>
    <div id="clothesPack" class="panel" hidden>${packs}</div>`;
}

function layout(): string {
  const lodging = `
    ${segmented(
      "nights",
      [
        { id: "0", label: "미숙박" },
        ...nightOptions.map((o) => ({ id: String(o.nights), label: o.label, sub: o.range })),
      ],
      String(plan.nights),
    )}
    <div id="lodgingWrap">
      <p class="lodging-total"><b>${trip.lodging}</b> <span class="hint">${LODGING_NIGHTS}박 · 인원에 따라 총액이 달라져요</span></p>
      <table>
        <thead><tr><th>숙박 인원</th><th>${LODGING_NIGHTS}박 총액</th>${nightOptions
          .map((o) => `<th>${o.label} 1인</th>`)
          .join("")}</tr></thead>
        <tbody id="lodgingRows"></tbody>
      </table>
      <p class="footnote"><span class="tag-pre">미리 입금</span> 1인 숙박비 = 숙박 총액 × (묵는 박수 ÷ ${LODGING_NIGHTS}박) ÷ 인원. 100원 단위로 올림했습니다.</p>
    </div>`;

  const shuttle = `
    ${segmented("shuttle", yesNo(`셔틀 이용 · 왕복 ${won(SHUTTLE_FEE)}`, "이용 안 함"), plan.shuttle ? "yes" : "no")}
    <p class="hint">셔틀을 이용하면 리프트·장비·의류에 <b>패키지 할인가</b>가 적용돼요. 미이용 시에는 제휴카드 할인가입니다.</p>`;

  const ski = `
    ${sub("3-1", "리프트권", `${liftHtml()}<p class="hint">시간은 첫 리프트 탑승 시점부터 차감돼요.</p>`)}
    ${sub("3-2", "장비 렌탈", equipHtml())}
    ${sub("3-3", "의류 렌탈", clothesHtml())}`;

  const detail = `
    <p class="vs-diff" id="vsDiff"></p>
    <h4 class="mini">스키 비용 내역 <span class="hint" id="modeLabel"></span></h4>
    <ul class="lines" id="lines"></ul>`;

  const settle = `
    <dl class="capture-only cap-sum" id="captureSummary"></dl>
    <div class="prepay">
      <span class="prepay-tag">선입금</span>
      <p><b>숙박비만</b> 미리 입금해 주세요. 스키·셔틀 비용은 각자 현장에서 결제합니다.</p>
    </div>
    ${sub(
      "5-1",
      "선입금 (숙박비)",
      `<div class="plist-head"><span>숙박 인원</span><span>1인 선입금</span></div>
       <div id="prepaid"></div>`,
    )}
    ${sub(
      "5-2",
      "현장 결제 (스키·셔틀)",
      `<div class="plist-head"><span>인원과 무관</span><span>1인 현장 결제</span></div>
       <div class="prow"><span class="p-n">합계</span><span class="p-big" id="onsiteTotal"></span></div>
       <ul class="lines" id="onsiteLines"></ul>`,
    )}
    <p class="footnote">요금 구분은 1/29(금) 주중, 1/30(토)·1/31(일) 주말로 적용했습니다. 연박 의류권과 ② 패키지에 없는 항목은 ① 요금을 씁니다.</p>`;

  return `
  <header class="topbar">
    <div class="topbar-in">
      <span class="topbar-title">26/27 SKI</span>
      <button type="button" class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menuPanel">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span>메뉴</span>
      </button>
    </div>
    <nav class="menu-panel" id="menuPanel" aria-label="메뉴" hidden>
      <ul class="menu-list">
        <li><a class="menu-item" href="#sec-schedule">예상 일정</a></li>
        <li><a class="menu-item" href="#sec-calc">비용 계산기</a></li>
        <li><a class="menu-item" href="#sec-combo">1일 기준 옵션별 1인 비용</a></li>
        <li class="menu-gap"><a class="menu-item" href="${contact.instagramUrl}" target="_blank" rel="noopener noreferrer">${ICON_INSTAGRAM}<span>${contact.instagramId}</span><span class="menu-val">↗</span></a></li>
        <li><div class="menu-item static">${ICON_CHAT}<span>톡</span><span class="menu-val">${contact.phone}</span></div></li>
        <li class="menu-gap"><a class="menu-item menu-apply" href="${contact.applyUrl}" target="_blank" rel="noopener noreferrer"><span>신청하기</span><span class="menu-val">↗</span></a></li>
      </ul>
    </nav>
  </header>

  <div class="page">
    ${standalone ? "" : `<a class="back" href="index.html">← 전체 일정</a>`}
    <h1>${trip.title}</h1>
    <p class="period">${trip.period} · ${trip.place}</p>

    <section id="sec-schedule" aria-labelledby="h-schedule">
      <h2 id="h-schedule">예상 일정 <span class="hint">(기본)</span></h2>
      ${scheduleHtml()}
      <p class="notice">🚕 ${transportNote}</p>
      <p class="footnote">${scheduleNote}</p>
    </section>

    <section id="sec-calc" aria-labelledby="h-calc">
      <h2 id="h-calc">비용 계산기</h2>
      ${cat("1", "숙박", lodging)}
      ${cat("2", "셔틀", shuttle)}
      ${cat("3", "스키", ski)}
      ${cat("4", "선택 내역", detail)}
      ${cat("5", "정산", settle, "settleCat")}
      <div class="save-row">
        <button type="button" class="save-btn" id="saveBtn">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>
          <span id="saveLabel">정산 내역 이미지로 저장</span>
        </button>
        <p class="hint" id="saveMsg" role="status" aria-live="polite"></p>
      </div>
    </section>

    <section id="sec-combo" aria-labelledby="h-combo">
      <h2 id="h-combo">1일 기준 옵션별 1인 비용</h2>
      <div class="cmp-bar">
        ${segmented("cmp", [{ id: "weekend", label: "주말" }, { id: "weekday", label: "주중" }], compareType, "w160")}
      </div>
      <div class="table-scroll">
        <table class="combo">
          <thead>
            <tr><th rowspan="2">옵션</th><th rowspan="2">① 셔틀<br>미이용</th><th colspan="2" class="center">② 셔틀 패키지</th></tr>
            <tr><th>셔틀비 별도</th><th>셔틀비 포함</th></tr>
          </thead>
          <tbody id="combo"></tbody>
        </table>
      </div>
      <p class="footnote">초록색은 셔틀비를 뺀 금액 중 가장 저렴한 쪽이고, 두 열이 같으면 둘 다 표시합니다. 셔틀비 ${won(SHUTTLE_FEE)}(왕복)은 "셔틀비 포함" 열에만 더해져 있어요. 장비는 일반 스키, 의류는 종일(주야) 기준이며 4시간권은 ② 에서도 ① 요금을 적용합니다.</p>
    </section>

    <div class="apply-row">
      <a class="apply-btn" href="${contact.applyUrl}" target="_blank" rel="noopener noreferrer">신청하기</a>
    </div>
  </div>`;
}

// ---------- 갱신 ----------
function el<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`#${id} 없음`);
  return node as T;
}

const root = el("app");

function updatePriceLabels(mode: Mode): void {
  root.querySelectorAll<HTMLElement>("small[data-p]").forEach((s) => {
    const [kind, day, id] = (s.dataset["p"] ?? "").split("|") as [string, DayKey, string];
    const d = tripDays.find((x) => x.key === day);
    if (!d) return;
    let price = 0;
    if (kind === "lift") price = liftPrice(mode, id as never, d.type);
    else if (kind === "clothes") price = clothesPrice(mode, id as never);
    s.textContent = won(price);
  });
}

function equipHintText(mode: Mode): string {
  if (plan.equip === "none") return "장비를 따로 빌리지 않아요.";
  const kind = plan.equip;
  const parts = tripDays.flatMap((d) => {
    const h = plan.lift[d.key];
    return h === "none" ? [] : [`${d.short} ${h.replace("h", "시간")} ${won(equipPrice(mode, kind, h, d.type))}`];
  });
  return parts.length > 0 ? `리프트 시간에 맞춰 적용 · ${parts.join(" · ")}` : "리프트권을 선택하면 장비 요금이 계산돼요.";
}

function comboLabel(c: DayCombo): string {
  if (c.equip && c.clothes) return "+ 장비 + 의류";
  if (c.equip) return "+ 장비";
  if (c.clothes) return "+ 의류";
  return "리프트만";
}

function renderCombo(): void {
  let html = "";
  let last = "";
  for (const c of dayCombos(compareType)) {
    if (c.hours !== last) {
      html += `<tr class="grp"><td colspan="4">리프트 ${c.hours.replace("h", "시간")}</td></tr>`;
      last = c.hours;
    }
    // 비교는 셔틀비를 뺀 금액(①과 ②의 셔틀비 별도 열) 기준. 가장 싼 금액이 두 열이면 둘 다 표시한다.
    const best = Math.min(c.a, c.bExcl);
    const mark = (v: number) => (v === best ? ' class="best"' : "");
    html += `<tr><td class="opt">${comboLabel(c)}</td><td${mark(c.a)}>${won(c.a)}</td><td${mark(c.bExcl)}>${won(c.bExcl)}</td><td>${won(c.bIncl)}</td></tr>`;
  }
  el("combo").innerHTML = html;
}

/** 이미지 저장용 선택 항목 요약. 화면에는 보이지 않고(.capture-only), 저장되는 이미지에만 작은 글씨로 들어간다. */
function selectionSummary(): [string, string][] {
  const hourLabel = (h: string) => hoursList.find((x) => x.id === h)?.label ?? h;
  const dayText = (d: (typeof tripDays)[number]) => `${d.date}(${d.short})`;

  const lifts = tripDays.filter((d) => plan.lift[d.key] !== "none").map((d) => `${dayText(d)} ${hourLabel(plan.lift[d.key])}`);

  let clothes = "렌탈 안 함";
  if (plan.clothesMode === "daily") {
    const items = tripDays
      .filter((d) => plan.clothesDaily[d.key] !== "none")
      .map((d) => `${dayText(d)} ${clothesTiers.find((c) => c.id === plan.clothesDaily[d.key])?.label ?? ""}`);
    clothes = items.length > 0 ? items.join(", ") : "날짜별 (선택 없음)";
  } else if (plan.clothesMode === "multi") {
    clothes = `연박 ${clothesPacks.find((p) => p.id === plan.clothesPack)?.label ?? ""}`;
  }

  return [
    ["숙박", plan.nights === 0 ? "미숙박" : `${plan.nights}박`],
    ["셔틀", plan.shuttle ? "이용" : "이용 안 함"],
    ["리프트", lifts.length > 0 ? lifts.join(", ") : "이용 안 함"],
    ["장비", plan.equip === "none" ? "렌탈 안 함" : (equipKinds.find((k) => k.id === plan.equip)?.label ?? "")],
    ["의류", clothes],
  ];
}

function update(): void {
  const mode = modeOf();
  updatePriceLabels(mode);

  el("lodgingRows").innerHTML = lodgingTableHtml();
  el("clothesDaily").hidden = plan.clothesMode !== "daily";
  el("clothesPack").hidden = plan.clothesMode !== "multi";
  el("equipHint").textContent = equipHintText(mode);

  const ski = skiCost(plan, mode);

  el("captureSummary").innerHTML = selectionSummary()
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
    .join("");

  // 5-1 선입금: 숙박 인원별 1인 숙박비
  el("prepaid").innerHTML = PEOPLE_LIST.map((n) => {
    const amt = lodgingPerPerson(n, plan.nights);
    return `<div class="prow"><span class="p-n">${n}인</span><span class="p-big">${amt > 0 ? won(amt) : "없음"}</span></div>`;
  }).join("");

  // 5-2 현장 결제: 스키 + 셔틀 (인원과 무관)
  const shuttleFee = plan.shuttle ? SHUTTLE_FEE : 0;
  el("onsiteTotal").textContent = won(ski.total + shuttleFee);
  el("onsiteLines").innerHTML =
    `<li><span class="name">스키 <span class="note">리프트·장비·의류</span></span><span class="amt">${ski.total > 0 ? won(ski.total) : "없음"}</span></li>` +
    `<li><span class="name">셔틀 <span class="note">왕복</span></span><span class="amt">${plan.shuttle ? won(SHUTTLE_FEE) : "미이용"}</span></li>`;

  // 셔틀비를 뺀 스키 비용 기준으로 셔틀 이용이 더 드는지 덜 드는지 표시
  const diff = shuttleDiff(plan);
  el("vsDiff").textContent =
    diff === 0
      ? "셔틀비를 뺀 스키 비용은 ①과 ②가 같아요."
      : `셔틀비를 뺀 스키 비용만 보면 셔틀 이용 시 1인당 ${won(Math.abs(diff))} ${diff < 0 ? "덜 들어요" : "더 들어요"}.`;

  el("modeLabel").textContent = plan.shuttle ? "② 셔틀 패키지 요금 기준" : "① 셔틀 미이용 요금 기준";
  el("lines").innerHTML =
    ski.lines.length === 0
      ? `<li class="empty">선택한 스키 항목이 없어요.</li>`
      : ski.lines
          .map(
            (l) => `<li><span><span class="name">${l.name}</span><span class="note">${l.note}</span></span><span class="amt">${won(l.amount)}</span></li>`,
          )
          .join("") + `<li class="total"><span>스키 합계</span><span class="amt">${won(ski.total)}</span></li>`;

  renderCombo();
  syncIndicators(true);
}

/**
 * 선택 표시(연한 배경)를 선택된 칸 위치로 옮긴다. CSS transition 때문에 칸이 바뀌면 미끄러지듯 이동한다.
 * animate=false 이거나 처음 자리 잡을 때(숨겨져 있다가 보이는 경우 포함)는 이동 효과 없이 바로 놓는다.
 */
function syncIndicators(animate: boolean): void {
  root.querySelectorAll<HTMLElement>(".seg-group").forEach((group) => {
    const ind = group.querySelector<HTMLElement>(".seg-ind");
    const label = group.querySelector<HTMLInputElement>("input:checked")?.closest<HTMLElement>(".seg");
    if (!ind || !label) return;
    if (group.offsetParent === null) {
      ind.dataset["placed"] = ""; // 숨겨진 묶음: 다시 보일 때 효과 없이 자리 잡게 한다
      return;
    }
    const jump = !animate || ind.dataset["placed"] !== "1";
    if (jump) ind.classList.add("no-anim");
    // offsetLeft/offsetWidth 는 정수로 반올림되어 칸과 0.5px 어긋날 수 있어서 소수점까지 재서 맞춘다
    const g = group.getBoundingClientRect();
    const l = label.getBoundingClientRect();
    ind.style.width = `${l.width}px`;
    ind.style.transform = `translateX(${l.left - g.left}px)`;
    if (jump) {
      void ind.offsetWidth; // 위 값이 먼저 적용되도록 강제로 레이아웃을 계산한 뒤 효과를 되살린다
      ind.classList.remove("no-anim");
    }
    ind.dataset["placed"] = "1";
  });
}

// ---------- 시작 ----------
root.innerHTML = layout();

/** 파일명용 시각: YYMMDD_HHmmss (기기의 현재 시각) */
function timestamp(d: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getFullYear() % 100)}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

// ---------- 정산 박스를 이미지로 저장 ----------
const saveBtn = el<HTMLButtonElement>("saveBtn");
const saveLabel = el("saveLabel");
const saveMsg = el("saveMsg");

saveBtn.addEventListener("click", async () => {
  saveBtn.disabled = true;
  saveLabel.textContent = "이미지 만드는 중…";
  saveMsg.textContent = "";
  try {
    // 이미지에서만: 선택 항목 요약을 보여 주고, 제목의 번호 "5"는 뺀다
    await saveAsImage(el("settleCat"), `Yongpyeong-Ski-Camp-${timestamp()}.png`, {
      show: [".capture-only"],
      hide: ["#settleCat > .cat-head .cat-no"],
    });
    saveMsg.textContent = "이미지를 저장했어요.";
  } catch {
    saveMsg.textContent = "이미지를 저장하지 못했어요. 화면을 캡처해서 보내 주세요.";
  } finally {
    saveBtn.disabled = false;
    saveLabel.textContent = "정산 내역 이미지로 저장";
  }
});

// ---------- 메뉴: 눌러야 열린다. 항목을 누르거나 바깥/ESC를 누르면 닫힌다 ----------
const menuBtn = el<HTMLButtonElement>("menuBtn");
const menuPanel = el("menuPanel");

function setMenu(open: boolean): void {
  menuPanel.hidden = !open;
  menuBtn.setAttribute("aria-expanded", String(open));
}

menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
menuPanel.addEventListener("click", (e) => {
  if ((e.target as Element).closest("a")) setMenu(false);
});
document.addEventListener("click", (e) => {
  if (!menuPanel.hidden && !(e.target as Element).closest(".topbar")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !menuPanel.hidden) {
    setMenu(false);
    menuBtn.focus();
  }
});

root.addEventListener("change", (e) => {
  const t = e.target as HTMLInputElement;
  if (t.type !== "radio") return;
  const [kind, day] = t.name.split("-") as [string, DayKey | undefined];

  if (t.name === "nights") plan.nights = Number(t.value);
  else if (t.name === "shuttle") plan.shuttle = t.value === "yes";
  else if (t.name === "equip") plan.equip = t.value as Plan["equip"];
  else if (t.name === "clothesMode") plan.clothesMode = t.value as Plan["clothesMode"];
  else if (t.name === "clothesPack") plan.clothesPack = t.value as Plan["clothesPack"];
  else if (t.name === "cmp") compareType = t.value as DayType;
  else if (day && kind === "lift") plan.lift[day] = t.value as Plan["lift"][DayKey];
  else if (day && kind === "clothes") plan.clothesDaily[day] = t.value as Plan["clothesDaily"][DayKey];
  update();
  saveState({ plan, compareType });
});

// 화면 폭이 바뀌면 칸 크기도 바뀌므로 선택 표시 위치를 다시 맞춘다 (이동 효과 없이)
window.addEventListener("resize", () => syncIndicators(false));

update();
