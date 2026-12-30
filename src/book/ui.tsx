import {
  createContext, useContext, useEffect, useRef, useState,
  type CSSProperties, type ReactNode,
} from "react";
import { CHAPTERS, PAGES, chapterOf, fa, pageMeta, pageNo, BOOK_TITLE } from "./meta";

/* ---------- context ---------- */
export type AppCtxT = { goTo: (n: number) => void; theme: string; setTheme: (t: string) => void };
export const AppCtx = createContext<AppCtxT>({ goTo: () => {}, theme: "light", setTheme: () => {} });
const SeenCtx = createContext(false);

export const d = (i: number): CSSProperties => ({ ["--d" as string]: `${(i * 0.09).toFixed(2)}s` });

/* ---------- icons ---------- */
const P: Record<string, ReactNode> = {
  star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></>,
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
  mountain: <path d="m8 3 4 8 5-5 5 15H2L8 3z" />,
  pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
  book: <><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>,
  bulb: <><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6M10 22h4" /></>,
  chat: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  flag: <><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><path d="M4 22v-7" /></>,
  flame: <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />,
  target: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>,
  compass: <><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></>,
  medal: <><circle cx="12" cy="15" r="6" /><path d="M8.2 3 6 9.5M15.8 3 18 9.5M8.2 3h7.6M12 12.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3z" /></>,
  heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
  scroll: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" /></>,
  plane: <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />,
  nav: <path d="M3 11l19-9-9 19-2-8-8-2z" />,
  check: <path d="M20 6 9 17l-5-5" />,
  hammer: <><path d="m15 12-8.5 8.5a2.12 2.12 0 0 1-3-3L12 9" /><path d="M17.64 15 22 10.64M20.91 11.7l-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91" /></>,
  drop: <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />,
  home: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
  quote: <><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" /><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" /></>,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  map: <><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z" /><path d="M9 3v15M15 6v15" /></>,
  chart: <path d="M12 20V10M18 20V4M6 20v-4" />,
  film: <><rect x="2" y="2" width="20" height="20" rx="2.2" /><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5" /></>,
  printer: <><path d="M6 9V2h12v7" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  chevL: <polyline points="15 18 9 12 15 6" />,
  chevR: <polyline points="9 18 15 12 9 6" />,
  arrowL: <path d="M19 12H5M12 19l-7-7 7-7" />,
  bookmark: <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  zoomIn: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3M11 8v6M8 11h6" /></>,
  zoomOut: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3M8 11h6" /></>,
  palette: <><circle cx="12" cy="12" r="10" /><path d="M12 2v20" /><path d="M12 2a10 10 0 0 1 0 20z" fill="currentColor" stroke="none" /></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  camera: <><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z" /><circle cx="12" cy="13" r="3" /></>,
  landmark: <><path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7" /><polygon points="12 2 20 7 4 7" /></>,
  dome: <path d="M3 21h18M5 21v-7a7 7 0 0 1 14 0v7M12 7V3M10 21v-4a2 2 0 0 1 4 0v4" />,
  info: <><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></>,
  rocket: <><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></>,
  radar: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="5" /><path d="M12 12 19 5" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></>,
  pen: <><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" /></>,
  route: <><circle cx="6" cy="19" r="3" /><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" /><circle cx="18" cy="5" r="3" /></>,
  layers: <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>,
  alert: <><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><path d="M12 9v4M12 17h.01" /></>,
  sparkle: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 3v4M17 5h4" />,
  handshake: <><path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" /><path d="m21 3 1 11h-2" /><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" /><path d="M3 4h8" /></>,
};

export function Icon({ name, size = 24, anim, className = "", stroke = 2, style }: {
  name: string; size?: number; anim?: string; className?: string; stroke?: number; style?: CSSProperties;
}) {
  return (
    <svg className={`ic ${anim ? "a-" + anim : ""} ${className}`} style={style} width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name] ?? P.star}
    </svg>
  );
}

/* ---------- page link ---------- */
export function PL({ id, children, className = "" }: { id: string; children?: ReactNode; className?: string }) {
  const { goTo } = useContext(AppCtx);
  const n = pageNo(id);
  return (
    <a href={`#p${n}`} className={className} onClick={(e) => { e.preventDefault(); goTo(n); }}>
      {children ?? fa(n)}
    </a>
  );
}

/* ---------- page wrapper ---------- */
export function Page({ id, children, variant = "normal" }: { id: string; children: ReactNode; variant?: "normal" | "cover" | "opener" | "back" }) {
  const n = pageNo(id);
  const meta = pageMeta(id);
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver((es) => {
      for (const e of es) { if (e.isIntersecting) setSeen(true); setLive(e.isIntersecting); }
    }, { threshold: 0.06 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chap = chapterOf(meta.ch);
  return (
    <SeenCtx.Provider value={seen}>
      <section ref={ref} id={`p${n}`} data-page={n} aria-label={`صفحه ${fa(n)}`}
        className={`sheet ${variant} ${seen ? "seen" : ""} ${live ? "live" : ""}`}>
        <div className="runhead"><b>{BOOK_TITLE}</b><span>{chap ? `فصل ${fa(chap.n)} · ${chap.title}` : meta.title}</span></div>
        <div className="sheet-inner">{children}</div>
        <div className="folio"><span>{fa(n)}</span></div>
      </section>
    </SeenCtx.Provider>
  );
}

/* ---------- small building blocks ---------- */
export function Kick({ children }: { children: ReactNode }) {
  return <div className="kick rv">{children}</div>;
}
export function Title({ children, i = 1 }: { children: ReactNode; i?: number }) {
  return <h2 className="ttl rv" style={d(i)}>{children}</h2>;
}

export function Callout({ kind = "key", title, icon, children, i = 3, style }: {
  kind?: "key" | "casual" | "behind"; title?: string; icon?: string; children: ReactNode; i?: number; style?: CSSProperties;
}) {
  const def = { key: ["bulb", "نکته‌ی کلیدی"], casual: ["chat", "به زبان خودمانی"], behind: ["camera", "پشت دوربین"] }[kind];
  return (
    <div className={`callout ${kind} rv`} style={{ ...d(i), ...style }}>
      <div className="ci"><Icon name={icon ?? def[0]} anim="pulse" size={22} /></div>
      <div className="cb"><div className="ct">{title ?? def[1]}</div><p>{children}</p></div>
    </div>
  );
}

export function Pull({ children, by, i = 3 }: { children: ReactNode; by?: string; i?: number }) {
  return (
    <div className="pull rv" style={d(i)}>
      <div className="qi"><Icon name="quote" size={18} /></div>
      <p>{children}</p>
      {by && <div className="by">— {by}</div>}
    </div>
  );
}

export function Count({ to, dur = 1500, suffix = "" }: { to: number; dur?: number; suffix?: string }) {
  const seen = useContext(SeenCtx);
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!seen) return;
    let raf = 0;
    const t0 = performance.now();
    setV(0);
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, dur]);
  return (<><span className="cnt-live">{fa(v)}{suffix}</span><span className="cnt-final">{fa(to)}{suffix}</span></>);
}

export function Stat({ to, text, label, icon, suffix, i = 2 }: { to?: number; text?: string; label: string; icon?: string; suffix?: string; i?: number }) {
  return (
    <div className="stat rv" style={d(i)}>
      {icon && <div className="si"><Icon name={icon} anim="bob" size={24} /></div>}
      <div className="sv">{to !== undefined ? <Count to={to} suffix={suffix} /> : text}</div>
      <div className="sl">{label}</div>
    </div>
  );
}

export function Timeline({ items, compact = false, flat = false, i0 = 2 }: { items: { when: string; title: string; text?: string }[]; compact?: boolean; flat?: boolean; i0?: number }) {
  return (
    <div className={`tl ${compact ? "compact" : ""} ${flat ? "flat" : ""}`}>
      {items.map((it, k) => (
        <div className="tl-i rv" style={d(i0 + k)} key={k}>
          <div className="tw">{it.when}</div>
          <div className="tt">{it.title}</div>
          {it.text && <div className="tx">{it.text}</div>}
        </div>
      ))}
    </div>
  );
}

export type FNode = { k?: "start" | "proc" | "dec" | "end"; t: string; sub?: string; side?: string; label?: string };
export function Flow({ nodes, i0 = 2 }: { nodes: FNode[]; i0?: number }) {
  return (
    <div className="flow">
      {nodes.map((n, k) => (
        <div key={k} className="flow rv" style={d(i0 + k)}>
          <div className={`fn ${n.k ?? "proc"}`}>
            {n.t}
            {n.sub && <small>{n.sub}</small>}
            {n.side && <span className="side">{n.side}</span>}
          </div>
          {k < nodes.length - 1 && <div className="farrow">{n.label && <i>{n.label}</i>}</div>}
        </div>
      ))}
    </div>
  );
}

export function FlowH({ steps, i0 = 2 }: { steps: { icon: string; t: string; sub?: string }[]; i0?: number }) {
  return (
    <div className="flowh">
      {steps.map((s, k) => (
        <div key={k} style={{ display: "contents" }}>
          <div className="fh rv" style={d(i0 + k)}>
            <div className="fhi"><Icon name={s.icon} size={20} anim="float" /></div>
            {s.t}
            {s.sub && <small>{s.sub}</small>}
          </div>
          {k < steps.length - 1 && <div className="fharrow"><Icon name="arrowL" size={20} /></div>}
        </div>
      ))}
    </div>
  );
}

export function Bars({ data, max, unit = "" }: { data: { l: string; v: number; c?: string; c2?: string }[]; max?: number; unit?: string }) {
  const m = max ?? Math.max(...data.map((x) => x.v));
  return (
    <div>
      {data.map((x, k) => (
        <div className="bar rv" style={d(k + 1)} key={k}>
          <div className="bl">{x.l}</div>
          <div className="bt"><div className="bf" style={{ width: `${(x.v / m) * 100}%`, ["--d" as string]: `${0.2 + k * 0.15}s`, ["--c" as string]: x.c, ["--c2" as string]: x.c2 }} /></div>
          <div className="bv">{fa(x.v)}{unit}</div>
        </div>
      ))}
    </div>
  );
}

export function Donut({ data, center, sub, size = 230 }: { data: { l: string; v: number; c: string }[]; center: string; sub: string; size?: number }) {
  const r = 78, C = 2 * Math.PI * r;
  const total = data.reduce((a, b) => a + b.v, 0);
  let acc = 0;
  return (
    <svg width={size} height={size} viewBox="0 0 220 220" className="rv" style={d(1)}>
      <g transform="rotate(-90 110 110)">
        <circle cx="110" cy="110" r={r} fill="none" stroke="currentColor" strokeOpacity=".08" strokeWidth="26" />
        {data.map((s, k) => {
          const len = Math.max(0, (s.v / total) * C - 3);
          const off = -((acc / total) * C);
          acc += s.v;
          return <circle key={k} className="seg" cx="110" cy="110" r={r} stroke={s.c} strokeDashoffset={off}
            style={{ ["--len" as string]: len, ["--rest" as string]: C - len, ["--C" as string]: C, ["--d" as string]: `${k * 0.25}s` } as CSSProperties} />;
        })}
      </g>
      <text x="110" y="108" textAnchor="middle" fontSize="40" fontWeight="900" fill="currentColor">{center}</text>
      <text x="110" y="134" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="currentColor" opacity=".7">{sub}</text>
    </svg>
  );
}

export function Fig({ cap, tag, children, style, i = 2 }: { cap: string; tag: string; children: ReactNode; style?: CSSProperties; i?: number }) {
  return (
    <figure className="fig rv" style={{ ...d(i), margin: 0, ...style }}>
      <figcaption className="fig-cap"><i>{tag}</i>{cap}</figcaption>
      {children}
    </figure>
  );
}

/* ---------- chapter opener ---------- */
const SCENE: Record<number, { anim: string; ring2?: boolean }> = {
  1: { anim: "float" }, 2: { anim: "pulse" }, 3: { anim: "spin" }, 4: { anim: "flick" },
  5: { anim: "bob" }, 6: { anim: "tick" }, 7: { anim: "pulse" }, 8: { anim: "spin" },
};

export function Scene({ n, icon }: { n: number; icon: string }) {
  const cfg = SCENE[n] ?? SCENE[1];
  const orbit = ["star", "sparkle", "star"];
  return (
    <div style={{ position: "relative", width: 440, height: 440, margin: "0 auto" }}>
      <div className="pulse-ring" style={{ inset: 120 }} />
      <div className="pulse-ring" style={{ inset: 120, animationDelay: "1.1s" }} />
      <div className="ring" style={{ inset: 0 }}>
        <span className="twinkle" style={{ top: -12, left: "50%" }}><Icon name={orbit[0]} size={24} /></span>
        <span className="twinkle" style={{ bottom: 40, right: 20, animationDelay: ".8s" }}><Icon name={orbit[1]} size={20} /></span>
      </div>
      <div className="ring rev" style={{ inset: 58, borderStyle: "solid", borderColor: "rgba(255,225,150,.35)" }}>
        <span className="twinkle" style={{ top: 30, left: 6, animationDelay: "1.4s" }}><Icon name={orbit[2]} size={18} /></span>
      </div>
      <div style={{ position: "absolute", inset: 118, borderRadius: "50%", display: "grid", placeItems: "center", background: "radial-gradient(circle, rgba(255,255,255,.18), rgba(255,255,255,.04))", border: "2px solid rgba(255,230,160,.55)", color: "#ffe9a8" }}>
        <Icon name={icon} size={118} stroke={1.5} anim={cfg.anim} />
      </div>
    </div>
  );
}

export function ChapterOpener({ n, teaser, epigraph }: { n: number; teaser: string; epigraph: string }) {
  const ch = CHAPTERS.find((c) => c.n === n)!;
  const subs = PAGES.filter((p) => p.ch === n && p.id !== ch.id);
  return (
    <div className="hero" style={{ display: "flex", flexDirection: "column", padding: "22mm 16mm 20mm" }}>
      <div className="opener-num">{fa(n)}</div>
      <div className="rv" style={{ ...d(0), display: "flex", alignItems: "center", gap: 10, color: "#f3d98a", fontWeight: 800, fontSize: 18 }}>
        <Icon name="bookmark" size={20} /> فصل {fa(n)} از {fa(CHAPTERS.length)}
      </div>
      <div className="rv" style={{ ...d(1), margin: "10mm 0 6mm" }}><Scene n={n} icon={ch.icon} /></div>
      <h1 className="gold-text rv" style={{ ...d(2), textAlign: "center" }}>{ch.title}</h1>
      <p className="rv" style={{ ...d(3), textAlign: "center", color: "rgba(255,255,255,.88)", fontSize: 21, margin: "4px 0 0" }}>{ch.sub}</p>
      <p className="rv" style={{ ...d(4), textAlign: "center", color: "rgba(255,255,255,.75)", fontSize: 16, maxWidth: 520, margin: "12px auto 0", lineHeight: 1.9 }}>{teaser}</p>
      <div className="rv" style={{ ...d(5), marginTop: "auto", background: "rgba(255,255,255,.09)", border: "1px solid rgba(255,255,255,.22)", borderRadius: 18, padding: "14px 18px" }}>
        <div style={{ fontWeight: 800, color: "#f3d98a", marginBottom: 6, fontSize: 15 }}>در این فصل می‌خوانید</div>
        {subs.map((s) => (
          <PL key={s.id} id={s.id} className="toc-row"><span>{s.title}</span><span className="dots" style={{ borderColor: "rgba(255,255,255,.3)" }} /><span className="pn" style={{ color: "#f3d98a" }}>{fa(pageNo(s.id))}</span></PL>
        ))}
        <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px dashed rgba(255,255,255,.28)", fontSize: 14.5, color: "rgba(255,255,255,.8)", lineHeight: 1.8 }}>«{epigraph}»</div>
      </div>
    </div>
  );
}

/* ---------- content-page header band (for c5 / c8 that act as openers) ---------- */
export function BandHead({ n, icon }: { n: number; icon: string }) {
  const ch = CHAPTERS.find((c) => c.n === n)!;
  return (
    <div className="rv" style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 18, color: "#fff", background: "linear-gradient(120deg, var(--hero-a), var(--hero-b))", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 8, top: -26, fontSize: 120, fontWeight: 900, color: "rgba(255,255,255,.08)" }}>{fa(n)}</div>
      <div style={{ width: 56, height: 56, borderRadius: 16, display: "grid", placeItems: "center", background: "rgba(255,255,255,.14)", color: "#ffe9a8" }}><Icon name={icon} size={32} anim="bob" /></div>
      <div>
        <div style={{ fontSize: 13.5, color: "#f3d98a", fontWeight: 800 }}>فصل {fa(n)}</div>
        <div style={{ fontSize: 26, fontWeight: 900, lineHeight: 1.4 }}>{ch.title}</div>
        <div style={{ fontSize: 14.5, opacity: .85 }}>{ch.sub}</div>
      </div>
    </div>
  );
}
