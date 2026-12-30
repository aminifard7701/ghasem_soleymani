import { useContext } from "react";
import { AppCtx, Icon, Kick, Page, PL, Pull, Timeline, Title, d } from "./ui";
import { fa, pageNo, TOTAL } from "./meta";

/* ============ KEYS ============ */
export const Keys = () => {
  const keys: [string, string, string, string][] = [
    ["mountain", "روستازاده‌ای از قنات‌ملک", "از خانواده‌ای طایفه‌ای در رابر کرمان؛ از نوجوانی کار کرد: بنایی و اداره‌ی آب.", "c1a"],
    ["shield", "بدون سابقه‌ی نظامی وارد سپاه شد", "۱۳۵۸ به سپاه پیوست و با عملکردش مربی شد؛ از گردان تا لشکر پیش رفت.", "c2a"],
    ["flag", "فرمانده‌ی لشکر خط‌شکن", "لشکر ۴۱ ثارالله را ۱۵ سال فرماندهی کرد و در بزرگ‌ترین عملیات‌های جنگ بود.", "c2b"],
    ["map", "مرزبان شرق", "پس از جنگ با قاچاقچیان مسلح مرز شرقی جنگید و راه‌ها را امن کرد.", "c2c"],
    ["compass", "۲۲ سال فرماندهی نیروی قدس", "از ۱۳۷۶ تا ۱۳۹۸؛ در افغانستان، لبنان، فلسطین، عراق و سوریه حاضر بود.", "c3a"],
    ["route", "روش او: حضور، اعتماد، نیروی محلی", "به‌جای فرماندهی از دور، به میدان می‌رفت و نیروهای بومی را سازمان می‌داد.", "c3d"],
    ["flame", "بوکمال و وعده‌ی سه‌ماهه", "۳۰ شهریور ۱۳۹۶ وعده داد و ۳۰ آبان پایان سیطره‌ی داعش را اعلام کرد.", "c4e"],
    ["medal", "نخستین ذوالفقار پس از انقلاب", "اسفند ۱۳۹۷ عالی‌ترین نشان نظامی را گرفت؛ بعد از شهادت سپهبد شد.", "c5b"],
    ["clock", "۱۳ دی ۱۳۹۸", "در حمله‌ی پهپادی آمریکا نزدیک فرودگاه بغداد شهید شد؛ پنج روز بعد پاسخ موشکی داده شد.", "c6a"],
    ["heart", "ماندگاری و نگاه‌های متفاوت", "روز جهانی مقاومت، مستند و کتاب؛ در کنار انتقادهایی که باید شنید.", "c8"],
  ];
  return (
    <Page id="keys">
      <Kick><Icon name="bulb" size={18} /> اگر فقط پنج دقیقه وقت دارید</Kick>
      <Title>ده نکته‌ی <em>کلیدی</em></Title>
      <div className="grid2" style={{ gap: 9 }}>
        {keys.map(([ic, t, tx, id], i) => (
          <PL id={id} key={t} className="card rv" >
            <div style={{ ...d(2 + i * 0.6), display: "flex", gap: 10, alignItems: "flex-start" }}>
              <div style={{ flex: "none", width: 44, height: 44, borderRadius: 14, background: "var(--acc)", color: "#fff", display: "grid", placeItems: "center", position: "relative" }}>
                <Icon name={ic} size={22} anim={i % 2 ? "bob" : "float"} />
                <span style={{ position: "absolute", top: -9, right: -9, width: 24, height: 24, borderRadius: "50%", background: "var(--acc2)", fontSize: 13, fontWeight: 900, display: "grid", placeItems: "center", border: "2px solid var(--paper)" }}>{fa(i + 1)}</span>
              </div>
              <div><b style={{ fontSize: 16, color: "var(--acc)", lineHeight: 1.5, display: "block" }}>{t}</b><span style={{ fontSize: 14.5, lineHeight: 1.75, display: "block" }}>{tx}</span><span style={{ fontSize: 12.5, color: "var(--acc2)", fontWeight: 800 }}>صفحه‌ی {fa(pageNo(id))}</span></div>
            </div>
          </PL>
        ))}
      </div>
      <Pull i={8} by="خلاصه‌ی خلاصه‌ها">از دامنه‌ی یک کوه تا قلب میلیون‌ها نفر؛ و البته، با نقدهایی که باید شنید.</Pull>
    </Page>
  );
};

/* ============ TIMELINES ============ */
export const Time1 = () => (
  <Page id="time1">
    <Kick><Icon name="calendar" size={18} /> تقویم زندگی · بخش اول</Kick>
    <Title>از قنات‌ملک <em>تا فرماندهی قدس</em></Title>
    <Timeline flat i0={1} items={[
      { when: "۲۰ اسفند ۱۳۳۵", title: "تولد", text: "قنات‌ملک، رابر، کرمان" },
      { when: "حدود ۱۳۴۷", title: "ترک روستا برای کار", text: "کار بنایی در شهر کرمان" },
      { when: "حدود ۱۳۵۳", title: "اداره‌ی آب کرمان", text: "هجده‌سالگی؛ کارمند یا پیمانکار آب" },
      { when: "۱۳۵۶–۱۳۵۷", title: "آشنایی با نهضت", text: "حضور در راهپیمایی‌ها و اعتصاب‌های کرمان" },
      { when: "۱۳۵۸", title: "پیوستن به سپاه", text: "مربی پادگان؛ مأموریت مهاباد" },
      { when: "۱۳۵۹", title: "آغاز جنگ", text: "تشکیل گردان رزمی کرمان" },
      { when: "۱۳۶۰", title: "فرمانده لشکر ۴۱ ثارالله", text: "زخمی در طریق‌القدس و بستان؛ نخستین سوءقصد" },
      { when: "۱۳۶۱", title: "ارتقای یگان", text: "فتح‌المبین، رمضان و تشکیل رسمی لشکر" },
      { when: "۱۳۶۴", title: "والفجر ۸" },
      { when: "۱۳۶۵", title: "کربلای ۴ و ۵" },
      { when: "۱۳۶۷", title: "پایان جنگ؛ مرزبانی شرق", text: "نبرد با گروه‌های مسلح و قاچاقچیان" },
      { when: "۱۳۷۶", title: "فرمانده نیروی قدس", text: "هم‌زمان با اوج‌گیری طالبان" },
    ]} />
  </Page>
);

export const Time2 = () => (
  <Page id="time2">
    <Kick><Icon name="calendar" size={18} /> تقویم زندگی · بخش دوم</Kick>
    <Title>از افغانستان <em>تا گلزار کرمان</em></Title>
    <Timeline flat i0={1} items={[
      { when: "۱۳۷۷", title: "بحران طالبان", text: "کاهش تنش بدون جنگ مستقیم" },
      { when: "۱۳۸۰", title: "گفت‌وگوهای ژنو", text: "پس از ۱۱ سپتامبر، درباره‌ی دشمن مشترک" },
      { when: "۱۳۸۵", title: "جنگ ۳۳ روزه‌ی لبنان", text: "حضور در اتاق فرماندهی حزب‌الله" },
      { when: "۱۳۸۷", title: "جنگ ۲۲ روزه‌ی غزه" },
      { when: "بهمن ۱۳۸۹", title: "درجه‌ی سرلشکری" },
      { when: "۱۳۹۰", title: "اعزام مدافعان حرم به سوریه", text: "فاطمیون و زینبیون" },
      { when: "۱۳۹۳", title: "سقوط موصل، دیدار با مرجع و فتوا", text: "آمرلی، بلد، اربیل؛ تکریت در ۱۳۹۴" },
      { when: "۳۰ آبان ۱۳۹۶", title: "اعلام پایان سیطره‌ی داعش", text: "بوکمال آزاد شد" },
      { when: "۱۹ اسفند ۱۳۹۷", title: "نشان ذوالفقار", text: "نخستین دریافت‌کننده پس از انقلاب" },
      { when: "۱۳ دی ۱۳۹۸", title: "شهادت در بغداد", text: "۱۴ تا ۱۸ دی بدرقه؛ ۱۸ دی پاسخ موشکی" },
      { when: "۲۴ بهمن ۱۳۹۸", title: "چهلم و قرائت وصیت‌نامه" },
      { when: "۱۳ دی ۱۴۰۲", title: "حمله‌ی تروریستی کرمان", text: "در مسیر گلزار شهدا؛ ده‌ها قربانی" },
    ]} />
  </Page>
);

/* ============ WHO ============ */
export const Who = () => {
  const people: [string, string, string][] = [
    ["ابومهدی المهندس", "معاون فرمانده‌ی حشد الشعبی", "هم‌خودرو و هم‌سفر او در آخرین روز؛ در همان حمله شهید شد."],
    ["احمد وحیدی", "نخستین فرمانده‌ی نیروی قدس", "پیش از سلیمانی، تا ۱۳۷۶."],
    ["اسماعیل قاآنی", "فرمانده‌ی بعدی نیروی قدس", "وصیت‌نامه را در چهلم قرائت کرد."],
    ["احمدشاه مسعود", "فرمانده‌ی مجاهدین افغان", "در جنگ با طالبان با او همکاری شد."],
    ["سید حسن نصرالله", "دبیرکل وقت حزب‌الله لبنان", "از همپیمانان نزدیک او در لبنان."],
    ["عماد مغنیه", "فرمانده‌ی حزب‌الله", "از طراحان عملیات‌ها در کنار او نقل شده است."],
    ["آیت‌الله سیستانی", "مرجع تقلید عراق", "فتوای جهاد کفایی علیه داعش را صادر کرد."],
    ["حیدر العبادی", "نخست‌وزیر وقت عراق", "او را از اصلی‌ترین متحدان عراق در نبرد با داعش خواند."],
    ["محسن رضایی", "فرمانده‌ی وقت سپاه", "حکم فرماندهی لشکر ۴۱ را داد."],
    ["حسن باقری", "فرمانده‌ی سپاه در جنگ", "یگان او را به سطح تیپ ارتقا داد."],
    ["سید رضا کامیاب", "مبلغ مشهدی", "او را با نهضت و بعدها با رهبر آشنا کرد؛ ۱۳۶۰ ترور شد."],
    ["اسماعیل هنیه", "رئیس وقت دفتر سیاسی حماس", "در تشییع تهران او را «شهید القدس» نامید."],
  ];
  return (
    <Page id="who">
      <Kick><Icon name="users" size={18} /> بازیگران قصه</Kick>
      <Title>چه کسی <em>کیست؟</em></Title>
      <p className="lead rv" style={d(2)}>در طول کتاب با اسم‌های زیادی روبه‌رو شدید. این‌ها دوازده نفری هستند که بیشتر از همه تکرار شدند.</p>
      <div className="grid2" style={{ gap: 9 }}>
        {people.map(([n, r, t], i) => (
          <div className="card rv row" style={{ ...d(3 + i * 0.4), alignItems: "flex-start", gap: 11, padding: "9px 12px" }} key={n}>
            <div style={{ flex: "none", width: 42, height: 42, borderRadius: "50%", background: ["var(--acc)", "var(--acc2)", "var(--acc3)"][i % 3], color: "#fff", display: "grid", placeItems: "center", fontWeight: 900, fontSize: 19 }}>{n[0] === "آ" ? "آ" : n[0]}</div>
            <div><b style={{ fontSize: 16 }}>{n}</b><div style={{ fontSize: 13.5, color: "var(--acc)", fontWeight: 800 }}>{r}</div><div style={{ fontSize: 14, lineHeight: 1.7, color: "var(--soft)" }}>{t}</div></div>
          </div>
        ))}
      </div>
    </Page>
  );
};

/* ============ GLOSSARY ============ */
const G1: [string, string, string][] = [
  ["ائتلاف شمال", "اتحاد گروه‌های افغان که در شمال افغانستان با طالبان می‌جنگیدند.", "c3b"],
  ["اربعین", "چهلمین روز شهادت امام حسین (ع)؛ پیاده‌روی میلیونی به کربلا.", "c5"],
  ["پهپاد", "هواپیمای بدون سرنشین که از راه دور هدایت می‌شود.", "c6a"],
  ["پیشمرگه", "نیروی مسلح اقلیم کردستان عراق. یعنی «پیشِ مرگ می‌رود».", "c4c"],
  ["تکفیری", "کسی که مسلمانانِ دیگر را کافر می‌داند و کشتنشان را روا می‌شمارد.", "c4a"],
  ["جنگ نامتقارن", "نبرد میان دو طرف با قدرت بسیار نابرابر؛ ضعیف‌تر از روش‌های غیرمعمول کمک می‌گیرد.", "c5c"],
  ["جهاد کفایی", "وظیفه‌ای که اگر عده‌ی کافی انجام دهند، از دوش بقیه برداشته می‌شود.", "c4b"],
  ["حاج", "لقب احترام برای کسی که به حج رفته؛ در محاوره‌ی خودمانی، پیشوند مهربانی و صمیمیت.", "glance"],
  ["حزب‌الله", "گروه سیاسی و مسلح شیعه‌ی لبنان.", "c3c"],
  ["حشد الشعبی", "«بسیج مردمی» عراق؛ داوطلبانی که پس از فتوای مرجع شکل گرفتند.", "c4b"],
  ["خط‌شکن", "یگانی که جلوتر از همه، خط دفاعی دشمن را می‌شکند.", "c2a"],
  ["دفاع مقدس", "نام رسمی هشت سال جنگ ایران و عراق (۱۳۵۹–۱۳۶۷).", "c2b"],
  ["ذوالفقار", "عالی‌ترین نشان نظامی ایران؛ نامش از شمشیر امام علی (ع).", "c5b"],
  ["روز جهانی مقاومت", "۱۳ دی؛ سالروز شهادت او در تقویم رسمی ایران.", "c7c"],
];
const G2: [string, string, string][] = [
  ["سپاه پاسداران", "نهاد نظامی ایران که پس از انقلاب ۱۳۵۷ برای پاسداری از آن شکل گرفت.", "c1c"],
  ["سپهبد و سرلشکر", "از درجه‌های بلندپایه‌ی ارتش و سپاه؛ سپهبد بالاتر از سرلشکر است.", "c5b"],
  ["شهید القدس", "لقبی که اسماعیل هنیه به او داد؛ یعنی «شهیدِ بیت‌المقدس».", "c7a"],
  ["ضاحیه", "حومه‌ی جنوبی بیروت؛ از مراکز اصلی حضور حزب‌الله.", "c3c"],
  ["عتبات عالیات", "حرم‌های مقدس شیعیان در عراق (نجف، کربلا، کاظمین، سامرا).", "c5"],
  ["عین‌الاسد", "پایگاه هوایی در استان انبار عراق که پاسخ موشکی به آن زده شد.", "c6c"],
  ["فاطمیون و زینبیون", "دو یگان از مدافعان حرم، عمدتاً با نیروهای افغان و پاکستانی.", "c4d"],
  ["قدس (نیروی)", "شاخه‌ی برون‌مرزی سپاه پاسداران.", "c3a"],
  ["قنات", "رودخانه‌ی پنهان زیرزمینی که آب کوه را به روستا می‌رساند.", "c1a"],
  ["گلزار شهدا", "آرامستان ویژه‌ی شهدا؛ مزار او در کرمان است.", "c7a"],
  ["محور مقاومت", "ائتلاف ایران و گروه‌های همپیمانش در برابر اسرائیل و آمریکا.", "c3c"],
  ["مدافعان حرم", "نیروهایی که به‌نام دفاع از زیارتگاه‌ها راهی سوریه و عراق شدند.", "c4d"],
  ["مرجع تقلید", "عالم دینی که مردم در مسائل شرعی از او پیروی می‌کنند.", "c4b"],
  ["وصیت‌نامه", "نوشته‌ی آخرین سفارش‌ها؛ وصیت‌نامه‌ی او در چهلمش قرائت شد.", "c7b"],
  ["ولایت فقیه", "نظام حکومتی ایران که در آن رهبر (ولی فقیه) بالاترین مقام است.", "c7b"],
];
function Gloss({ id, title, items, tag }: { id: string; title: string; items: [string, string, string][]; tag: string }) {
  return (
    <Page id={id}>
      <Kick><Icon name="book" size={18} /> {tag}</Kick>
      <Title>{title}</Title>
      <div className="grid2" style={{ gap: 9, alignContent: "start" }}>
        {items.map(([w, df, pg], i) => (
          <div className="gl rv" style={d(2 + i * 0.35)} key={w}>
            <PL id={pg} className="gp">ص {fa(pageNo(pg))}</PL>
            <b>{w}</b>
            <p>{df}</p>
          </div>
        ))}
      </div>
    </Page>
  );
}
export const Gloss1 = () => <Gloss id="gloss1" tag="واژه‌نامه · بخش اول" title="واژه‌نامه؛ از «ائتلاف» تا «روز»" items={G1} />;
export const Gloss2 = () => <Gloss id="gloss2" tag="واژه‌نامه · بخش دوم" title="واژه‌نامه؛ از «سپاه» تا «ولایت»" items={G2} />;

/* ============ EPILOGUE ============ */
export const Epilogue = () => (
  <Page id="epilogue">
    <Kick><Icon name="camera" size={18} /> سخن آخر</Kick>
    <Title>وقتی دوربین <em>خاموش می‌شود</em></Title>
    <p className="lead rv" style={d(2)}>در آخرین روز فیلم‌برداری، همیشه یک سؤال دارم که از خودم می‌پرسم: «چه چیزی از این قصه در ذهنم می‌ماند؟»</p>
    <div className="grid3">
      {[["mountain", "یک روستا", "قنات‌ملکی که آب را از دل کوه می‌آورد؛ و پسری که نمی‌دانست روزی نامش به بغداد می‌رسد."], ["route", "یک جاده", "جاده‌ی فرودگاه بغداد؛ جایی که ۲۲ سال فرماندهی و ۶۲ سال عمر در یک بامداد تمام شد."], ["users", "یک خیابان", "خیابان‌هایی در ایران و عراق که پر از مردم شد؛ به باور دوستدارانش، دلیل «سردار دل‌ها» بودن."]].map(([ic, t, tx], i) => (
        <div className="card rv center" style={d(3 + i)} key={t}>
          <div style={{ color: "var(--acc2)" }}><Icon name={ic} size={36} anim="float" /></div>
          <b style={{ fontSize: 18 }}>{t}</b>
          <p style={{ fontSize: 14.5, lineHeight: 1.8, margin: "4px 0 0", textAlign: "center" }}>{tx}</p>
        </div>
      ))}
    </div>
    <p className="rv" style={d(7)}>این کتاب نمی‌خواست شما را متقاعد کند؛ می‌خواست شما را کنار قصه بنشاند. گفتیم او که بود، از کجا آمد، چه‌کار کرد و با چه چیزهایی در تاریخ ماند. آنچه از او گفته می‌شود — چه ستایش و چه انتقاد — بخشی از واقعیت است و تماشاگر بالغ می‌داند چگونه از لابه‌لایشان رد شود.</p>
    <p className="rv" style={d(8)}>اگر چیزی بخواهم به این صفحه اضافه کنم، همین است: <b>شناختن آدم‌ها، قبل از قضاوت درباره‌شان.</b> کتاب را ببندید، یک چای بریزید، و دوباره فکر کنید.</p>
    <Pull i={9} by="مستندساز">اگر بخواهم تصویر نهایی را انتخاب کنم، همان دوربینی است که از بالای قنات، آب را دنبال می‌کند: آرام، پنهان، و در نهایت پیدا.</Pull>
    <div className="row rv no-print" style={{ ...d(10), justifyContent: "center", gap: 10 }}>
      <PL id="toc" className="chip"><Icon name="menu" size={16} />بازگشت به فهرست</PL>
      <PL id="keys" className="chip"><Icon name="bulb" size={16} />نکات کلیدی</PL>
      <PL id="c8" className="chip"><Icon name="globe" size={16} />نگاه‌های دیگر</PL>
    </div>
  </Page>
);

/* ============ BACK COVER ============ */
export const Back = () => {
  const { goTo } = useContext(AppCtx);
  return (
    <Page id="back" variant="back">
      <div className="hero" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "20mm 18mm", textAlign: "center", gap: 22 }}>
        <div className="rv" style={{ position: "relative", width: 210, height: 210, display: "grid", placeItems: "center", color: "#ffe9a8" }}>
          <div className="pulse-ring" style={{ inset: 0 }} /><div className="pulse-ring" style={{ inset: 0, animationDelay: "1.2s" }} />
          <div className="ring" style={{ inset: -20 }} />
          <Icon name="heart" size={110} stroke={1.5} anim="pulse" />
        </div>
        <h1 className="gold-text rv" style={{ ...d(2), margin: 0, fontSize: 84, fontWeight: 900, lineHeight: 1.3 }}>سردار دل‌ها</h1>
        <p className="rv" style={{ ...d(3), fontSize: 21, maxWidth: 520, lineHeight: 2, margin: 0, color: "rgba(255,255,255,.92)" }}>از دامنه‌ی یک کوه در کرمان تا خیابان‌های پر از مردم؛ روایتی مستند از مردی که درباره‌اش هنوز حرف زده می‌شود.</p>
        <div className="rv" style={{ ...d(4), display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          {["۱۳۳۵ تولد", "۱۳۷۶ نیروی قدس", "۱۳۹۸ بغداد", "۱۳ دی · روز جهانی مقاومت"].map((t) => <span key={t} style={{ padding: "6px 16px", borderRadius: 99, background: "rgba(0,0,0,.3)", border: "1px solid rgba(255,255,255,.3)", fontSize: 15, fontWeight: 700 }}>{t}</span>)}
        </div>
        <div className="rv" style={{ ...d(5), marginTop: 8, fontSize: 15.5, color: "rgba(255,255,255,.75)", lineHeight: 1.9 }}>مستند روایی · {fa(TOTAL)} صفحه · قطع A4<br />«کتاب روایت است؛ قضاوت با شماست.»</div>
        <div className="row no-print" style={{ gap: 10, marginTop: 8 }}>
          <button className="tb-btn primary" onClick={() => goTo(1)}><Icon name="arrowL" size={16} style={{ transform: "rotate(180deg)" }} /> شروع دوباره</button>
          <button className="tb-btn" style={{ color: "#fff", borderColor: "rgba(255,255,255,.4)" }} onClick={() => window.print()}><Icon name="printer" size={16} /> ذخیره PDF</button>
        </div>
      </div>
    </Page>
  );
};
