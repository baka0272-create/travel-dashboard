import { Page, Section, Text, Callout, LinkCards, Segmented, Button, Fragment, useState, useGrokTheme, type ReactNode, type CSSProperties } from "./canvas";

/* 예시 데이터 / Sample data — 이 파일의 모든 일정·숙소·식당·금액·날씨는 가상입니다. */

const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
const START = "2027-04-08";
const END = "2027-04-11";

const C = {
  paper: "#F7F3EB",
  card: "#FFFCF7",
  head: "#F3EEE4",
  hair: "#E4D8C8",
  line: "#EFE6D8",
  dashed: "#D3C2A4",
  ink: "#2C2620",
  muted: "#6B635A",
  faint: "#8A8176",
  onDark: "#FFF8F0",
  tea: "#4E6750",
  teaDeep: "#3D5240",
  teaMid: "#5B7058",
  teaSoft: "#C9D4B8",
  teaWash: "#E8EEE3",
  teaWash2: "#F4F6F0",
  clay: "#9A5A3C",
  clayBright: "#E6C49A",
  clayInk: "#3F2A18",
  clayWash: "#F3E6D4",
  clayText: "#5C4328",
  day1: "#4E6750",
  day2: "#2F6A7A",
  day3: "#9A5A3C",
  day4: "#6E4A7E",
  day5: "#3F4A42",
};

type Chrome = typeof C;

function chrome(tab: string, dark: boolean): Chrome {
  const L = !dark;
  const days = { day1: C.day1, day2: C.day2, day3: C.day3, day4: C.day4, day5: C.day5, onDark: C.onDark };
  const o = (p: Partial<Chrome>): Chrome => ({ ...C, ...days, ...p });
  if (tab === "요약/날씨") return o({
    paper: L ? "#EAF3FB" : "#152033", card: L ? "#F7FBFE" : "#1B2838", head: L ? "#DCECFA" : "#1E3348",
    hair: L ? "#B7D3EC" : "#3A5570", line: L ? "#D4E6F5" : "#2A4158", dashed: L ? "#9BBFDC" : "#4A6A88",
    ink: L ? "#16324D" : "#E8F1FA", muted: L ? "#3E5A73" : "#B7C9D8", faint: L ? "#5A7A94" : "#8AA0B5",
    tea: L ? "#2B6CB0" : "#8FBBE6", teaDeep: L ? "#1A4E8A" : "#3D6FA8", teaMid: L ? "#3D7EC4" : "#4A82B8",
    teaSoft: L ? "#B8D8F2" : "#A8D0F0", teaWash: L ? "#E3F0FA" : "#1E3348", teaWash2: L ? "#F3F8FC" : "#182838",
    clay: L ? "#2B6CB0" : "#7EB6E8", clayBright: "#F0D9A8", clayInk: L ? "#16324D" : "#E8F1FA",
    clayWash: L ? "#E8F3FC" : "#1E3348", clayText: L ? "#1A4E8A" : "#C5DFF5",
  });
  if (tab === "숙소") return o({
    paper: L ? "#F3E6D4" : "#2A2118", card: L ? "#FFF8F0" : "#2F261C", head: L ? "#EDE0CC" : "#3A2E22",
    hair: L ? "#D3C2A4" : "#5A4A38", line: L ? "#E6D8C4" : "#4A3C2E", dashed: L ? "#C4A882" : "#6B5A44",
    ink: L ? "#3F2A18" : "#F6EBDC", muted: L ? "#6B5340" : "#C9B49A", faint: L ? "#8A7360" : "#A89480",
    tea: L ? "#8B5A2B" : "#D4A574", teaDeep: L ? "#5C3A1E" : "#8B5A2B", teaMid: L ? "#8B5A2B" : "#A87444",
    teaSoft: L ? "#E6D3B8" : "#E6C49A", teaWash: L ? "#F3E6D4" : "#3A2E22", teaWash2: L ? "#FAF3E8" : "#2A2118",
    clay: L ? "#8B5A2B" : "#D4A574", clayInk: L ? "#3F2A18" : "#F6EBDC",
    clayWash: L ? "#F3E6D4" : "#3A2E22", clayText: L ? "#5C3A1E" : "#E6D3B8",
  });
  if (tab === "일차별 일정") return o({
    paper: L ? "#F4EFE4" : "#241F18", card: L ? "#FFFCF6" : "#2C271F", head: L ? "#EFE8DA" : "#352F26",
    hair: L ? "#D9CBB0" : "#564C3C", line: L ? "#E8DFD0" : "#433C32", dashed: L ? "#C9B896" : "#6A5E4A",
    ink: L ? "#2C2620" : "#F3EDE3", muted: L ? "#6B635A" : "#C4B8A8", faint: L ? "#8A8176" : "#A39888",
    tea: L ? "#5C4A38" : "#D4C4A8", teaDeep: L ? "#3F3428" : "#6A5644", teaMid: L ? "#5C4A38" : "#8A7058",
    teaSoft: L ? "#E4D8C8" : "#D9CBB0", teaWash: L ? "#F4EFE4" : "#352F26", teaWash2: L ? "#FAF7F0" : "#241F18",
    clay: L ? "#7A5A48" : "#D4A574", clayInk: L ? "#3F2A18" : "#F3EDE3",
    clayWash: L ? "#F3E6D4" : "#352F26", clayText: L ? "#5C4328" : "#E6D3B8",
  });
  if (tab === "교통") return o({
    paper: L ? "#E8EEF5" : "#121A26", card: L ? "#F5F7FA" : "#1A2330", head: L ? "#D9E2EC" : "#1E2A3A",
    hair: L ? "#C5D0DC" : "#3A4A5C", line: L ? "#D8E0E8" : "#2A3848", dashed: L ? "#A8B8C8" : "#4A5C70",
    ink: L ? "#152033" : "#E8EEF5", muted: L ? "#4A5A6A" : "#B0BCC8", faint: L ? "#6A7A8A" : "#8A98A8",
    tea: L ? "#1B3A5F" : "#8FB3D9", teaDeep: L ? "#10243D" : "#1B3A5F", teaMid: L ? "#1B3A5F" : "#2A4A70",
    teaSoft: L ? "#B7C9DC" : "#8FB3D9", teaWash: L ? "#E3EAF3" : "#1E2A3A", teaWash2: L ? "#F0F4F8" : "#121A26",
    clay: L ? "#C47B2B" : "#E8B86D", clayBright: "#E8B86D", clayInk: L ? "#152033" : "#E8EEF5",
    clayWash: L ? "#E8EEF5" : "#1E2A3A", clayText: L ? "#10243D" : "#C5D4E4",
  });
  if (tab === "쇼핑리스트") return o({
    paper: L ? "#F6F1EA" : "#221C18", card: L ? "#FFFDF8" : "#2A241F", head: L ? "#EFE7DC" : "#332C26",
    hair: L ? "#D4C4B0" : "#5A4E42", line: L ? "#E8DDD0" : "#433A32", dashed: L ? "#C8B8A4" : "#6A5C4E",
    ink: L ? "#2A2420" : "#F6F0E8", muted: L ? "#6A5E52" : "#C8B8A8", faint: L ? "#8A7C70" : "#A89888",
    tea: L ? "#6B4F3A" : "#C4A484", teaDeep: L ? "#5A4030" : "#6B4F3A", teaMid: L ? "#6B4F3A" : "#8A6A50",
    teaSoft: L ? "#E6D8C8" : "#C4A484", teaWash: L ? "#F3EBE2" : "#332C26", teaWash2: L ? "#FAF6F0" : "#221C18",
    clay: L ? "#6B4F3A" : "#C4A484", clayInk: L ? "#2A2420" : "#F6F0E8",
    clayWash: L ? "#F6F1EA" : "#332C26", clayText: L ? "#5A4030" : "#E6D8C8",
  });
  if (tab === "식당") return o({
    paper: L ? "#FBECEA" : "#2A1816", card: L ? "#FFF8F5" : "#2C1E1A", head: L ? "#F4E0DC" : "#3A2420",
    hair: L ? "#E4C4BC" : "#6A3A34", line: L ? "#F0D8D2" : "#4A302C", dashed: L ? "#D4A8A0" : "#7A4A44",
    ink: L ? "#3A1814" : "#F8ECE8", muted: L ? "#6A4038" : "#D4B0A8", faint: L ? "#8A6058" : "#B89088",
    tea: L ? "#9B2C2C" : "#E07A6A", teaDeep: L ? "#7A1F1F" : "#9B2C2C", teaMid: L ? "#9B2C2C" : "#C44A40",
    teaSoft: L ? "#F0C8C0" : "#E07A6A", teaWash: L ? "#F8E4E0" : "#3A2420", teaWash2: L ? "#FDF4F2" : "#2A1816",
    clay: L ? "#C47B2B" : "#E8B86D", clayBright: "#E8B86D", clayInk: L ? "#3A1814" : "#F8ECE8",
    clayWash: L ? "#F8E8D8" : "#3A2A18", clayText: L ? "#8A4A12" : "#F0D0A0",
  });
  if (tab === "다른 계획·후보") return o({
    paper: L ? "#F1EEE8" : "#1C1B19", card: L ? "#F7F5F1" : "#262422", head: L ? "#EBE8E2" : "#2E2C28",
    hair: L ? "#D0CBC3" : "#4A4740", line: L ? "#E4E0DA" : "#3A3834", dashed: L ? "#B8B2A8" : "#5A564E",
    ink: L ? "#4A4740" : "#E4E0DA", muted: L ? "#6B685F" : "#B8B2A8", faint: L ? "#8A8680" : "#9A968C",
    tea: L ? "#6B635A" : "#A8A096", teaDeep: L ? "#5A544C" : "#6B635A", teaMid: L ? "#6B635A" : "#8A8480",
    teaSoft: L ? "#D8D4CC" : "#C4C0B8", teaWash: L ? "#F1EEE8" : "#2E2C28", teaWash2: L ? "#F8F6F2" : "#1C1B19",
    clay: L ? "#6B635A" : "#A8A096", clayBright: L ? "#D8D4CC" : "#C4C0B8", clayInk: L ? "#4A4740" : "#E4E0DA",
    clayWash: L ? "#F1EEE8" : "#2E2C28", clayText: L ? "#5A544C" : "#C4C0B8",
  });
  return o({
    paper: L ? C.paper : "#1C1A16", card: L ? C.card : "#25221C", head: L ? C.head : "#2C2922",
    hair: L ? C.hair : "#4A453C", line: L ? C.line : "#3A362F", dashed: L ? C.dashed : "#6A5E4E",
    ink: L ? C.ink : "#F3EEE4", muted: L ? C.muted : "#B5AFA6", faint: L ? C.faint : "#9A9388",
    tea: L ? C.tea : "#A8C4A4", teaDeep: L ? C.teaDeep : "#4E6750", teaMid: L ? C.teaMid : "#5B7058",
    teaSoft: L ? C.teaSoft : "#C9D4B8", teaWash: L ? C.teaWash : "#2A3228", teaWash2: L ? C.teaWash2 : "#1C1A16",
    clay: L ? C.clay : "#D4A574", clayInk: L ? C.clayInk : "#F6EBDC",
    clayWash: L ? C.clayWash : "#3A2E22", clayText: L ? C.clayText : "#E6D3B8",
  });
}

function useChrome(tab: string): Chrome {
  const theme = useGrokTheme();
  return chrome(tab, theme.kind === "dark");
}

function TabFrame({ tab, children }: { tab: string; children?: ReactNode }) {
  const c = useChrome(tab);
  const dashed = tab === "다른 계획·후보" || tab === "쇼핑리스트";
  const left = tab === "일차별 일정" || tab === "숙소" ? c.tea : tab === "교통" || tab === "식당" ? c.clay : undefined;
  return (
    <div style={{
      backgroundColor: c.paper,
      ...tabBg(tab, c),
      border: (dashed ? "1px dashed " : "1px solid ") + c.hair,
      borderRadius: 20,
      padding: "8px 12px 16px",
      margin: "0 0 18px",
      borderTop: "4px solid " + c.teaDeep,
      ...(left ? { borderLeft: "4px solid " + left } : {}),
      boxSizing: "border-box",
    }}><TabCrest tab={tab} c={c} />{children}</div>
  );
}

function Themed({ tab, children }: { tab: string; children: ReactNode | ((c: Chrome) => ReactNode) }) {
  const c = useChrome(tab);
  return <TabFrame tab={tab}>{typeof children === "function" ? children(c) : children}</TabFrame>;
}

/* 디자인 시스템: 문양(紋様) · 픽토그램 · 장식 */
const ASANOHA_D = "M-24 0L0 0M12 62.35L24 41.57M-12 6.93L0 0M-12 -20.78L0 0M-12 34.64L0 41.57M0 41.57L12 62.35M0 0L12 6.93M12 20.78L36 20.78M12 20.78L24 41.57M0 41.57L0 55.43M-12 48.5L0 41.57M0 0L12 -20.78M12 34.64L24 41.57M24 0L36 6.93M24 41.57L48 41.57M24 0L36 20.78M24 0L24 13.86M24 41.57L24 55.43M0 0L12 20.78M24 0L36 -20.78M0 0L0 13.86M-12 20.78L0 0M12 20.78L24 27.71M24 -13.86L24 0M0 41.57L24 41.57M24 41.57L36 34.64M-12 62.35L0 41.57M-12 20.78L0 27.71M24 41.57L36 62.35M-12 20.78L0 41.57M0 0L24 0M0 -13.86L0 0M12 20.78L12 34.64M24 13.86L36 20.78M24 27.71L36 20.78M24 27.71L24 41.57M0 0L12 -6.93M-12 20.78L12 20.78M24 41.57L36 20.78M12 6.93L12 20.78M12 -6.93L24 0M12 -20.78L24 0M-12 20.78L0 13.86M24 41.57L36 48.5M0 27.71L0 41.57M24 0L36 -6.93M0 41.57L12 34.64M-12 -6.93L0 0M12 20.78L24 13.86M24 0L48 0M0 41.57L12 48.5M0 27.71L12 20.78M12 6.93L24 0M-24 41.57L0 41.57M12 20.78L24 0M0 41.57L12 20.78M12 48.5L24 41.57M0 13.86L12 20.78";

function svgUrl(svg: string) {
  return "url(\"data:image/svg+xml," + encodeURIComponent(svg) + "\")";
}

function patSvg(kind: string, stroke: string, op: number, fill?: string): { svg: string; size: string } {
  const g = (inner: string, w: number, h: number) => `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'><g fill='none' stroke='${stroke}' stroke-opacity='${op}' stroke-width='1'>${inner}</g></svg>`;
  if (kind === "seigaiha") {
    const sc = (x: number, y: number) => `<circle cx='${x}' cy='${y}' r='20' fill='${fill || "none"}'/><circle cx='${x}' cy='${y}' r='15'/><circle cx='${x}' cy='${y}' r='10'/><circle cx='${x}' cy='${y}' r='5'/>`;
    return { svg: g([[20, 0], [0, 10], [40, 10], [20, 20], [0, 30], [40, 30]].map((p: number[]) => sc(p[0], p[1])).join(""), 40, 20), size: "34px 17px" };
  }
  if (kind === "asanoha") return { svg: g(`<path d='${ASANOHA_D}'/>`, 24, 41.57), size: "24px 41.57px" };
  if (kind === "shippo") return { svg: g("<circle cx='0' cy='0' r='10'/><circle cx='20' cy='0' r='10'/><circle cx='0' cy='20' r='10'/><circle cx='20' cy='20' r='10'/><circle cx='10' cy='10' r='10'/>", 20, 20), size: "20px 20px" };
  if (kind === "ichimatsu") return { svg: `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16'><rect width='8' height='8' fill='${stroke}' fill-opacity='${op * 0.6}'/><rect x='8' y='8' width='8' height='8' fill='${stroke}' fill-opacity='${op * 0.6}'/></svg>`, size: "16px 16px" };
  if (kind === "stripe") return { svg: g("<path d='M-3 3L3 -3M0 12L12 0M9 15L15 9'/>", 12, 12), size: "12px 12px" };
  return { svg: `<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14'><circle cx='3.5' cy='3.5' r='1.2' fill='${stroke}' fill-opacity='${op}'/><circle cx='10.5' cy='10.5' r='1.2' fill='${stroke}' fill-opacity='${op}'/></svg>`, size: "14px 14px" };
}

function pat(kind: string, stroke: string, op: number, fill?: string, fade?: string): CSSProperties {
  const p = patSvg(kind, stroke, op, fill);
  if (!fade) return { backgroundImage: svgUrl(p.svg), backgroundSize: p.size };
  return { backgroundImage: "linear-gradient(90deg, " + fade + " 30%, " + fade + "00 100%), " + svgUrl(p.svg), backgroundSize: "100% 100%, " + p.size, backgroundRepeat: "no-repeat, repeat" };
}

const PICTO: Record<string, string> = {
  all: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
  sky: "M7 15.5a3.5 3.5 0 0 1 .6-6.95A5 5 0 0 1 17 8a4 4 0 0 1 .5 7.97z M8 19l-1 2 M12 19l-1 2 M16 19l-1 2",
  onsen: "M4 15c0 3 3.6 5 8 5s8-2 8-5 M8 12c-1.4-1.6 1.4-3 0-4.8S8.6 4.6 8 4 M12 12c-1.4-1.6 1.4-3 0-4.8S12.6 4.6 12 4 M16 12c-1.4-1.6 1.4-3 0-4.8S16.6 4.6 16 4",
  route: "M6 21V4 M6 4h11l-2.5 3.5L17 11H6",
  train: "M6 4h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M4 11h16 M8 20l1.5-3 M16 20l-1.5-3 M8 14h.01 M16 14h.01",
  bus: "M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12H5z M5 11h14 M7 20v-3 M17 20v-3 M8 14.5h.01 M16 14.5h.01",
  plane: "M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z",
  bag: "M5 8h14l-1.2 12H6.2z M9 8V7a3 3 0 0 1 6 0v1",
  lantern: "M9 3h6 M9 21h6 M8 5h8c2.5 0 4 3 4 7s-1.5 7-4 7H8c-2.5 0-4-3-4-7s1.5-7 4-7z M4.5 9.5h15 M4.5 14.5h15",
  compass: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M15.5 8.5l-2 5-5 2 2-5z",
  pin: "M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z M12 7.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z",
  bowl: "M4 12h16a8 8 0 0 1-16 0z M9.5 3.5L12 10 M15.5 3L13 10",
  moon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
  yen: "M7 4l5 7 5-7 M12 11v9 M8 13h8 M8 16.5h8",
};

function Picto({ n, size, color }: { n: string; size?: number; color?: string }) {
  const s = size || 16;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
      <path d={PICTO[n] || PICTO.pin} />
    </svg>
  );
}

function dayDot(color: string) {
  return <span aria-hidden="true" style={{ display: "inline-block", width: 8, height: 8, borderRadius: 999, background: color, border: "1.5px solid #FFF8F0", verticalAlign: "middle", marginRight: 5, flexShrink: 0 }} />;
}

function dayCol(c: Chrome, n: number) {
  return n === 1 ? c.day1 : n === 2 ? c.day2 : n === 3 ? c.day3 : n === 4 ? c.day4 : c.day5;
}

const KANJI_NUM = ["一", "二", "三", "四", "五"];

const TAB_PICTO: Record<string, string> = { "전체": "all", "요약/날씨": "sky", "숙소": "onsen", "일차별 일정": "route", "교통": "train", "쇼핑리스트": "bag", "식당": "lantern", "다른 계획·후보": "compass" };

const TAB_MOTIF: Record<string, { no: string; ko: string; jp: string; pat: string }> = {
  "요약/날씨": { no: "01", ko: "여행 개요", jp: "旅のあらまし", pat: "dots" },
  "숙소": { no: "02", ko: "온천 료칸·호텔", jp: "温泉宿", pat: "seigaiha" },
  "일차별 일정": { no: "03", ko: "여정", jp: "旅程", pat: "asanoha" },
  "교통": { no: "04", ko: "이동", jp: "移動", pat: "stripe" },
  "쇼핑리스트": { no: "05", ko: "기념품", jp: "お土産", pat: "shippo" },
  "식당": { no: "06", ko: "이자카야·미식", jp: "居酒屋・食", pat: "ichimatsu" },
  "다른 계획·후보": { no: "07", ko: "다음 여행", jp: "次の旅", pat: "dots" },
};

function tabBg(tab: string, c: Chrome): CSSProperties {
  const m = TAB_MOTIF[tab];
  if (!m) return {};
  const p = patSvg(m.pat, c.tea, 0.22, m.pat === "seigaiha" ? c.paper : undefined);
  return { backgroundImage: "linear-gradient(180deg, " + c.paper + "00 0px, " + c.paper + " 110px), " + svgUrl(p.svg), backgroundSize: "100% 100%, " + p.size, backgroundRepeat: "no-repeat, repeat" };
}

function TabCrest({ tab, c }: { tab: string; c: Chrome }) {
  const m = TAB_MOTIF[tab];
  if (!m) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 2px 4px", flexWrap: "wrap" }}>
      <span style={{ width: 30, height: 30, borderRadius: 999, background: c.teaDeep, color: c.onDark, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 0 0 3px " + c.paper + ", 0 0 0 4px " + c.hair }}><Picto n={TAB_PICTO[tab] || "all"} size={16} /></span>
      <span style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
        <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, color: c.tea }}>{m.no}</span>
        <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: 0.6, color: c.muted }}>{m.ko} ({m.jp})</span>
      </span>
      <span aria-hidden="true" style={{ flex: "1 1 60px", minWidth: 40, height: 10, borderRadius: 5, ...pat(m.pat, c.tea, 0.55) }} />
    </div>
  );
}

function stopPicto(s: Stop, n: number) {
  if (s.kind === "move") return /버스/.test(s.name) ? "bus" : "plane";
  if (s.kind === "stay") return n <= 2 ? "onsen" : "moon";
  if (s.kind === "food") return /2차/.test(s.time || "") ? "lantern" : "bowl";
  return /쇼핑/.test(s.name) ? "bag" : "pin";
}

function TripHero() {
  const ink = "#FFF8F0";
  const booked = STAYS.filter((s: Stay) => s.booked).length;
  const stops = DAYS.reduce((a: number, d: Day) => a + d.stops.length, 0);
  const foods = DAYS.reduce((a: number, d: Day) => a + d.stops.filter((s: Stop) => s.kind === "food").length, 0);
  const nodes = [
    { ko: "인천", jp: "仁川", sub: "4/8 출발", col: C.day1 },
    { ko: "구로카와", jp: "黒川", sub: "구마모토 · 1박", col: C.day2 },
    { ko: "벳푸", jp: "別府", sub: "오이타 · 1박", col: C.day3 },
    { ko: "하카타", jp: "博多", sub: "후쿠오카 · 1박", col: C.day4 },
    { ko: "인천", jp: "仁川", sub: "4/11 귀국", col: C.day5 },
  ];
  const legs = [["plane", "bus"], ["bus"], ["train"], ["plane"]];
  const cols = "auto " + legs.map(() => "minmax(12px,1fr) auto").join(" ");
  const chipS: CSSProperties = { fontSize: 12, fontWeight: 700, background: "rgba(255,248,240,0.14)", border: "1px solid rgba(255,248,240,0.22)", borderRadius: 999, padding: "4px 10px", display: "inline-flex", alignItems: "center", gap: 6 };
  return (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: 22, padding: "20px 20px 16px", margin: "0 0 14px", color: ink, backgroundColor: "#2E3A31", backgroundImage: "linear-gradient(135deg, rgba(46,58,49,0.95) 0%, rgba(63,74,66,0.9) 50%, rgba(110,62,44,0.93) 100%), " + svgUrl(patSvg("seigaiha", ink, 0.5).svg), backgroundSize: "100% 100%, 34px 17px", backgroundRepeat: "no-repeat, repeat" }}>
      <span aria-hidden="true" style={{ position: "absolute", right: -8, top: -26, fontSize: 132, fontWeight: 800, lineHeight: 1, opacity: 0.07, pointerEvents: "none", letterSpacing: -6 }}>九州</span>
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2.4, color: C.clayBright }}>KYUSHU · SPRING 2027 · SAMPLE</span>
        <span style={{ fontSize: 11, fontWeight: 800, background: C.clay, color: ink, borderRadius: 999, padding: "2px 9px" }}>{ddayLabel(START)}</span>
      </div>
      <div style={{ position: "relative", fontSize: 28, fontWeight: 800, lineHeight: 1.2, letterSpacing: -0.4 }}>규슈 온천 여행 <span style={{ fontSize: 15, fontWeight: 600, opacity: 0.75 }}>(九州の旅 · 예시)</span></div>
      <div style={{ position: "relative", fontSize: 14, fontWeight: 600, opacity: 0.92, marginTop: 6 }}>구로카와 → 벳푸 → 후쿠오카 (黒川 → 別府 → 福岡)</div>
      <div style={{ position: "relative", fontSize: 13, opacity: 0.8, marginTop: 2 }}>{compactRange(START, END)} · {STAYS.length}박 {DAYS.length}일</div>
      <div style={{ position: "relative", display: "grid", gridTemplateColumns: cols, alignItems: "start", columnGap: 6, margin: "16px 0 14px", padding: "12px 12px 10px", borderRadius: 14, background: "rgba(255,248,240,0.08)", border: "1px solid rgba(255,248,240,0.16)" }}>
        {nodes.map((nd, i: number) => (
          <Fragment key={i}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", minWidth: 0 }}>
              <span style={{ width: 14, height: 14, borderRadius: 999, background: nd.col, border: "2px solid " + ink, boxSizing: "border-box", marginBottom: 6 }} />
              <span style={{ fontSize: 13, fontWeight: 800 }}>{nd.ko}</span>
              <span style={{ fontSize: 10, opacity: 0.75 }}>({nd.jp})</span>
              <span style={{ fontSize: 10, opacity: 0.75, marginTop: 2 }}>{nd.sub}</span>
            </div>
            {i < legs.length ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, minWidth: 0 }}>
                <span style={{ width: "100%", borderTop: "2px dashed rgba(255,248,240,0.45)", marginTop: 6 }} />
                <span style={{ display: "flex", gap: 2, color: C.clayBright }}>{legs[i].map((p: string, k: number) => <Picto key={k} n={p} size={12} />)}</span>
              </div>
            ) : null}
          </Fragment>
        ))}
      </div>
      <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
        <span style={chipS}><Picto n="moon" size={13} />숙소 {booked}/{STAYS.length} 예약완료(예시)</span>
        <span style={chipS}><Picto n="pin" size={13} />일정 지점 (スポット) {stops}</span>
        <span style={chipS}><Picto n="bowl" size={13} />식당·바 (店) {foods}</span>
        <span style={chipS}><Picto n="yen" size={13} />100엔 {FX_PER100.toFixed(1)}원(예시)</span>
      </div>
      <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 10, fontSize: 11, fontWeight: 700, opacity: 0.92 }}>
        {DAYS.map((d: Day) => <span key={d.n} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: d.color, border: "1.5px solid " + ink }} />{d.n}일차 {d.date}</span>)}
      </div>
    </div>
  );
}

function parseISO(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
  return dt;
}

function labelDay(iso: string) {
  const dt = parseISO(iso);
  if (!dt) return iso;
  return `${dt.getMonth() + 1}/${dt.getDate()}(${WEEK[dt.getDay()]})`;
}

function ddayLabel(iso: string) {
  const t = parseISO(iso);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!t) return "—";
  const n = Math.round((t.getTime() - today.getTime()) / 86400000);
  if (n === 0) return "D-Day";
  return n > 0 ? `D-${n}` : `D+${-n}`;
}

function compactRange(a: string, b: string) {
  const A = parseISO(a);
  const B = parseISO(b);
  if (!A || !B) return a + "~" + b;
  const fmt = (d: Date) => `${d.getMonth() + 1}.${d.getDate()}(${WEEK[d.getDay()]})`;
  return fmt(A) + "~" + fmt(B);
}

function dotDate(iso: string) {
  return iso.replace(/-/g, ".");
}

type WxCity = "kurokawa" | "beppu" | "fukuoka";
type WxDay = { date: string; text: string; icon: string; pop: number; hi: number; lo: number };

const WX_OPTIONS: { value: WxCity; label: string }[] = [
  { value: "kurokawa", label: "구로카와" },
  { value: "beppu", label: "벳푸" },
  { value: "fukuoka", label: "후쿠오카" },
];

/* 정적 샘플 값 — 실제 예보가 아닙니다. */
const SAMPLE_WX: Record<WxCity, WxDay[]> = {
  kurokawa: [
    { date: "2027-04-08", text: "맑음", icon: "☀️", pop: 10, hi: 17, lo: 7 },
    { date: "2027-04-09", text: "구름 조금", icon: "🌤️", pop: 20, hi: 18, lo: 8 },
    { date: "2027-04-10", text: "흐림", icon: "☁️", pop: 40, hi: 16, lo: 9 },
    { date: "2027-04-11", text: "흐리고 한때 비", icon: "🌦️", pop: 60, hi: 15, lo: 10 },
  ],
  beppu: [
    { date: "2027-04-08", text: "맑음", icon: "☀️", pop: 10, hi: 19, lo: 10 },
    { date: "2027-04-09", text: "맑음", icon: "☀️", pop: 10, hi: 20, lo: 11 },
    { date: "2027-04-10", text: "구름 조금", icon: "🌤️", pop: 30, hi: 19, lo: 11 },
    { date: "2027-04-11", text: "흐림", icon: "☁️", pop: 40, hi: 17, lo: 12 },
  ],
  fukuoka: [
    { date: "2027-04-08", text: "맑음", icon: "☀️", pop: 10, hi: 20, lo: 11 },
    { date: "2027-04-09", text: "구름 조금", icon: "🌤️", pop: 20, hi: 20, lo: 12 },
    { date: "2027-04-10", text: "흐림", icon: "☁️", pop: 40, hi: 18, lo: 12 },
    { date: "2027-04-11", text: "비", icon: "🌧️", pop: 70, hi: 16, lo: 13 },
  ],
};
const FX_PER_YEN = 9.0;
const FX_PER100 = 900.0;

function yenToKrwMan1k(yen: number, rate: number) {
  const won = Math.round(yen * rate / 1000) * 1000;
  return "약 " + (won / 10000).toFixed(1) + "만 원";
}

function yenToKrwRange1k(a: number, b: number, rate: number) {
  const aw = Math.round(a * rate / 1000) * 1000;
  const bw = Math.round(b * rate / 1000) * 1000;
  return "약 " + (aw / 10000).toFixed(1) + "만–" + (bw / 10000).toFixed(1) + "만 원";
}

function yenToKrwMan(yen: number, rate: number) {
  return "약 " + Math.round(yen * rate / 10000) + "만 원";
}

function WhiteCard({ title, bar, actions, children }: { title: string; bar: string; actions?: ReactNode; children?: ReactNode }) {
  const C = useChrome("요약/날씨");
  return (
    <div style={{ background: C.card, borderRadius: 16, border: "1px solid " + C.hair, overflow: "hidden", margin: "0 0 14px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "12px 16px", borderLeft: "4px solid " + bar, background: C.head }}>
        <div style={{ fontWeight: 700, fontSize: 17, color: C.ink }}>{title}</div>
        {actions}
      </div>
      <div style={{ padding: 16 }}>{children}</div>
    </div>
  );
}

function WeatherBlock({ start, end }: { start: string; end: string }) {
  const C = useChrome("요약/날씨");
  const [city, setCity] = useState<string>("kurokawa");
  const loc = WX_OPTIONS.find((x) => x.value === city) ?? WX_OPTIONS[0];
  const days = SAMPLE_WX[loc.value];
  const today = days[0];
  const dday = ddayLabel(start);
  const range = compactRange(start, end);
  const box = { flex: "1 1 180px", background: C.teaDeep, color: C.onDark, borderRadius: 16, padding: 14 } as CSSProperties;
  return (
    <>
      <div style={{ background: "linear-gradient(160deg," + C.teaDeep + "," + C.teaMid + ")", borderRadius: 20, padding: 20, color: C.onDark, margin: "0 0 12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
          <span style={{ border: "1px solid " + C.teaSoft, color: C.teaSoft, borderRadius: 999, padding: "2px 10px", fontSize: 12 }}>구로카와 (黒川)</span>
          <span style={{ color: C.teaSoft, letterSpacing: 1.2, fontSize: 11, fontWeight: 600 }}>KUROKAWA · BEPPU · FUKUOKA</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.35, marginBottom: 12 }}>구로카와·벳푸 온천 & 하카타 미식 3박 4일 대시보드 (예시)</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ background: C.clay, color: C.onDark, borderRadius: 999, padding: "4px 12px", fontWeight: 700, fontSize: 13 }}>{dday} ({dotDate(start)} 출발)</span>
          <span style={{ color: "rgba(255,248,240,0.85)", fontSize: 13 }}>{range}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "0 0 14px" }}>
        <div style={box}>
          <div style={{ fontSize: 12, color: C.teaSoft, fontWeight: 700, marginBottom: 6 }}>{loc.label} · 첫날 (샘플)</div>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{today.icon} {today.text}</div>
          <div style={{ fontSize: 13, opacity: 0.9, marginBottom: 8, display: "flex", flexDirection: "column", gap: 2 }}>
            <div>강수 {today.pop}% · {today.hi}°/{today.lo}°</div>
            <div>정적 샘플 값</div>
          </div>
          <Button label="지역 바꾸기" onClick={() => setCity(WX_OPTIONS[(WX_OPTIONS.findIndex((x) => x.value === city) + 1) % WX_OPTIONS.length].value)} />
        </div>
        <div style={box}>
          <div style={{ fontSize: 12, color: C.clayBright, fontWeight: 700, marginBottom: 6 }}>기준 환율 (100엔)</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.clayBright }}>{FX_PER100.toFixed(1)}원</div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 8 }}>1엔={FX_PER_YEN.toFixed(2)}원 (예시 환율, 실시간 아님)</div>
        </div>
        <div style={box}>
          <div style={{ fontSize: 12, color: C.teaSoft, fontWeight: 700, marginBottom: 6 }}>일정 기간 (3박 4일)</div>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{range}</div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 6 }}>{dotDate(start)} 출발 · {dotDate(end)} 귀국</div>
        </div>
      </div>

      <div style={{ background: C.paper, border: "1px solid " + C.hair, borderRadius: 14, padding: "10px 14px", margin: "0 0 14px", fontSize: 13, color: C.ink, lineHeight: 1.55 }}>
        <div style={{ fontWeight: 700, marginBottom: 2 }}>출발지 인천 · 샘플 값</div>
        <div>출발일 아침 맑음, 11°C, 강수 10%</div>
        <div>8일 맑음 15/7° · 9일 구름 조금 16/8° · 10일 흐림 14/8° · 11일 흐리고 비 13/9°</div>
      </div>

      <WhiteCard title="현지 기상 & 일별 예보 (샘플)" bar={C.tea} actions={<Segmented options={WX_OPTIONS.map((x) => ({ value: x.value, label: x.label }))} value={city} onChange={setCity} />}>
        <div style={{ fontSize: 12, color: C.muted, marginBottom: 8, display: "flex", flexDirection: "column", gap: 2 }}>
          <div>아래 날씨는 화면 구성을 보여 주기 위한 정적 샘플 값이에요.</div>
          <div>실제 사용할 때는 기상 API나 자동 갱신 루틴으로 채웁니다.</div>
        </div>
        <div style={{ background: "linear-gradient(180deg," + C.teaWash + "," + C.teaWash2 + ")", borderRadius: 14, padding: 16, display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", marginBottom: 12 }}>
          <div style={{ fontSize: 42, lineHeight: 1 }}>{today.icon}</div>
          <div>
            <div style={{ fontSize: 13, color: C.tea, fontWeight: 700 }}>{loc.label} · 샘플</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: C.ink, lineHeight: 1.2 }}>{today.text}</div>
            <div style={{ fontSize: 13, color: C.ink }}>강수확률 {today.pop}%</div>
            <div style={{ fontSize: 12, color: C.tea, marginTop: 4 }}>정적 샘플 · 가상 값</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {days.map((d) => (
            <div key={d.date} style={{ flex: "1 1 70px", minWidth: 68, background: C.paper, borderRadius: 12, padding: 10, textAlign: "center" }}>
              <div style={{ fontSize: 12, color: C.muted }}>{labelDay(d.date)}</div>
              <div style={{ fontSize: 22, lineHeight: 1.4 }}>{d.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{d.hi}°/{d.lo}°</div>
              <div style={{ fontSize: 11, color: C.tea }}>강수 {d.pop}%</div>
            </div>
          ))}
        </div>
        <div style={{ background: C.clayWash, borderRadius: 12, padding: 14, marginTop: 12, color: C.clayText }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>4월 초 기후 가이드 (예시)</div>
          <div style={{ fontSize: 13, lineHeight: 1.55, display: "flex", flexDirection: "column", gap: 4 }}>
            <div>낮에는 따뜻하고 아침저녁은 쌀쌀한 편이라 가벼운 겉옷을 추천해요.</div>
            <div>온천 마을은 계단과 돌길이 많아 편한 신발이 좋아요.</div>
            <div>수치는 모두 예시이며 실제 평년값이 아닙니다.</div>
          </div>
        </div>
      </WhiteCard>

      <WhiteCard title="항공편 & 공항–온천 이동 (샘플)" bar={C.teaDeep}>
        <Text>루트 A: 인천 ↔ 후쿠오카(FUK) 왕복.</Text>
        <Text>항공편 번호와 시각은 모두 가상입니다.</Text>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
          <div style={{ flex: "1 1 240px", border: "1px solid " + C.hair, borderRadius: 14, padding: 14 }}>
            <span style={{ background: C.teaDeep, color: C.onDark, borderRadius: 999, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>Day 1</span>
            <div style={{ fontWeight: 700, marginTop: 8 }}>SA123 인천 09:10 → FUK 11:00</div>
            <div style={{ fontSize: 13, color: C.muted, marginTop: 4, display: "flex", flexDirection: "column", gap: 4 }}>
              <div>✓ 발권완료 (예시)</div>
              <div>2명 · 예약 정보는 샘플이라 비어 있어요.</div>
            </div>
            <div style={{ fontSize: 13, color: C.muted, marginTop: 6, display: "flex", flexDirection: "column", gap: 4 }}>
              <div>입국 후 하카타 버스터미널로 이동(약 15분).</div>
              <div>✓ 12:40 고속버스 → 구로카와 온천 14:50 (가상 시각).</div>
              <div>숙소 체크인은 15:00부터.</div>
            </div>
          </div>
          <div style={{ flex: "1 1 240px", border: "1px solid " + C.hair, borderRadius: 14, padding: 14 }}>
            <span style={{ background: C.teaDeep, color: C.onDark, borderRadius: 999, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>Day 4</span>
            <div style={{ fontWeight: 700, marginTop: 8 }}>SA124 FUK 16:30 → 인천 18:20</div>
            <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>✓ 발권완료 (예시)</div>
            <div style={{ fontSize: 13, color: C.muted, marginTop: 6, display: "flex", flexDirection: "column", gap: 4 }}>
              <div>하카타역에서 지하철로 공항까지 약 5분.</div>
              <div>출발 2시간 전 도착을 목표로.</div>
            </div>
          </div>
        </div>
      </WhiteCard>
    </>
  );
}

type Stop = { href?: string; time?: string; name: string; q?: string; note?: string; kind?: "move" | "stay" | "food" | "spot"; toNext?: string };
type Day = { n: number; date: string; title: string; color: string; status: string; ok: boolean; stops: Stop[] };

const mapUrl = (q: string) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const routeUrl = (qs: string[]) => {
  const o = qs[0];
  const d = qs[qs.length - 1];
  const w = qs.slice(1, -1);
  return "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(o) + "&destination=" + encodeURIComponent(d) + (w.length ? "&waypoints=" + encodeURIComponent(w.join("|")) : "");
};
const KIND_ICON: Record<string, string> = { move: "✈", stay: "♨", food: "🍜", spot: "📍" };

type Wx = { icon: string; hi: number; lo: number; pop: number; src: string };
const DAY_WX: Record<string, Wx> = {
  "4/8": { icon: "☀️", hi: 19, lo: 10, pop: 10, src: "샘플 값" },
  "4/9": { icon: "🌤️", hi: 19, lo: 10, pop: 20, src: "샘플 값" },
  "4/10": { icon: "☁️", hi: 18, lo: 11, pop: 40, src: "샘플 값" },
  "4/11": { icon: "🌧️", hi: 16, lo: 13, pop: 70, src: "샘플 값" },
};

const DAYS: Day[] = [
  { n: 1, date: "4/8(목)", title: "인천 → 후쿠오카 → 구로카와", color: C.day1, status: "숙소 예약완료(예시)", ok: true, stops: [
    { time: "09:10", name: "인천공항 SA123", q: "Incheon International Airport", note: "발권완료(예시) · 2명", kind: "move", toNext: "✈ SA123 1시간 50분 (가상)" },
    { time: "11:00", name: "후쿠오카공항 국제선", q: "Fukuoka Airport International Terminal", note: "입국 20–30분", kind: "move", toNext: "🚌 무료 연락버스·지하철로 하카타 방면 이동(약 15분)" },
    { time: "12:40", name: "고속버스 → 구로카와 온천 14:50", q: "Hakata Bus Terminal", note: "예시 시각 · 현장 발권도 가능", kind: "move", toNext: "🚶 정류장에서 료칸까지 도보 약 10분" },
    { time: "15:00", name: "가상 료칸 하나미즈키 체크인", q: "Kurokawa Onsen", note: "노천탕 딸린 객실(예시)\n2식 포함", kind: "stay" },
    { time: "18:00", name: "료칸 가이세키 석식", q: "Kurokawa Onsen", note: "숙소 식당 · 지역 식재료 코스(예시)", kind: "food" },
  ] },
  { n: 2, date: "4/9(금)", title: "구로카와 산책 → 유후인 → 벳푸", color: C.day2, status: "숙소 예약완료(예시)", ok: true, stops: [
    { time: "09:30", name: "하나미즈키 체크아웃", q: "Kurokawa Onsen", kind: "stay", toNext: "🚶 온천 마을 산책 · 입욕 순례(약 1시간)" },
    { time: "10:30", name: "구로카와 온천가 산책", q: "Kurokawa Onsen Town", note: "돌계단 골목과 작은 노천탕 마을\n입욕 순례 이용 시 여유 있게", kind: "spot" },
    { time: "12:00", name: "예시 식당 · 소바 점심", q: "Kurokawa Onsen", note: "가상 가게 · 메밀국수 정식", kind: "food", toNext: "🚌 버스로 유후인 이동(약 1시간 20분, 예시)" },
    { time: "14:00", name: "긴린코 호수 (金鱗湖) 산책", q: "Kinrinko Lake Yufuin", note: "호수 주변 산책과 상점가 구경", kind: "spot", toNext: "🚃 JR로 벳푸 이동(약 1시간, 예시)" },
    { time: "17:00", name: "가상 호텔 우미카제 체크인", q: "Beppu Station", note: "대욕장 · 바다 전망(예시)\n조식 포함", kind: "stay" },
    { time: "19:00", name: "예시 이자카야 벳푸 석식", q: "Beppu Station", note: "가상 가게 · 분고 소고기·해산물", kind: "food" },
  ] },
  { n: 3, date: "4/10(토)", title: "벳푸 지옥순례 → 하카타", color: C.day3, status: "숙소 예약완료(예시)", ok: true, stops: [
    { time: "09:30", name: "벳푸 지옥 순례 (지고쿠 메구리)", q: "Beppu Jigoku Meguri Umi Jigoku", note: "바다 지옥, 치노이케 지옥 등 시간 여유 있게\n입장권은 현장 구매", kind: "spot" },
    { time: "12:30", name: "예시 식당 · 지옥찜 점심", q: "Kannawa Onsen Beppu", note: "가상 가게 · 온천 증기로 찐 요리", kind: "food", toNext: "🚃 특급 열차로 하카타 이동(약 2시간, 예시)" },
    { time: "15:00", name: "가상 호텔 하카타 스테이 체크인", q: "Hakata Station", note: "역 도보 5분(예시)", kind: "stay" },
    { time: "19:00", name: "나카스 야타이 거리", q: "Nakasu Yatai Fukuoka", note: "포장마차 두세 곳 순회 · 라멘으로 마무리(예시)", kind: "food", toNext: "🚶 호텔까지 도보 약 20분" },
  ] },
  { n: 4, date: "4/11(일)", title: "후쿠오카 쇼핑 → 인천", color: C.day4, status: "항공 발권완료(예시)", ok: true, stops: [
    { time: "09:30", name: "호텔 체크아웃", q: "Hakata Station", kind: "stay" },
    { time: "10:30", name: "하카타역 기념품 쇼핑", q: "JR Hakata City", note: "쇼핑리스트 참고", kind: "spot", toNext: "🚶 점심 후 지하철로 공항으로" },
    { time: "12:30", name: "예시 식당 · 하카타 라멘", q: "Hakata Station Ramen", note: "가상 가게 · 돼지뼈 국물", kind: "food", toNext: "🚇 지하철 공항선 하카타→공항 약 5분" },
    { name: "후쿠오카공항 국제선", q: "Fukuoka Airport International Terminal", note: "약 2시간 여유", kind: "move", toNext: "✈ SA124 1시간 50분 (가상)" },
    { time: "16:30", name: "SA124 → 인천 18:20", q: "Incheon International Airport", kind: "move" },
  ] },
];

function Itinerary() {
  const C = useChrome("일차별 일정");
  const [open, setOpen] = useState<number>(0);
  const shown = open === 0 ? DAYS : DAYS.filter((d: Day) => d.n === open);
  const chip = (active: boolean, color?: string): CSSProperties => {
    const col = color || C.teaDeep;
    return { border: "1px solid " + (active ? col : C.hair), background: active ? col : C.card, color: active ? C.onDark : C.ink, borderRadius: 999, padding: "6px 12px", fontSize: 13, fontWeight: 600, cursor: "pointer" };
  };
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
        <button style={chip(open === 0)} onClick={() => setOpen(0)}>전체</button>
        {DAYS.map((d: Day) => <button key={d.n} style={chip(open === d.n, d.color)} onClick={() => setOpen(d.n)}>{d.n}일차</button>)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {shown.map((d: Day) => {
          const qs = d.stops.map((s: Stop) => s.q).filter((q?: string): q is string => !!q);
          const uniq = qs.filter((q: string, i: number) => i === 0 || q !== qs[i - 1]);
          const wxKey = d.date.split("(")[0];
          const wx = DAY_WX[wxKey];
          return (
            <div key={d.n} style={{ flex: "1 1 300px", minWidth: 0, background: C.card, border: "1px solid " + C.hair, borderRadius: 16, overflow: "hidden", color: C.ink }}>
              <div style={{ position: "relative", overflow: "hidden", backgroundColor: d.color, ...pat("asanoha", "#FFF8F0", 0.22, undefined, d.color), color: C.onDark, padding: "12px 16px" }}>
                <span aria-hidden="true" style={{ position: "absolute", right: 12, bottom: -12, fontSize: 76, fontWeight: 800, lineHeight: 1, opacity: 0.13, pointerEvents: "none" }}>{KANJI_NUM[d.n - 1]}</span>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.9 }}>DAY {d.n} · {d.date}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, background: "rgba(255,248,240,0.2)", borderRadius: 999, padding: "2px 8px" }}>{d.ok ? "✓ " : "• "}{d.status}</span>
                </div>
                <div style={{ fontSize: 17, fontWeight: 700, marginTop: 4 }}>{d.title}</div>
                <div aria-hidden="true" style={{ display: "flex", gap: 3, marginTop: 8, maxWidth: 150 }}>{DAYS.map((x: Day) => <span key={x.n} style={{ flex: "1 1 0", height: 4, borderRadius: 2, background: x.n === d.n ? "#FFF8F0" : "rgba(255,248,240,0.28)" }} />)}</div>
                {wx ? (
                  <div style={{ display: "inline-flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: 10, fontSize: 13, fontWeight: 700, background: "rgba(255,248,240,0.22)", borderRadius: 10, padding: "6px 10px" }}>
                    <span>{wx.icon}</span>
                    <span>최고 {wx.hi}° / 최저 {wx.lo}°</span>
                    <span>강수 {wx.pop}%</span>
                    <span style={{ fontSize: 11, opacity: 0.8 }}>{wx.src}</span>
                  </div>
                ) : null}
              </div>
              <div style={{ padding: "10px 16px 4px" }}>
                {d.stops.map((s: Stop, i: number) => {
                  const inner = (
                    <div style={{ display: "flex", gap: 10, padding: "10px 0 6px", borderBottom: !s.toNext && i < d.stops.length - 1 ? "1px solid " + C.line : "none", alignItems: "flex-start" }}>
                      <div style={{ width: 46, flexShrink: 0, fontSize: 12, fontWeight: 700, color: d.color, paddingTop: 2 }}>{s.time || ""}</div>
                      <div title={KIND_ICON[s.kind || "spot"]} style={{ width: 22, flexShrink: 0, display: "flex", justifyContent: "center" }}><span style={{ width: 22, height: 22, borderRadius: 999, border: "1.5px solid " + d.color, background: C.card, color: d.color, display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}><Picto n={stopPicto(s, d.n)} size={13} /></span></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}><span>{s.name}</span>{s.q ? <span style={{ fontSize: 11, color: d.color }}>지도 ›</span> : null}</div>
                        {s.note ? <div style={{ fontSize: 12, color: C.muted, marginTop: 2, whiteSpace: "pre-line" }}>{s.note}</div> : null}
                      </div>
                    </div>
                  );
                  const row = s.q ? <div style={{ position: "relative" }}>{inner}<a href={s.href || mapUrl(s.q)} target="_blank" rel="noopener noreferrer" style={{ position: "absolute", inset: 0 }} aria-label={s.name + " 지도"}></a></div> : <div>{inner}</div>;
                  return (
                    <div key={i}>
                      {row}
                      {s.toNext ? (
                        <div style={{ margin: "0 0 4px 66px", padding: "2px 0 8px 12px", borderLeft: "2px dotted " + d.color, borderBottom: i < d.stops.length - 1 ? "1px solid " + C.line : "none", color: C.muted, fontSize: 11, lineHeight: 1.45, fontWeight: 600 }}>{s.toNext}</div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
              {uniq.length > 1 ? (
                <a href={routeUrl(uniq)} target="_blank" rel="noopener noreferrer" style={{ display: "block", margin: "6px 16px 14px", textAlign: "center", textDecoration: "none", background: C.paper, color: d.color, fontWeight: 700, fontSize: 13, borderRadius: 10, padding: "10px 0" }}>이날 동선 구글지도로 보기 ›</a>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

type Stay = { date: string; nights: string; name: string; jp: string; room: string; plan: string; checkin: string; cancel: string; price?: string; q: string; color: string; booked: boolean };
const STAYS: Stay[] = [
  { date: "4/8(목)", nights: "1박", name: "가상 료칸 하나미즈키", jp: "花水木の宿", room: "노천탕 딸린 일본식 객실 (예시)\n계곡 전망", plan: "가이세키 석식·조식 (예시)", checkin: "IN 15:00–18:00 · OUT 10:00\n정류장에서 도보 10분 (가상)", cancel: "3일 전까지 무료취소 (예시)", price: "¥96,000", q: "Kurokawa Onsen", color: C.day1, booked: true },
  { date: "4/9(금)", nights: "1박", name: "가상 호텔 우미카제", jp: "海風ホテル", room: "트윈 · 바다 전망 (예시)\n대욕장 이용 가능", plan: "조식 뷔페 (예시)", checkin: "IN 15:00–22:00 · OUT 11:00\n벳푸역 도보 7분 (가상)", cancel: "2일 전까지 무료취소 (예시)", price: "¥42,000", q: "Beppu Station", color: C.day2, booked: true },
  { date: "4/10(토)", nights: "1박", name: "가상 호텔 하카타 스테이", jp: "ホテル博多ステイ", room: "스탠다드 더블 (예시)", plan: "조식 포함 (예시)", checkin: "IN 14:00–24:00 · OUT 11:00\n하카타역 도보 5분 (가상)", cancel: "당일 18:00까지 무료취소 (예시)", price: "¥36,000", q: "Hakata Station", color: C.day3, booked: true },
];

function Lodging() {
  const C = useChrome("숙소");
  const btn = (bg: string, fg: string): CSSProperties => ({ flex: "1 1 0", textAlign: "center", textDecoration: "none", background: bg, color: fg, fontWeight: 700, fontSize: 13, borderRadius: 10, padding: "10px 4px", minWidth: 90 });
  return (
    <div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "0 0 12px" }}>
      {STAYS.map((s: Stay, i: number) => (
        <div key={s.date} style={{ flex: "1 1 140px", minWidth: 0, background: C.card, border: "1px solid " + C.hair, borderTop: "3px solid " + s.color, borderRadius: 12, padding: "8px 10px", display: "flex", gap: 8, alignItems: "center", color: C.ink }}>
          <span style={{ width: 26, height: 26, borderRadius: 999, background: s.color, color: C.onDark, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Picto n={i < 2 ? "onsen" : "moon"} size={14} /></span>
          <span style={{ minWidth: 0 }}>
            <span style={{ display: "block", fontSize: 11, fontWeight: 700, color: C.faint, letterSpacing: 0.4 }}>{i + 1}박째 ({i + 1}泊目) · {s.date}</span>
            <span style={{ display: "block", fontSize: 13, fontWeight: 700 }}>{s.name}</span>
          </span>
        </div>
      ))}
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {STAYS.map((s: Stay) => (
        <div key={s.date} style={{ flex: "1 1 280px", minWidth: 0, background: C.card, border: s.booked ? "1px solid " + C.hair : "1px dashed " + C.dashed, borderRadius: 16, overflow: "hidden", color: C.ink, display: "flex", flexDirection: "column" }}>
          <div style={{ backgroundColor: s.booked ? s.color : C.clayWash, ...pat("seigaiha", s.booked ? "#FFF8F0" : C.clay, 0.22, s.booked ? s.color : C.clayWash, s.booked ? s.color : C.clayWash), color: s.booked ? C.onDark : C.clayText, padding: "12px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
              <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.9 }}>♨ {s.date} · {s.nights}</span>
              <span style={{ fontSize: 11, fontWeight: 700, background: s.booked ? "rgba(255,248,240,0.2)" : C.card, borderRadius: 999, padding: "2px 8px" }}>{s.booked ? "✓ 예약완료(예시)" : "미예약"}</span>
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, marginTop: 4 }}>{s.name}{s.jp ? " (" + s.jp + ")" : ""}</div>
          </div>
          <div style={{ padding: "12px 16px", flex: 1 }}>
            {s.price ? <div style={{ fontSize: 22, fontWeight: 700 }}>{s.price}<span style={{ fontSize: 12, fontWeight: 600, color: C.muted, marginLeft: 6 }}>2명 · 예시 금액</span></div> : null}
            {[["객실", s.room], ["플랜", s.plan], ["체크인", s.checkin], ["취소", s.cancel]].map((r: string[]) => (
              <div key={r[0]} style={{ display: "flex", gap: 10, padding: "6px 0", borderBottom: "1px solid " + C.line, fontSize: 13 }}>
                <div style={{ width: 58, flexShrink: 0, color: C.faint, fontWeight: 600 }}>{r[0]}</div>
                <div style={{ flex: 1, minWidth: 0, whiteSpace: "pre-line" }}>{r[1]}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "0 16px 14px" }}>
            <a href={mapUrl(s.q)} target="_blank" rel="noopener noreferrer" style={btn(s.color, C.onDark)}>지도 (주변) ›</a>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
}

type FoodKind = "본선" | "대안" | "2차";
type Food = {
  slot: string;
  kind: FoodKind;
  title: string;
  score?: string;
  google?: { rating: string; reviews: string };
  hours: string;
  hoursNote?: string;
  menu: string[];
  drinks: string;
  walk?: string;
  maps: string;
  note?: string;
};
type FoodDay = { n: number; label: string; area: string; items: Food[] };

const FOOD_DAYS: FoodDay[] = [
  { n: 2, label: "2일차 4/9(금)", area: "구로카와 · 벳푸", items: [
    { slot: "점심", kind: "본선", title: "예시 소바 가게 (가상)", score: "3.5", google: { rating: "4.2", reviews: "예시" },
      hours: "11:00–15:00 (예시), 수 휴무.",
      hoursNote: "가상의 가게라 실제 영업시간이 아닙니다.",
      menu: ["메밀국수 정식(예시)", "산나물 튀김(예시)"],
      drinks: "지역 사케, 녹차.",
      walk: "온천 마을 중심가에서 도보 약 5분.",
      maps: mapUrl("Kurokawa Onsen") },
    { slot: "점심 대안", kind: "대안", title: "예시 카페 (가상)", score: "3.3", google: { rating: "4.0", reviews: "예시" },
      hours: "10:00–17:00 (예시).",
      menu: ["푸딩과 커피(예시)"],
      drinks: "커피, 홍차.",
      maps: mapUrl("Kurokawa Onsen") },
    { slot: "저녁", kind: "본선", title: "예시 이자카야 (가상)", score: "3.6", google: { rating: "4.3", reviews: "예시" },
      hours: "17:30–23:00 (예시), L.O. 22:00.",
      menu: ["해산물 모둠(예시)", "닭 튀김 도리텐(예시)"],
      drinks: "생맥주, 하이볼, 지역 소주.",
      walk: "벳푸역에서 도보 약 6분.",
      maps: mapUrl("Beppu Station") },
  ] },
  { n: 3, label: "3일차 4/10(토)", area: "벳푸 · 하카타", items: [
    { slot: "점심", kind: "본선", title: "예시 지옥찜 식당 (가상)", score: "3.4", google: { rating: "4.1", reviews: "예시" },
      hours: "11:00–15:00 (예시).",
      menu: ["온천 증기 찜 세트(예시)", "찜 푸딩(예시)"],
      drinks: "맥주, 녹차.",
      walk: "간나와 온천 지역(예시).",
      maps: mapUrl("Kannawa Onsen Beppu") },
    { slot: "저녁", kind: "본선", title: "나카스 야타이 (포장마차 거리)", google: { rating: "4.2", reviews: "예시" },
      hours: "18:00–익일 1:00 (예시), 가게마다 다름.",
      hoursNote: "야타이는 날씨와 가게 사정에 따라 쉴 수 있어요.",
      menu: ["꼬치구이(예시)", "오뎅(예시)", "라멘으로 마무리(예시)"],
      drinks: "생맥주, 소주.",
      walk: "나카스카와바타역 주변.",
      maps: mapUrl("Nakasu Yatai Fukuoka") },
    { slot: "2차", kind: "2차", title: "예시 바 (가상)", google: { rating: "4.4", reviews: "예시" },
      hours: "20:00–2:00 (예시).",
      menu: ["가벼운 안주(예시)"],
      drinks: "위스키, 칵테일.",
      maps: mapUrl("Nakasu Fukuoka") },
  ] },
  { n: 4, label: "4일차 4/11(일)", area: "하카타", items: [
    { slot: "점심", kind: "본선", title: "예시 라멘 가게 (가상)", score: "3.5", google: { rating: "4.2", reviews: "예시" },
      hours: "11:00–21:00 (예시).",
      menu: ["돼지뼈 라멘(예시)", "반숙 달걀 추가(예시)"],
      drinks: "맥주, 물.",
      walk: "하카타역에서 도보 약 4분.",
      note: "면 굵기와 익힘 정도를 고를 수 있어요(예시).",
      maps: mapUrl("Hakata Station Ramen") },
  ] },
];

function FoodBoard() {
  const C = useChrome("식당");
  const kindChip = (k: FoodKind): CSSProperties => {
    if (k === "본선") return { background: C.tea, color: C.onDark };
    if (k === "대안") return { background: C.clayWash, color: C.clayText, border: "1px solid " + C.dashed };
    return { background: C.clay, color: C.onDark };
  };
  const label = (t: string) => (
    <div style={{ fontSize: 11, fontWeight: 700, color: C.faint, letterSpacing: 0.3, margin: "10px 0 4px" }}>{t}</div>
  );
  const pill: CSSProperties = { fontSize: 11, fontWeight: 700, background: C.clayWash, color: C.clayText, borderRadius: 999, padding: "2px 8px", display: "inline-flex", alignItems: "center", gap: 4, position: "relative" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div aria-hidden="true">
        <div style={{ height: 5, borderRadius: 3, background: C.clayInk, opacity: 0.75 }} />
        <div style={{ display: "flex", gap: 3, padding: "0 8px" }}>
          {[0, 1, 2, 3, 4].map((i: number) => (
            <div key={i} style={{ flex: "1 1 0", height: i === 2 ? 48 : 40, backgroundColor: C.teaDeep, ...pat("ichimatsu", "#FFF8F0", 0.18), borderRadius: "0 0 5px 5px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {i === 2 ? <span style={{ width: 30, height: 30, borderRadius: 999, background: C.onDark, color: C.teaDeep, fontWeight: 800, fontSize: 16, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>食</span> : <span style={{ color: "rgba(255,248,240,0.8)" }}><Picto n="lantern" size={16} /></span>}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, fontSize: 12, fontWeight: 700, color: C.muted }}>
        <span style={{ color: C.faint, letterSpacing: 0.6 }}>구분 (区分)</span>
        {([["본선", C.tea], ["대안", C.dashed], ["2차", C.clay]] as string[][]).map((k: string[]) => <span key={k[0]} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 4, height: 16, borderRadius: 2, background: k[1] }} />{k[0]}</span>)}
      </div>
      <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.5 }}>가게 이름·평점·영업시간은 모두 가상의 예시입니다.</div>
      {FOOD_DAYS.map((d) => (
        <div key={d.n}>
          <div style={{ position: "relative", overflow: "hidden", backgroundColor: dayCol(C, d.n), ...pat("ichimatsu", "#FFF8F0", 0.2, undefined, dayCol(C, d.n)), color: C.onDark, borderRadius: 14, padding: "10px 58px 10px 14px", margin: "0 0 10px" }}>
            <span aria-hidden="true" style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: "#FFF8F0", opacity: 0.85 }}><Picto n="lantern" size={30} /></span>
            <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.85 }}>DAY {d.n}</div>
            <div style={{ fontSize: 17, fontWeight: 700 }}>{d.label}</div>
            <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>{d.area}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {d.items.map((r) => (
              <div key={r.title} style={{ background: C.card, border: "1px solid " + C.hair, borderLeft: "4px solid " + (r.kind === "본선" ? C.tea : r.kind === "2차" ? C.clay : C.dashed), borderRadius: 14, overflow: "hidden", color: C.ink }}>
                <div style={{ padding: "12px 14px 14px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
                    <span style={{ fontSize: 11, fontWeight: 700, background: C.teaWash, color: C.tea, borderRadius: 999, padding: "2px 8px" }}>{d.n}일차 · {r.slot}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, borderRadius: 999, padding: "2px 8px", ...kindChip(r.kind) }}>{r.kind}</span>
                    {r.score ? <span style={pill}>⭐ 샘플 평점 {r.score}</span> : null}
                    {r.google ? <span style={pill}>📍 지도 평점 {r.google.rating} ({r.google.reviews}) ›<a href={r.maps} target="_blank" rel="noopener noreferrer" style={{ position: "absolute", inset: 0, borderRadius: 999 }} aria-label="지도"></a></span> : null}
                  </div>
                  <div style={{ fontSize: 17, fontWeight: 700, margin: "8px 0 0", lineHeight: 1.35 }}>{r.title}</div>
                  {label("영업시간")}
                  <div style={{ fontSize: 13, color: C.ink, lineHeight: 1.55, whiteSpace: "pre-line" }}>{r.hours}</div>
                  {r.hoursNote ? <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.5, marginTop: 4, whiteSpace: "pre-line" }}>{r.hoursNote}</div> : null}
                  {label("대표 메뉴")}
                  {r.menu.map((m) => <div key={m} style={{ fontSize: 13, color: C.ink, lineHeight: 1.55, whiteSpace: "pre-line" }}>· {m}</div>)}
                  {label("주요 주류")}
                  <div style={{ fontSize: 13, color: C.ink, lineHeight: 1.55, whiteSpace: "pre-line" }}>{r.drinks}</div>
                  {r.walk ? <div style={{ fontSize: 12, color: C.muted, marginTop: 8, lineHeight: 1.5 }}>🚶 {r.walk}</div> : null}
                  {r.note ? <div style={{ fontSize: 12, color: C.muted, marginTop: 6, lineHeight: 1.5, whiteSpace: "pre-line" }}>{r.note}</div> : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

type Leg = { day: number; date: string; mode: "air" | "bus" | "train"; title: string; sub?: string; status: string; lines: string[]; chips: string[] };
const LEGS: Leg[] = [
  { day: 1, date: "4/8(목)", mode: "air", title: "인천 09:10 → 후쿠오카(FUK) 11:00", sub: "SA123 (가상 항공편)", status: "발권완료(예시)", lines: ["예약 정보는 샘플이라 비어 있어요", "2명 · 왕복 예시 금액 38만 원"], chips: ["발권완료", "결제완료"] },
  { day: 1, date: "4/8(목)", mode: "bus", title: "하카타 BT 12:40 → 구로카와 온천 14:50", status: "예약완료(예시)", lines: ["2명 · 좌석 지정 없음(예시)", "편도 약 ¥3,000 (예시)", "예비 편 13:40 출발(예시)"], chips: ["예약완료", "결제완료"] },
  { day: 2, date: "4/9(금)", mode: "bus", title: "구로카와 온천 13:00 → 유후인 14:20", status: "현장 구매(예시)", lines: ["현장 발권 · 배차 간격 약 1–2시간(예시)", "짐은 료칸에서 미리 보낼 수도 있어요(예시)"], chips: ["현장 구매"] },
  { day: 2, date: "4/9(금)", mode: "train", title: "유후인 16:00 → 벳푸 17:00", status: "당일 구매(예시)", lines: ["JR 보통·특급 선택(예시)", "교통 패스는 쓰지 않는 일정"], chips: ["당일 구매"] },
  { day: 3, date: "4/10(토)", mode: "train", title: "벳푸 13:30 → 하카타 15:30", status: "예약완료(예시)", lines: ["지정석 2명(예시)", "소요 약 2시간"], chips: ["예약완료"] },
  { day: 4, date: "4/11(일)", mode: "air", title: "후쿠오카(FUK) 16:30 → 인천 18:20", sub: "SA124 (가상 항공편)", status: "발권완료(예시)", lines: ["하카타역에서 지하철로 약 5분", "출발 2시간 전 도착 목표"], chips: ["발권완료"] },
];

type ShopItem = { name: string; yen: number; tags: string[]; notes: string[] };
type Shop = { day: number; name: string; area: string; hours: string; q: string; items: ShopItem[] };
const SHOPS: Shop[] = [
  { day: 4, name: "예시 기념품 가게 (가상) 하카타역점", area: "하카타역 1층 콘코스 (예시)", hours: "7:00–22:00 (예시)", q: "Hakata Station souvenir", items: [
    { name: "명란 센베 세트 (예시)", yen: 800, tags: ["재고 미확인"], notes: ["가벼워서 나눠 주기 좋은 간식(예시)", "유통기한은 구매할 때 확인"] },
    { name: "유자 후추 병 (예시)", yen: 650, tags: ["재고 미확인"], notes: ["라멘이나 전골에 곁들이는 양념(예시)"] },
  ] },
  { day: 4, name: "예시 잡화점 (가상) 텐진점", area: "텐진 지하상가 (예시)", hours: "10:00–20:00 (예시)", q: "Tenjin Chikagai", items: [
    { name: "규슈 지도 마그넷 (예시)", yen: 990, tags: ["선택 품목"], notes: ["냉장고용 소품(예시)"] },
    { name: "입욕제 세트 (예시)", yen: 1500, tags: ["재고 미확인"], notes: ["온천 마을 향 3종(예시)"] },
  ] },
];

export default function App() {
  const [tab, setTab] = useState("전체");
  const show = (key: string) => tab === "전체" || tab === key;
  const theme = useGrokTheme();
  const dark = theme.kind === "dark";
  const bar = chrome(tab, dark);
  const TABS = ["전체", "요약/날씨", "숙소", "일차별 일정", "교통", "쇼핑리스트", "식당", "다른 계획·후보"];
  const chip = (name: string, active: boolean): CSSProperties => {
    const t = chrome(name, dark);
    return { border: "1px solid " + (active ? t.teaDeep : theme.border.default), background: active ? t.teaDeep : theme.bg.elevated, color: active ? t.onDark : theme.text.primary, borderRadius: 999, padding: "6px 12px", fontSize: 13, fontWeight: 600, cursor: "pointer" };
  };
  const stayTotal = STAYS.reduce((a: number, s: Stay) => a + Number((s.price || "0").replace(/[^0-9]/g, "")), 0);
  const shopTotal = SHOPS.reduce((a: number, s: Shop) => a + s.items.reduce((b: number, i: ShopItem) => b + i.yen, 0), 0);
  const modePicto = (m: string) => (m === "air" ? "plane" : m === "bus" ? "bus" : "train");
  const modeLabel = (m: string) => (m === "air" ? "✈ 항공" : m === "bus" ? "🚌 버스" : "🚃 열차");
  return (
    <Page title="규슈 여행 대시보드 (예시)" summary="구로카와·벳푸·후쿠오카 4/8–11 한눈에 보기. 모든 내용은 가상의 예시 데이터입니다." width="wide" lang="ko">
      <TripHero />
      <Text>구로카와·벳푸·후쿠오카 4/8–11만 이 페이지에 있어요.</Text>
      <Text>다른 도시 후보는 아래 「다른 계획·후보」 탭에 모아 뒀어요.</Text>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "0 0 14px", position: "sticky", top: 0, zIndex: 20, background: theme.bg.base, padding: "10px 0 8px", borderBottom: "2px solid " + bar.teaDeep }}>
        {TABS.map((name) => (
          <button key={name} style={chip(name, tab === name)} onClick={() => setTab(name)}><span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Picto n={TAB_PICTO[name] || "all"} size={14} />{name}</span></button>
        ))}
      </div>

      {show("요약/날씨") ? (
        <Themed tab="요약/날씨"><>
      <WeatherBlock start={START} end={END} />

      <Callout tone="success" lead="숙소 3박·교통 모두 예약완료 (예시).">
        <div>하나미즈키(4/8)·우미카제(4/9)·하카타 스테이(4/10).</div>
        <div>숙소 3박 합계 ¥{stayTotal.toLocaleString()} (예시 금액).</div>
        <div>항공(SA123/SA124)은 가상 편명이라 예약 정보가 없어요.</div>
      </Callout>
        </></Themed>
      ) : null}

      {show("숙소") ? (
      <Themed tab="숙소"><Section heading="숙소">
        <Lodging />
        <Text>예약 3박 합계 ¥{stayTotal.toLocaleString()}({yenToKrwMan(stayTotal, FX_PER_YEN)}, 1엔={FX_PER_YEN.toFixed(2)}원 예시 환율).</Text>
        <Text>현지 식비·교통 제외. 금액은 모두 예시입니다.</Text>
      </Section></Themed>
      ) : null}

      {show("일차별 일정") ? (
      <Themed tab="일차별 일정"><Section heading="일차별 일정">
        <Itinerary />
      </Section></Themed>
      ) : null}

      {show("교통") ? (
      <Themed tab="교통">{(C) => (
      <Section heading="교통">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {LEGS.map((g: Leg, gi: number) => (
            <div key={gi} style={{ background: C.card, border: "1px solid " + C.hair, borderRadius: 16, overflow: "hidden", color: C.ink }}>
              <div style={{ background: C.teaDeep, color: C.onDark, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
                    <span style={{ fontSize: 11, fontWeight: 700, background: "rgba(255,248,240,0.2)", borderRadius: 999, padding: "2px 8px" }}>{dayDot(dayCol(C, g.day))}{g.date} · {g.day}일차</span>
                    <span style={{ fontSize: 11, fontWeight: 700, background: "rgba(255,248,240,0.2)", borderRadius: 999, padding: "2px 8px" }}>{modeLabel(g.mode)}</span>
                  </div>
                  <div style={{ fontSize: 17, fontWeight: 700, marginTop: 8 }}>{g.title}</div>
                  {g.sub ? <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>{g.sub}</div> : null}
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, background: "rgba(255,248,240,0.2)", borderRadius: 999, padding: "6px 12px", whiteSpace: "nowrap" }}>{g.status}</span>
              </div>
              <div style={{ padding: "14px 16px" }}>
                <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.55 }}>
                  {g.lines.map((l: string) => <div key={l}>{l}</div>)}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
                  {g.chips.map((t: string) => <span key={t} style={{ fontSize: 11, fontWeight: 700, background: C.teaWash, color: C.teaDeep, borderRadius: 999, padding: "2px 8px", display: "inline-flex", alignItems: "center", gap: 4 }}><Picto n={modePicto(g.mode)} size={11} />{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: C.clayWash, borderRadius: 12, padding: 14, margin: "12px 0 14px", color: C.clayText }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>공통 · 주의 (예시)</div>
          <div style={{ fontSize: 13, lineHeight: 1.55 }}>모바일 티켓은 오프라인에서도 열리도록 미리 저장해 두세요.</div>
        </div>
      </Section>
      )}</Themed>
      ) : null}

      {show("쇼핑리스트") ? (
      <Themed tab="쇼핑리스트">{(C) => (
      <Section heading="쇼핑리스트">
        <Text>4일차(4/11 일)에 하카타역과 텐진에서 볼 예시 목록이에요.</Text>
        <Text>품목과 가격은 모두 가상이고, 재고는 확인하지 않았어요.</Text>
        <div style={{ background: C.clayWash, borderRadius: 12, padding: 14, margin: "0 0 14px", color: C.clayText }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>대략 합계 (예시)</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.ink }}>¥{shopTotal.toLocaleString()}<span style={{ fontSize: 13, fontWeight: 600, color: C.muted, marginLeft: 6 }}>{yenToKrwRange1k(shopTotal - 1500, shopTotal, FX_PER_YEN)}</span></div>
          <div style={{ fontSize: 13, marginTop: 8, lineHeight: 1.55 }}>예시 환율 1엔={FX_PER_YEN.toFixed(2)}원(100엔 {FX_PER100.toFixed(1)}원)로 계산했어요. 원화는 천 원 단위로 반올림했어요.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {SHOPS.map((sp: Shop) => (
            <div key={sp.name} style={{ background: C.card, border: "1px solid " + C.hair, borderRadius: 16, overflow: "hidden", color: C.ink }}>
              <div style={{ background: C.teaDeep, color: C.onDark, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.9 }}><span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>{dayDot(C.day4)}<Picto n="bag" size={13} />{sp.day}일차 쇼핑</span></div>
                  <div style={{ fontSize: 17, fontWeight: 700, marginTop: 4 }}>{sp.name}</div>
                  <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4, lineHeight: 1.55 }}>
                    <div>{sp.area}</div>
                    <div>{sp.hours}</div>
                  </div>
                </div>
                <a href={mapUrl(sp.q)} target="_blank" rel="noopener noreferrer" style={{ background: "rgba(255,248,240,0.2)", color: C.onDark, borderRadius: 999, padding: "6px 12px", fontSize: 12, fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap" }}>지도 ›</a>
              </div>
              {sp.items.map((it: ShopItem, ii: number) => (
                <div key={it.name} style={{ padding: "14px 16px", borderBottom: ii < sp.items.length - 1 ? "1px solid " + C.line : "none" }}>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{it.name}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, margin: "6px 0 8px" }}>¥{it.yen.toLocaleString()}<span style={{ fontSize: 13, fontWeight: 600, color: C.muted, marginLeft: 6 }}>{yenToKrwMan1k(it.yen, FX_PER_YEN)} · 세금 포함(예시)</span></div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
                    {it.tags.map((t: string) => <span key={t} style={{ fontSize: 11, fontWeight: 700, background: C.paper, color: C.muted, border: "1px solid " + C.hair, borderRadius: 999, padding: "2px 8px" }}>{t}</span>)}
                  </div>
                  <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.55 }}>
                    {it.notes.map((n: string) => <div key={n}>{n}</div>)}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Section>
      )}</Themed>
      ) : null}

      {show("식당") ? (
      <Themed tab="식당">{() => (
      <Section heading="식당">
        <Text>2일차 구로카와·벳푸, 3일차 벳푸·하카타(나카스 야타이), 4일차 하카타를 모아 둔 예시예요. 본선·대안·2차로 나눴어요.</Text>
        <Text>가게 이름과 영업시간, 메뉴는 모두 가상입니다.</Text>
        <FoodBoard />
      </Section>
      )}</Themed>
      ) : null}

      {show("다른 계획·후보") ? (
      <Themed tab="다른 계획·후보"><Section heading="다른 계획·후보">
        <LinkCards links={[
          { title: "구마모토·아소 2박 3일 (후보)", site: "예시 후보" },
          { title: "나가사키·운젠 2박 3일 (후보)", site: "예시 후보" },
          { title: "미야자키·다카치호 2박 3일 (후보)", site: "예시 후보" },
        ]} />
      </Section></Themed>
      ) : null}
      <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0 4px", color: theme.text.tertiary, fontSize: 11, fontWeight: 700, letterSpacing: 1.6 }}>
        <span style={{ flex: "1 1 40px", height: 10, borderRadius: 5, ...pat("seigaiha", bar.tea, 0.5) }} />
        <span>규슈 2027 봄 (九州 春) · 예시</span>
        <span style={{ flex: "1 1 40px", height: 10, borderRadius: 5, ...pat("seigaiha", bar.tea, 0.5) }} />
      </div>
    </Page>
  );
}
