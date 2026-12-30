import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { AppCtx, Icon } from "./book/ui";
import { BOOK_TITLE, CHAPTERS, PAGES, TOTAL, fa, pageNo } from "./book/meta";
import { Cover, Guide, Toc, Visuals, Preface, Pact, Glance, LifeChart } from "./book/pagesA";
import { C1, C1a, C1b, C1c, C2, C2a, C2b, C2c } from "./book/pagesB";
import { C3, C3a, C3b, C3c, C3d, C4, C4a, C4b, C4c, C4d, C4e, C4f } from "./book/pagesC";
import { C5, C5b, C5c, C6, C6a, C6b, C6c, C7, C7a, C7b, C7c, C8 } from "./book/pagesD";
import { Keys, Time1, Time2, Who, Gloss1, Gloss2, Epilogue, Back } from "./book/pagesE";

const COMPONENTS: Record<string, ComponentType> = {
  cover: Cover, guide: Guide, toc: Toc, visuals: Visuals, preface: Preface, pact: Pact, glance: Glance, lifechart: LifeChart,
  c1: C1, c1a: C1a, c1b: C1b, c1c: C1c, c2: C2, c2a: C2a, c2b: C2b, c2c: C2c,
  c3: C3, c3a: C3a, c3b: C3b, c3c: C3c, c3d: C3d,
  c4: C4, c4a: C4a, c4b: C4b, c4c: C4c, c4d: C4d, c4e: C4e, c4f: C4f,
  c5: C5, c5b: C5b, c5c: C5c, c6: C6, c6a: C6a, c6b: C6b, c6c: C6c,
  c7: C7, c7a: C7a, c7b: C7b, c7c: C7c, c8: C8,
  keys: Keys, time1: Time1, time2: Time2, who: Who, gloss1: Gloss1, gloss2: Gloss2, epilogue: Epilogue, back: Back,
};

const THEMES: { k: string; l: string; a: string; b: string }[] = [
  { k: "light", l: "روشن", a: "#fffdf8", b: "#0f6b57" },
  { k: "dark", l: "تاریک", a: "#141a22", b: "#3fd0a2" },
  { k: "sepia", l: "کاغذ قدیمی", a: "#f4e8cf", b: "#8a4b1f" },
  { k: "ocean", l: "شب‌آبی", a: "#0e1a33", b: "#6fb0ff" },
  { k: "forest", l: "سبز", a: "#f0f5e8", b: "#3b6b27" },
];

/* ---- storage that survives file:// quirks ---- */
const KEY = "sardar-del-ha:v1";
type Saved = { page?: number; theme?: string; zoom?: number };
function load(): Saved {
  try { const s = localStorage.getItem(KEY); if (s) return JSON.parse(s); } catch { /* ignore */ }
  try { if (window.name.startsWith(KEY)) return JSON.parse(window.name.slice(KEY.length)); } catch { /* ignore */ }
  return {};
}
function save(patch: Saved) {
  const cur = { ...load(), ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(cur)); } catch { /* ignore */ }
  try { window.name = KEY + JSON.stringify(cur); } catch { /* ignore */ }
}
const toEn = (s: string) => s.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
const clamp = (n: number) => Math.max(1, Math.min(TOTAL, n));

export default function App() {
  const initial = useMemo(() => load(), []);
  const hashPage = useMemo(() => { const m = /^#p(\d+)$/.exec(window.location.hash); return m ? clamp(+m[1]) : 0; }, []);
  const [theme, setThemeState] = useState(initial.theme && THEMES.some((t) => t.k === initial.theme) ? initial.theme : "light");
  const [uz, setUz] = useState(initial.zoom && initial.zoom >= 0.6 && initial.zoom <= 1.8 ? initial.zoom : 1);
  const [fit, setFit] = useState(1);
  const [current, setCurrent] = useState(clamp(hashPage || initial.page || 1));
  const [drawer, setDrawer] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [toast, setToast] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [editing, setEditing] = useState(false);
  const ready = useRef(false);
  const curRef = useRef(current);
  curRef.current = current;

  const setTheme = useCallback((t: string) => { setThemeState(t); save({ theme: t }); }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const t = THEMES.find((x) => x.k === theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t?.b ?? "#0f6b57");
  }, [theme]);

  /* fit-to-width zoom */
  useEffect(() => {
    const calc = () => setFit(Math.min(1.3, Math.max(0.35, (window.innerWidth - 20) / 793.7)));
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);
  const zoom = +(fit * uz).toFixed(3);

  const goTo = useCallback((n: number, smooth = true) => {
    const p = clamp(n);
    const el = document.getElementById("p" + p);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    const near = Math.abs(p - curRef.current) <= 1;
    window.scrollTo({ top: Math.max(0, top), behavior: smooth && near ? "smooth" : "auto" });
    setCurrent(p);
    curRef.current = p;
    setDrawer(false);
  }, []);

  /* restore last page on open */
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const start = clamp(hashPage || initial.page || 1);
    const go = () => goTo(start, false);
    requestAnimationFrame(go);
    const t1 = setTimeout(go, 250);
    const t2 = setTimeout(() => { go(); ready.current = true; }, 700);
    if (start > 1) { setToast(start); }
    const t3 = setTimeout(() => setToast(null), 11000);
    (document as Document & { fonts?: FontFaceSet }).fonts?.ready.then(go);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* keep the same page when zoom changes */
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const id = requestAnimationFrame(() => goTo(curRef.current, false));
    return () => cancelAnimationFrame(id);
  }, [zoom, goTo]);

  /* track current page while scrolling */
  useEffect(() => {
    let raf = 0, timer: ReturnType<typeof setTimeout> | undefined;
    const compute = () => {
      raf = 0;
      const vh = window.innerHeight, top = 62;
      let best = curRef.current, bestV = -1;
      const els = document.querySelectorAll<HTMLElement>(".sheet");
      for (const el of els) {
        const r = el.getBoundingClientRect();
        const v = Math.min(r.bottom, vh) - Math.max(r.top, top);
        if (v > bestV) { bestV = v; best = +(el.dataset.page || 1); }
        if (r.top > vh) break;
      }
      if (!ready.current) return;
      if (best !== curRef.current) setCurrent(best);
      clearTimeout(timer);
      timer = setTimeout(() => {
        save({ page: best });
        try { history.replaceState(null, "", "#p" + best); } catch { /* file:// in some browsers */ }
      }, 250);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(compute); };
    const flush = () => save({ page: curRef.current });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("pagehide", flush); clearTimeout(timer); };
  }, []);

  /* keyboard */
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(curRef.current + 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); goTo(curRef.current - 1); }
      else if (e.key === "Escape") { setDrawer(false); setThemeOpen(false); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [goTo]);

  const changeZoom = (delta: number) => { const z = +Math.max(0.6, Math.min(1.8, uz + delta)).toFixed(2); setUz(z); save({ zoom: z }); };
  const ctx = useMemo(() => ({ goTo, theme, setTheme }), [goTo, theme, setTheme]);
  const submitPage = () => { const n = parseInt(toEn(text), 10); setEditing(false); if (!isNaN(n)) goTo(n, false); };

  return (
    <AppCtx.Provider value={ctx}>
      <header className="toolbar no-print" role="toolbar" aria-label="ابزارهای کتاب">
        <button className="tb-btn" onClick={() => setDrawer(true)} aria-label="فهرست"><Icon name="menu" size={20} /><span className="hide-sm">فهرست</span></button>
        <span className="tb-title">{BOOK_TITLE}</span>
        <div className="tb-mid">
          <button className="tb-btn" onClick={() => goTo(current - 1)} aria-label="صفحه‌ی قبل" disabled={current <= 1}><Icon name="chevR" size={20} /></button>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700, fontSize: 14.5 }}>
            <input className="pg-input" inputMode="numeric" aria-label="شماره‌ی صفحه"
              value={editing ? text : fa(current)}
              onFocus={(e) => { setEditing(true); setText(""); e.target.select(); }}
              onChange={(e) => setText(e.target.value)}
              onBlur={() => setEditing(false)}
              onKeyDown={(e) => { if (e.key === "Enter") { submitPage(); (e.target as HTMLInputElement).blur(); } }} />
            <span>از {fa(TOTAL)}</span>
          </span>
          <button className="tb-btn" onClick={() => goTo(current + 1)} aria-label="صفحه‌ی بعد" disabled={current >= TOTAL}><Icon name="chevL" size={20} /></button>
        </div>
        <button className="tb-btn" onClick={() => setThemeOpen((o) => !o)} aria-label="تم"><Icon name="palette" size={19} /><span className="hide-sm">تم</span></button>
        <button className="tb-btn hide-sm" onClick={() => changeZoom(-0.1)} aria-label="کوچک‌نمایی"><Icon name="zoomOut" size={19} /></button>
        <button className="tb-btn hide-sm" onClick={() => changeZoom(0.1)} aria-label="بزرگ‌نمایی"><Icon name="zoomIn" size={19} /></button>
        <button className="tb-btn primary" onClick={() => window.print()} aria-label="ذخیره PDF"><Icon name="printer" size={19} /><span className="hide-sm">ذخیره PDF</span></button>
        <div className="tb-prog" style={{ width: `${(current / TOTAL) * 100}%` }} />
      </header>

      {themeOpen && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 59 }} onClick={() => setThemeOpen(false)} className="no-print" />
          <div className="pop no-print" role="menu">
            <h4>رنگ و حال‌وهوای کتاب</h4>
            {THEMES.map((t) => (
              <button key={t.k} className={`theme-opt ${theme === t.k ? "on" : ""}`} onClick={() => { setTheme(t.k); setThemeOpen(false); }}>
                <span className="sw"><i style={{ background: t.a, right: 0 }} /><i style={{ background: t.b, left: 0 }} /></span>
                {t.l}
                {theme === t.k && <span style={{ marginRight: "auto", color: "var(--acc)" }}><Icon name="check" size={18} /></span>}
              </button>
            ))}
            <div style={{ fontSize: 12.5, color: "var(--soft)", marginTop: 8, lineHeight: 1.7 }}>در چاپ و PDF، همیشه تم روشن استفاده می‌شود تا جوهر کم‌تر مصرف شود.</div>
            <div className="row" style={{ marginTop: 8, justifyContent: "space-between" }}>
              <span style={{ fontSize: 14, fontWeight: 700 }}>اندازه‌ی صفحه</span>
              <span className="row"><button className="tb-btn" onClick={() => changeZoom(-0.1)}><Icon name="zoomOut" size={17} /></button><b style={{ minWidth: 42, textAlign: "center" }}>{fa(Math.round(uz * 100))}٪</b><button className="tb-btn" onClick={() => changeZoom(0.1)}><Icon name="zoomIn" size={17} /></button></span>
            </div>
          </div>
        </>
      )}

      {drawer && (
        <>
          <div className="drawer-back no-print" onClick={() => setDrawer(false)} />
          <aside className="drawer no-print" aria-label="فهرست کتاب">
            <div className="row" style={{ justifyContent: "space-between", marginBottom: 8 }}>
              <b style={{ fontSize: 20, color: "var(--acc)" }}>{BOOK_TITLE}</b>
              <button className="tb-btn" onClick={() => setDrawer(false)} aria-label="بستن"><Icon name="x" size={18} /></button>
            </div>
            <div className="grid2" style={{ gap: 8 }}>
              <button className="tb-btn primary" onClick={() => goTo(initial.page && initial.page > 1 ? initial.page : current, false)}><Icon name="bookmark" size={16} /> آخرین صفحه</button>
              <button className="tb-btn" onClick={() => goTo(1, false)}>از ابتدا</button>
            </div>
            {PAGES.filter((p) => p.ch === 0 || CHAPTERS.some((c) => c.id === p.id)).map((p) => {
              const ch = CHAPTERS.find((c) => c.id === p.id);
              const n = pageNo(p.id);
              const subs = ch ? PAGES.filter((s) => s.ch === ch.n && s.id !== ch.id) : [];
              return (
                <div key={p.id}>
                  {ch && <div className="dr-ch">فصل {fa(ch.n)}</div>}
                  <button className={`dr-row ${current === n ? "cur" : ""}`} onClick={() => goTo(n, false)} style={ch ? { fontWeight: 800 } : undefined}><span>{ch ? ch.title : p.title}</span><b style={{ color: "var(--acc2)" }}>{fa(n)}</b></button>
                  {subs.map((s) => (
                    <button key={s.id} className={`dr-row ${current === pageNo(s.id) ? "cur" : ""}`} style={{ paddingRight: 26, fontSize: 14 }} onClick={() => goTo(pageNo(s.id), false)}><span>{s.title}</span><b style={{ color: "var(--acc2)" }}>{fa(pageNo(s.id))}</b></button>
                  ))}
                </div>
              );
            })}
          </aside>
        </>
      )}

      {toast && (
        <div className="toast no-print" role="status">
          <Icon name="bookmark" size={20} />
          <span>از همان‌جا که مانده بودید ادامه می‌دهیم: صفحه‌ی {fa(toast)}</span>
          <button onClick={() => { goTo(1, false); setToast(null); }}>از اول</button>
          <button className="x" onClick={() => setToast(null)} aria-label="بستن"><Icon name="x" size={16} /></button>
        </div>
      )}

      <main className="book" style={{ ["--zoom" as string]: zoom }}>
        {PAGES.map((p) => {
          const C = COMPONENTS[p.id];
          return <C key={p.id} />;
        })}
      </main>
    </AppCtx.Provider>
  );
}
