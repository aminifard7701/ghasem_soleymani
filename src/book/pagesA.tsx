import { useContext } from "react";
import { AppCtx, Bars, Callout, Count, Donut, Fig, Icon, Kick, Page, PL, Pull, Stat, Title, d } from "./ui";
import { CHAPTERS, PAGES, fa, pageNo, TOTAL } from "./meta";

/* ============ 1. COVER ============ */
const STARS = [[8, 6], [20, 14], [34, 5], [52, 11], [67, 4], [80, 13], [91, 7], [14, 24], [45, 22], [72, 25], [88, 29], [5, 33]];
export function Cover() {
  return (
    <Page id="cover" variant="cover">
      <div className="hero" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "34mm 16mm 0" }}>
        {STARS.map(([x, y], i) => (
          <span key={i} className="twinkle" style={{ right: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.35}s` }}>
            <Icon name="star" size={8 + (i % 3) * 5} stroke={1.5} />
          </span>
        ))}
        <div className="rv" style={{ ...d(0), display: "flex", alignItems: "center", gap: 12, color: "#f3d98a", fontWeight: 800, fontSize: 19, letterSpacing: 0, marginTop: 6 }}>
          <span style={{ width: 70, height: 2, background: "linear-gradient(90deg,transparent,#f3d98a)" }} />
          <Icon name="camera" size={22} anim="pulse" /> کتاب مستند
          <span style={{ width: 70, height: 2, background: "linear-gradient(270deg,transparent,#f3d98a)" }} />
        </div>
        <h1 className="cover-title gold-text rv" style={{ ...d(2), marginTop: 26 }}>سردار دل‌ها</h1>
        <p className="rv" style={{ ...d(4), textAlign: "center", fontSize: 23, lineHeight: 1.9, maxWidth: 560, color: "rgba(255,255,255,.92)", margin: "8px 0 0", fontWeight: 500 }}>
          روایت یک مستندساز از زندگی، میدان‌ها و میراثِ
          <br /><b style={{ color: "#f3d98a", fontWeight: 900 }}>حاج قاسم سلیمانی</b>
        </p>

        <svg viewBox="0 0 794 560" width="794" style={{ position: "absolute", bottom: 0, right: 0, left: 0 }} aria-hidden="true">
          <defs>
            <radialGradient id="sunG" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#fff3c4" /><stop offset="1" stopColor="#d49a22" /></radialGradient>
            <linearGradient id="m1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".22" /><stop offset="1" stopColor="#ffffff" stopOpacity=".04" /></linearGradient>
            <linearGradient id="m2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity=".28" /><stop offset="1" stopColor="#000" stopOpacity=".6" /></linearGradient>
          </defs>
          <g style={{ transformOrigin: "397px 270px" }} className="a-spin">
            {Array.from({ length: 28 }).map((_, i) => {
              const a = (i / 28) * Math.PI * 2, r1 = 118, r2 = i % 2 ? 160 : 185;
              return <line key={i} x1={397 + Math.cos(a) * r1} y1={270 + Math.sin(a) * r1} x2={397 + Math.cos(a) * r2} y2={270 + Math.sin(a) * r2} stroke="#f3d98a" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />;
            })}
          </g>
          <circle cx="397" cy="270" r="98" fill="url(#sunG)" />
          <circle cx="397" cy="270" r="98" fill="none" stroke="#fff3c4" strokeOpacity=".6" strokeWidth="3" />
          <g className="a-pulse" style={{ transformOrigin: "397px 272px" }}>
            <g transform="translate(367,242) scale(2.5)" fill="#fff" stroke="#8a5a0b" strokeWidth=".8">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </g>
          </g>
          <path d="M0 400 L110 300 L210 360 L330 250 L450 350 L560 280 L680 360 L794 300 L794 560 L0 560Z" fill="url(#m1)" />
          <path d="M0 450 L130 370 L260 430 L380 340 L500 430 L640 360 L794 440 L794 560 L0 560Z" fill="url(#m2)" opacity=".75" />
          <path d="M0 500 L150 440 L300 490 L440 430 L600 490 L720 450 L794 480 L794 560 L0 560Z" fill="#000" opacity=".5" />
          <path className="flowline" d="M30 520 C 200 500, 330 530, 480 508 S 700 500, 770 515" fill="none" stroke="#7fe0ff" strokeOpacity=".75" strokeWidth="3" strokeLinecap="round" />
          {[110, 260, 410, 560, 700].map((x, i) => <circle key={i} cx={x} cy={514 - (i % 2) * 6} r="5" fill="#fff3c4" className="twinkle" style={{ animationDelay: `${i * 0.4}s` }} />)}
        </svg>

        <div className="rv" style={{ ...d(6), position: "absolute", bottom: "27mm", display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          {["متن و روایت", "نمودار و جدول", "اینفوگرافیک", "واژه‌نامه"].map((t) => (
            <span key={t} style={{ padding: "5px 15px", borderRadius: 99, background: "rgba(0,0,0,.35)", border: "1px solid rgba(255,255,255,.3)", fontSize: 15, fontWeight: 700 }}>{t}</span>
          ))}
        </div>
      </div>
    </Page>
  );
}

/* ============ 2. GUIDE ============ */
const THEMES = [["light", "روشن", "#fffdf8", "#0f6b57"], ["dark", "تاریک", "#141a22", "#3fd0a2"], ["sepia", "کاغذی", "#f4e8cf", "#8a4b1f"], ["ocean", "شب‌آبی", "#0e1a33", "#6fb0ff"], ["forest", "سبز", "#f0f5e8", "#3b6b27"]];
export function Guide() {
  const { setTheme, theme } = useContext(AppCtx);
  const feats = [
    ["bookmark", "ادامه از همان‌جا", "هر جای کتاب که بمانید، دفعه‌ی بعد دقیقاً همان صفحه باز می‌شود؛ حتی اگر مرورگر را ببندید."],
    ["palette", "پنج تم", "روشن، تاریک، کاغذی، شب‌آبی و سبز. از دکمه‌ی بالای صفحه عوض کنید؛ انتخابتان هم یادآوری می‌شود."],
    ["globe", "بدون اینترنت", "همه‌چیز در همین یک فایل است: متن، قلم، تصویر و انیمیشن. یک‌بار باز کنید، همیشه باز می‌شود."],
    ["printer", "ذخیره‌ی PDF", "قطع A4 است. دکمه‌ی «ذخیره PDF» را بزنید و در پنجره‌ی چاپ گزینه‌ی «ذخیره به‌صورت PDF» را انتخاب کنید."],
    ["menu", "فهرست و جست‌وجو", "از منوی بالا به هر فصل بپرید یا شماره‌ی صفحه را بنویسید. کلیدهای ← و → هم ورق می‌زنند."],
    ["zoomIn", "اندازه‌ی نمایش", "با دکمه‌های بزرگ‌نمایی، صفحه را به اندازه‌ی چشم‌هایتان تنظیم کنید."],
  ];
  return (
    <Page id="guide">
      <Kick><Icon name="book" size={18} /> پیش از ورق زدن</Kick>
      <Title>راهنمای خواندن این کتاب</Title>
      <p className="lead rv" style={d(2)}>این کتاب فقط برای خواندن نیست؛ برای «تماشا» هم هست. هر صفحه کمی تکان می‌خورد، عددها می‌شمارند و نمودارها جان می‌گیرند. چند نکته که کار شما را راحت‌تر می‌کند:</p>
      <div className="grid2">
        {feats.map(([ic, t, tx], i) => (
          <div className="card rv" style={d(3 + i)} key={t}>
            <div className="row" style={{ marginBottom: 4 }}>
              <span className="callout" style={{ padding: 0, border: 0, background: "none" }}><span className="ci" style={{ width: 38, height: 38 }}><Icon name={ic} size={20} anim="pulse" /></span></span>
              <b style={{ fontSize: 17 }}>{t}</b>
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.8, margin: 0, textAlign: "right" }}>{tx}</p>
          </div>
        ))}
      </div>
      <div className="fig rv no-print-hide" style={d(9)}>
        <div className="fig-cap"><Icon name="palette" size={16} /> همین حالا یک تم انتخاب کنید</div>
        <div className="chips">
          {THEMES.map(([k, l, bg, ac]) => (
            <button key={k} onClick={() => setTheme(k)} className="chip" style={{ cursor: "pointer", outline: theme === k ? `3px solid ${ac}` : "none" }}>
              <span style={{ width: 22, height: 22, borderRadius: "50%", background: `linear-gradient(90deg, ${bg} 50%, ${ac} 50%)`, border: "1px solid rgba(128,128,128,.5)" }} />{l}
            </button>
          ))}
        </div>
      </div>
      <div className="grid4 rv" style={d(10)}>
        {[["bulb", "نکته‌ی کلیدی", "key"], ["chat", "به زبان خودمانی", "casual"], ["camera", "پشت دوربین", "behind"], ["chart", "نمودار و جدول", "key"]].map(([ic, t, k]) => (
          <div key={t} className={`callout ${k}`} style={{ flexDirection: "column", alignItems: "center", textAlign: "center", padding: "10px 6px", borderRight: undefined, borderTop: "5px solid var(--acc)", gap: 6 }}>
            <div className="ci" style={{ width: 36, height: 36 }}><Icon name={ic} size={18} /></div>
            <div className="ct" style={{ margin: 0, fontSize: 14 }}>{t}</div>
          </div>
        ))}
      </div>
      <div className="card rv" style={{ ...d(11), display: "flex", gap: 14, alignItems: "center", justifyContent: "space-between", fontSize: 14.5 }}>
        <span><b>قطع:</b> A4 عمودی</span><span><b>زبان:</b> فارسی (راست‌چین)</span><span><b>صفحه‌ها:</b> {fa(TOTAL)}</span><span><b>نوع:</b> مستند روایی</span>
      </div>
    </Page>
  );
}

/* ============ 3. TOC ============ */
function TocBlock({ n }: { n: number }) {
  const ch = CHAPTERS.find((c) => c.n === n)!;
  const subs = PAGES.filter((p) => p.ch === n && p.id !== ch.id);
  return (
    <div className="rv" style={d(n)}>
      <PL id={ch.id} className="toc-row toc-ch"><Icon name={ch.icon} size={18} /><span>فصل {fa(n)}: {ch.title}</span><span className="dots" /><span className="pn">{fa(pageNo(ch.id))}</span></PL>
      {subs.map((s) => (
        <PL key={s.id} id={s.id} className="toc-row" ><span style={{ paddingRight: 24, fontSize: 14.5 }}>{s.title}</span><span className="dots" /><span className="pn">{fa(pageNo(s.id))}</span></PL>
      ))}
    </div>
  );
}
function Plain({ id, label }: { id: string; label: string; i?: number }) {
  return <PL id={id} className="toc-row toc-ch"><span style={{ color: "var(--ink)" }}>{label}</span><span className="dots" /><span className="pn">{fa(pageNo(id))}</span></PL>;
}
export function Toc() {
  return (
    <Page id="toc">
      <Kick><Icon name="menu" size={18} /> نقشه‌ی راه</Kick>
      <Title>فهرست مطالب</Title>
      <div className="grid2" style={{ gap: 22, alignItems: "start" }}>
        <div style={{ display: "grid", gap: 6 }}>
          <div className="rv" style={d(1)}>
            <div className="toc-ch" style={{ color: "var(--acc3)" }}><Icon name="eye" size={18} /> آغاز</div>
            {["preface", "pact", "glance", "lifechart"].map((id, i) => <Plain key={id} id={id} i={i} label={PAGES.find((p) => p.id === id)!.title} />)}
          </div>
          <TocBlock n={1} /><TocBlock n={2} /><TocBlock n={3} />
        </div>
        <div style={{ display: "grid", gap: 6 }}>
          <TocBlock n={4} /><TocBlock n={5} /><TocBlock n={6} /><TocBlock n={7} /><TocBlock n={8} />
          <div className="rv" style={d(9)}>
            <div className="toc-ch" style={{ color: "var(--acc3)" }}><Icon name="check" size={18} /> پایان‌بندی</div>
            {["keys", "time1", "who", "gloss1", "epilogue"].map((id, i) => <Plain key={id} id={id} i={i} label={id === "time1" ? "تقویم زندگی" : id === "gloss1" ? "واژه‌نامه" : PAGES.find((p) => p.id === id)!.title} />)}
          </div>
        </div>
      </div>
    </Page>
  );
}

/* ============ 4. VISUALS INDEX ============ */
export function Visuals() {
  const groups: { t: string; ic: string; items: [string, string][] }[] = [
    { t: "اینفوگرافیک", ic: "layers", items: [["glance", "شناسنامه‌ی حاج قاسم"], ["c1a", "قنات؛ از کوه تا کشتزار"], ["c1b", "پله‌های کار"], ["c2c", "مسیر مرز شرقی"], ["c3a", "ساختار نیروهای سپاه"], ["c5", "پیاده‌روی اربعین"], ["c6a", "صحنه‌ی آخرین سفر"], ["c7a", "مسیر بدرقه"], ["c7b", "پنج سفارش وصیت‌نامه"]] },
    { t: "نمودار", ic: "chart", items: [["lifechart", "دایره‌ی ۶۲ سال و خط زمان زندگی"], ["c3a", "میله‌ای: سال‌های فرماندهی"], ["c4e", "شمارش معکوس وعده‌ی سه‌ماهه"], ["c4f", "محور زمانی ۲۰۱۳ تا ۲۰۱۷"], ["c6c", "مسیر موشک‌ها و آمار شب ۱۸ دی"]] },
    { t: "جدول", ic: "scroll", items: [["c2b", "عملیات‌های جنگ"], ["c4c", "چهار شهر عراق"], ["c5b", "درجه‌ها و نشان‌ها"], ["c7c", "مستندها و کتاب‌ها"], ["c8", "ستایش‌ها و نقدها"]] },
    { t: "الگوریتم و گردش‌کار", ic: "route", items: [["c2a", "الگوریتم رشد یک یگان"], ["c4b", "زنجیره‌ی دیدار تا حشد"], ["c3d", "روش کار حاج قاسم"]] },
    { t: "خط زمانی", ic: "clock", items: [["c1c", "از انقلاب تا فرماندهی"], ["c6a", "روزهای ترور"], ["time1", "تقویم کامل زندگی"]] },
  ];
  return (
    <Page id="visuals">
      <Kick><Icon name="chart" size={18} /> کتاب را با چشم بخوانید</Kick>
      <Title>فهرست تصویری</Title>
      <p className="lead rv" style={d(2)}>اگر بیشتر اهل دیدن هستید تا خواندن، از همین‌جا شروع کنید. همه‌ی نمودارها، جدول‌ها و الگوریتم‌ها یک‌جا جمع شده‌اند.</p>
      <div style={{ display: "grid", gap: 10 }}>
        {groups.map((g, gi) => (
          <div className="card rv" style={d(3 + gi)} key={g.t}>
            <div className="row" style={{ marginBottom: 4, color: "var(--acc)", fontWeight: 900, fontSize: 17 }}><Icon name={g.ic} size={20} anim="bob" /> {g.t}</div>
            <div className="chips">
              {g.items.map(([id, label]) => (
                <PL key={id + label} id={id} className="chip"><span>{label}</span><b style={{ color: "var(--acc2)" }}>ص {fa(pageNo(id))}</b></PL>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}

/* ============ 5. PREFACE ============ */
export function Preface() {
  return (
    <Page id="preface">
      <Kick><Icon name="eye" size={18} /> مقدمه</Kick>
      <Title>پیش از آن‌که <em>دوربین</em> روشن شود</Title>
      <p className="lead rv" style={d(2)}>همیشه فکر می‌کردم کار مستندساز این است که دوربین را روشن کند و بگذارد واقعیت از جلوی لنز رد شود. ولی بعضی قصه‌ها را نمی‌شود فقط تماشا کرد؛ باید دنبالشان راه افتاد.</p>
      <p className="rv" style={d(3)}>این قصه، قصه‌ی مردی است که از روستایی در دامنه‌ی کوه‌های کرمان شروع کرد؛ از کارگاه ساختمانی و اداره‌ی آب گذشت، به جبهه رسید، بیست‌ودو سال فرماندهی نیرویی را بر عهده داشت که کمتر کسی اسمش را بلند می‌گفت، و آخرین شبش را در جاده‌ی فرودگاه بغداد پشت سر گذاشت.</p>
      <p className="rv" style={d(4)}>اسمش را همه می‌دانند: <b>حاج قاسم</b>. اما این‌که دقیقاً از کجا آمد، چه کرد و چرا بعد از رفتنش میلیون‌ها نفر به خیابان‌ها ریختند، لابه‌لای خبر و تحلیل و شایعه گم شده. من این کتاب را مثل یک فیلم مستند نوشته‌ام: صحنه‌به‌صحنه، با زبان ساده و تا جای ممکن خودمانی.</p>
      <h3 className="sub rv" style={d(5)}><Icon name="route" size={20} /> سه راه برای خواندن</h3>
      <div className="grid3">
        {[["clock", "پنج‌دقیقه‌ای", "فقط «ده نکته‌ی کلیدی» را بخوانید.", "keys", "صفحه"], ["chart", "بیست‌دقیقه‌ای", "با فهرست تصویری، سراغ نمودارها و جدول‌ها بروید.", "visuals", "صفحه"], ["book", "کامل", "از فصل اول شروع کنید و تا آخر بیایید.", "c1", "صفحه"]].map(([ic, t, tx, id], i) => (
          <PL key={t} id={id} className="card rv" >
            <div style={d(6 + i)} className="center">
              <div className="callout" style={{ padding: 0, border: 0, background: "none", justifyContent: "center" }}><div className="ci" style={{ width: 46, height: 46, borderRadius: "50%" }}><Icon name={ic} size={24} anim="float" /></div></div>
              <b style={{ fontSize: 17, display: "block", margin: "6px 0 2px" }}>{t}</b>
              <span style={{ fontSize: 14.5, lineHeight: 1.7, display: "block", color: "var(--soft)" }}>{tx}</span>
              <b style={{ color: "var(--acc2)", fontSize: 14 }}>صفحه‌ی {fa(pageNo(id))}</b>
            </div>
          </PL>
        ))}
      </div>
      <Callout kind="behind" i={9} title="یک قول">در این کتاب خبری از امتحان و پرسش‌نامه نیست. این کتاب برای همه‌ی ماست، نه فقط دانش‌آموز و دانشجو. بخوانید، نگاه کنید، قضاوت با خودتان.</Callout>
      <Callout kind="casual" i={10}>اگر جایی از کتاب واژه‌ای برایتان غریبه بود، آخر کتاب یک «واژه‌نامه» دارد. اسم‌ها و آدم‌ها هم در بخش «چه کسی کیست؟» توضیح داده شده‌اند.</Callout>
    </Page>
  );
}

/* ============ 6. PACT ============ */
export function Pact() {
  const rules = [
    ["check", "هر ماجرا یک‌بار", "وقتی چند گزارش یک رویداد را تعریف کرده بودند، همه را در یک روایت جمع کردیم؛ تکرار نداریم."],
    ["link", "همسایه‌ها کنار هم", "موضوع‌های مرتبط پشت سر هم آمده‌اند؛ مثلاً افغانستان، لبنان و فلسطین در یک فصل‌اند."],
    ["calendar", "تاریخ‌ها", "تاریخ‌ها شمسی است. جایی که لازم بود، سال میلادی را هم کنارش گذاشتیم."],
    ["info", "وقتی منابع اختلاف دارند", "با عبارت «به گفته‌ی…» مشخص کرده‌ایم. مثلاً عدد حاضران در تشییع، ادعای سخنگوی سپاه است."],
    ["scroll", "روایت، نه حکم", "نقش ما نشان دادن است. نگاه‌های مخالف و موافق را در فصل هشتم کنار هم گذاشته‌ایم."],
  ];
  return (
    <Page id="pact">
      <Kick><Icon name="link" size={18} /> قاعده‌های بازی</Kick>
      <Title>قرارمان با شما</Title>
      <p className="lead rv" style={d(2)}>قبل از شروع، پنج قول می‌دهیم تا بدانید با چه کتابی طرفید:</p>
      <div style={{ display: "grid", gap: 9 }}>
        {rules.map(([ic, t, tx], i) => (
          <div className="card rv row" style={{ ...d(3 + i), alignItems: "flex-start", gap: 12 }} key={t}>
            <div className="callout" style={{ padding: 0, border: 0, background: "none" }}><div className="ci" style={{ width: 42, height: 42, borderRadius: "50%" }}><Icon name={ic} size={21} anim="pulse" /></div></div>
            <div><b style={{ fontSize: 17, color: "var(--acc)" }}>{fa(i + 1)}. {t}</b><p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.8, textAlign: "right" }}>{tx}</p></div>
          </div>
        ))}
      </div>
      <h3 className="sub rv" style={d(9)}><Icon name="target" size={20} /> سه پرسشی که کتاب دنبالشان می‌رود</h3>
      <div className="grid3">
        {[["users", "او که بود؟", "فصل ۱ و ۲", "c1"], ["compass", "چه کرد؟", "فصل ۳ تا ۵", "c3"], ["heart", "چرا هنوز؟", "فصل ۶ تا ۸", "c6"]].map(([ic, q, r, id], i) => (
          <PL key={q} id={id} className="stat rv"><div style={d(10 + i)}>
            <div className="si"><Icon name={ic} size={26} anim="bob" /></div>
            <div className="sv" style={{ fontSize: 24 }}>{q}</div>
            <div className="sl">{r} · ص {fa(pageNo(id))}</div>
          </div></PL>
        ))}
      </div>
    </Page>
  );
}

/* ============ 7. GLANCE ============ */
export function Glance() {
  const rows: [string, string, string][] = [
    ["user", "نام", "قاسم سلیمانی؛ مشهور به «حاج قاسم»"],
    ["calendar", "زادروز", "۲۰ اسفند ۱۳۳۵"],
    ["pin", "زادگاه", "قنات‌ملک، رابر، کرمان"],
    ["home", "خانواده", "پدر: حسن · مادر: فاطمه · چند فرزند"],
    ["flag", "یگان‌ها", "لشکر ۴۱ ثارالله ← نیروی قدس"],
    ["medal", "درجه", "سرلشکر (۱۳۸۹) ← سپهبد (پس از شهادت)"],
    ["star", "نشان", "ذوالفقار (۱۳۹۷)"],
    ["clock", "شهادت", "۱۳ دی ۱۳۹۸، بغداد"],
    ["landmark", "آرامگاه", "گلزار شهدای کرمان"],
    ["heart", "لقب‌ها", "سردار دل‌ها، مرد میدان، شهید القدس"],
  ];
  return (
    <Page id="glance">
      <Kick><Icon name="users" size={18} /> کارت شناسایی</Kick>
      <Title>شناسنامه‌ی حاج قاسم <em>در یک نگاه</em></Title>
      <div className="grid2" style={{ gap: 10 }}>
        {rows.map(([ic, l, v], i) => (
          <div className="card rv row" style={{ ...d(2 + i * 0.5), padding: "9px 12px", alignItems: "flex-start" }} key={l}>
            <span style={{ color: "var(--acc2)", marginTop: 4 }}><Icon name={ic === "user" ? "users" : ic} size={22} anim={i % 2 ? "bob" : "float"} /></span>
            <div><div style={{ fontSize: 13.5, color: "var(--soft)", fontWeight: 700 }}>{l}</div><div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.65 }}>{v}</div></div>
          </div>
        ))}
      </div>
      <h3 className="sub rv" style={d(8)}><Icon name="chart" size={20} /> عدد و رقم</h3>
      <div className="grid4">
        <Stat to={62} label="سال عمر" icon="clock" i={9} />
        <Stat to={40} label="سال در سپاه (۱۳۵۸ تا ۱۳۹۸)" icon="shield" i={10} />
        <Stat to={22} label="سال فرماندهی نیروی قدس" icon="compass" i={11} />
        <Stat to={41} label="شماره‌ی لشکر او در جنگ" icon="flag" i={12} />
      </div>
      <div className="grid2">
        <Callout kind="casual" i={13} title="چرا «حاج قاسم»؟">«حاج» در فارسی خودمانی پیشوند احترام است؛ مثل وقتی کسی را «حاجی» صدا می‌زنید. مردم او را این‌قدر صمیمی صدا می‌کردند که اسم کامل کم‌تر روی زبان‌ها آمد.</Callout>
        <Callout i={14} title="چرا «سردار»؟">«سردار» در فارسی یعنی فرمانده‌ی بلندپایه. بعد از شهادت، لقب «سردار دل‌ها» در میان مردم رایج شد.</Callout>
      </div>
      <div className="card rv row" style={{ ...d(15), justifyContent: "center", gap: 18, fontSize: 15.5 }}>
        <Icon name="users" size={26} anim="pulse" />
        <span>به گفته‌ی سخنگوی سپاه، حدود <b style={{ color: "var(--acc)", fontSize: 20 }}><Count to={25} /> میلیون</b> نفر در مراسم بدرقه‌اش شرکت کردند.</span>
      </div>
    </Page>
  );
}

/* ============ 8. LIFE CHART ============ */
export function LifeChart() {
  const phases = [
    { l: "روستا، کار و انقلاب (۱۳۳۵–۱۳۵۸)", v: 22, c: "#c8962b" },
    { l: "جنگ و فرماندهی لشکر ۴۱ (۱۳۵۸–۱۳۶۷)", v: 9, c: "#b6452c" },
    { l: "مرزبان شرق (۱۳۶۷–۱۳۷۶)", v: 9, c: "#3b82a0" },
    { l: "فرمانده نیروی قدس (۱۳۷۶–۱۳۹۸)", v: 22, c: "#0f8a6c" },
  ];
  return (
    <Page id="lifechart">
      <Kick><Icon name="chart" size={18} /> نمودار</Kick>
      <Title>۶۲ سال، <em>چهار مرحله</em></Title>
      <p className="lead rv" style={d(2)}>اگر عمر او را مثل یک کیک برش بزنیم، چهار تکه‌ی تقریباً مساوی و نامساوی می‌شود. نگاه کنید که هر مرحله چه سهمی داشته است.</p>
      <div className="grid2" style={{ alignItems: "center", gridTemplateColumns: "250px 1fr" }}>
        <div style={{ color: "var(--ink)", display: "grid", placeItems: "center" }}><Donut data={phases} center="۶۲" sub="سال، حدوداً" size={240} /></div>
        <div style={{ display: "grid", gap: 8 }}>
          {phases.map((p, i) => (
            <div key={p.l} className="rv row" style={{ ...d(3 + i), alignItems: "flex-start" }}>
              <span style={{ width: 16, height: 16, borderRadius: 5, background: p.c, marginTop: 7, flex: "none" }} />
              <div style={{ fontSize: 15.5, lineHeight: 1.7 }}><b>{p.l}</b><br /><span style={{ color: "var(--soft)" }}>حدود {fa(p.v)} سال</span></div>
            </div>
          ))}
        </div>
      </div>
      <Fig cap="خط زمان زندگی (هر مربع یک سال)" tag="نمودار ۲" i={7}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 3, direction: "rtl" }}>
          {Array.from({ length: 62 }).map((_, i) => {
            const c = i < 22 ? phases[0].c : i < 31 ? phases[1].c : i < 40 ? phases[2].c : phases[3].c;
            return <span key={i} className="rv" style={{ ...d(0), animationDelay: `${i * 0.025}s`, width: 22, height: 22, borderRadius: 5, background: c, display: "inline-block" }} />;
          })}
        </div>
        <div className="row" style={{ justifyContent: "space-between", fontSize: 13.5, color: "var(--soft)", marginTop: 6 }}><span>۱۳۳۵ (تولد)</span><span>۱۳۵۸ (سپاه)</span><span>۱۳۷۶ (قدس)</span><span>۱۳۹۸</span></div>
      </Fig>
      <Bars data={[{ l: "پیش از سپاه", v: 22, c: "#c8962b", c2: "#e8c76a" }, { l: "در جنگ و مرز", v: 18, c: "#b6452c", c2: "#e58a6e" }, { l: "در نیروی قدس", v: 22, c: "#0f8a6c", c2: "#5fd1b0" }]} max={24} unit=" سال" />
      <Pull i={9} by="جمع‌بندی مستندساز">از ۶۲ سال عمر، ۴۰ سال را در یونیفرم سپاه گذراند؛ و ۲۲ سالش را در فرماندهی‌ای که روزش شب نداشت.</Pull>
    </Page>
  );
}
