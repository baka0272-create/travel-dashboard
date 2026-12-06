/* 원본은 AI 에이전트의 캔버스 SDK로 만들어졌고, 이 파일은 그 컴포넌트를 일반 React로 대체하는 작은 호환 계층입니다. */
import React, { useState, useEffect, Fragment, type ReactNode, type CSSProperties } from "react";

export { useState, useEffect, Fragment };
export type { ReactNode, CSSProperties };

type Theme = {
  kind: "light" | "dark";
  bg: { base: string; elevated: string };
  border: { default: string };
  text: { primary: string; secondary: string; tertiary: string };
};

const LIGHT: Theme = { kind: "light", bg: { base: "#FFFFFF", elevated: "#FFFFFF" }, border: { default: "#E4E0D8" }, text: { primary: "#1F1B16", secondary: "#5E574E", tertiary: "#8A8176" } };
const DARK: Theme = { kind: "dark", bg: { base: "#14130F", elevated: "#1F1D18" }, border: { default: "#3A362F" }, text: { primary: "#F3EEE4", secondary: "#B5AFA6", tertiary: "#9A9388" } };

const ThemeCtx = React.createContext<{ theme: Theme; toggle: () => void }>({ theme: LIGHT, toggle: () => undefined });

export function ThemeProvider({ children }: { children?: ReactNode }) {
  const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const [dark, setDark] = useState<boolean>(mq ? mq.matches : false);
  const theme = dark ? DARK : LIGHT;
  useEffect(() => {
    document.body.style.background = theme.bg.base;
    document.body.style.color = theme.text.primary;
  }, [dark]);
  return <ThemeCtx.Provider value={{ theme, toggle: () => setDark(!dark) }}>{children}</ThemeCtx.Provider>;
}

export function useGrokTheme(): Theme {
  return React.useContext(ThemeCtx).theme;
}

export function Page({ title, summary, children }: { title: string; summary?: string; width?: string; lang?: string; children?: ReactNode }) {
  const { theme, toggle } = React.useContext(ThemeCtx);
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "16px 16px 48px", color: theme.text.primary }}>
      <div role="note" style={{ background: "#FFF3C4", color: "#5A4300", border: "1px solid #E7C85A", borderRadius: 12, padding: "10px 14px", fontSize: 14, fontWeight: 700, margin: "0 0 14px", textAlign: "center" }}>
        예시 데이터 / Sample data — 가상 일정입니다
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap", margin: "0 0 10px" }}>
        <div>
          <h1 style={{ fontSize: 24, margin: 0 }}>{title}</h1>
          {summary ? <p style={{ margin: "6px 0 0", color: theme.text.secondary, fontSize: 14, lineHeight: 1.55 }}>{summary}</p> : null}
        </div>
        <button onClick={toggle} style={{ border: "1px solid " + theme.border.default, background: theme.bg.elevated, color: theme.text.primary, borderRadius: 999, padding: "6px 12px", fontSize: 13, cursor: "pointer" }}>{theme.kind === "dark" ? "☀ 라이트" : "☾ 다크"}</button>
      </div>
      {children}
    </div>
  );
}

export function Section({ heading, children }: { heading?: string; children?: ReactNode }) {
  const theme = useGrokTheme();
  return (
    <section style={{ margin: "6px 0 10px" }}>
      {heading ? <h2 style={{ fontSize: 20, margin: "10px 0 10px", color: theme.text.primary }}>{heading}</h2> : null}
      {children}
    </section>
  );
}

export function Text({ children }: { children?: ReactNode }) {
  const theme = useGrokTheme();
  return <p style={{ margin: "0 0 8px", fontSize: 14, lineHeight: 1.6, color: theme.text.primary }}>{children}</p>;
}

export function Callout({ tone, lead, children }: { tone?: "success" | "info" | "warning"; lead?: string; children?: ReactNode }) {
  const theme = useGrokTheme();
  const dark = theme.kind === "dark";
  const col = tone === "warning" ? (dark ? "#E8B86D" : "#C47B2B") : tone === "info" ? (dark ? "#8FBBE6" : "#2B6CB0") : (dark ? "#8DC49A" : "#3F7A50");
  return (
    <div style={{ borderLeft: "4px solid " + col, background: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)", borderRadius: 10, padding: "12px 14px", margin: "12px 0", fontSize: 14, lineHeight: 1.6, color: theme.text.primary }}>
      {lead ? <div style={{ fontWeight: 700, marginBottom: 4 }}>{lead}</div> : null}
      {children}
    </div>
  );
}

export function LinkCards({ links }: { links: { title: string; site?: string; href?: string }[] }) {
  const theme = useGrokTheme();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 8, margin: "8px 0" }}>
      {links.map((l) => {
        const style: CSSProperties = { display: "block", textDecoration: "none", border: "1px solid " + theme.border.default, background: theme.bg.elevated, color: theme.text.primary, borderRadius: 12, padding: "10px 12px" };
        const inner = (
          <>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{l.title}</div>
            {l.site ? <div style={{ fontSize: 12, color: theme.text.tertiary, marginTop: 2 }}>{l.site}</div> : null}
          </>
        );
        return l.href ? <a key={l.title} href={l.href} target="_blank" rel="noopener noreferrer" style={style}>{inner}</a> : <div key={l.title} style={style}>{inner}</div>;
      })}
    </div>
  );
}

export function Segmented({ options, value, onChange }: { options: { value: string; label: string }[]; value: string; onChange: (v: string) => void }) {
  const theme = useGrokTheme();
  return (
    <div role="tablist" style={{ display: "inline-flex", border: "1px solid " + theme.border.default, borderRadius: 999, overflow: "hidden" }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button key={o.value} role="tab" aria-selected={on} onClick={() => onChange(o.value)} style={{ border: "none", padding: "5px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer", background: on ? "#4E6750" : "transparent", color: on ? "#FFF8F0" : "#6B635A" }}>{o.label}</button>
        );
      })}
    </div>
  );
}

export function Button({ label, onClick }: { label: string; onClick?: () => void }) {
  return <button onClick={onClick} style={{ border: "1px solid rgba(255,248,240,0.5)", background: "rgba(255,248,240,0.16)", color: "#FFF8F0", borderRadius: 999, padding: "6px 14px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>{label}</button>;
}
