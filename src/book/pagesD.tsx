import type { ReactElement } from "react";
import { BandHead, Callout, ChapterOpener, Fig, Icon, Kick, Page, Pull, Stat, Timeline, Title, d } from "./ui";

/* ============ CHAPTER 5 ============ */
export const C5 = () => (
  <Page id="c5">
    <BandHead n={5} icon="medal" />
    <Kick><Icon name="dome" size={18} /> عتبات و اربعین</Kick>
    <Title>فقط یک فرمانده <em>نبود</em></Title>
    <p className="lead rv" style={d(2)}>بخشی از کارنامه‌اش را در فهرست‌های نظامی پیدا نمی‌کنید: «ستاد بازسازی عتبات عالیات». عتبات یعنی حرم‌های مقدس شیعیان در عراق؛ مثل نجف و کربلا و کاظمین و سامرا.</p>
    <p className="rv" style={d(3)}>این ستاد با حمایت مستقیم نیروی قدس شکل گرفت و مسئولش را او تعیین می‌کرد. به گفته‌ی برخی مسئولان، او بر طرح‌های توسعه‌ی حرم ائمه نظارت می‌کرد و در امنیت و پشتیبانی پیاده‌روی اربعین هم نقش داشت؛ تا جایی که ویزای عراق برای زائران ایرانی اربعین حذف شد.</p>
    <Fig cap="پیاده‌روی اربعین؛ از نجف تا کربلا (حدود ۸۰ کیلومتر)" tag="اینفوگرافیک ۸" i={4}>
      <svg viewBox="0 0 640 170" width="100%" style={{ display: "block" }}>
        <defs><path id="arb" d="M580 110 C 500 40, 430 150, 340 90 S 170 50, 80 100" /></defs>
        <use href="#arb" fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth="14" strokeLinecap="round" />
        <use href="#arb" fill="none" stroke="var(--acc)" strokeWidth="4" className="flowline" />
        {[0, 1.2, 2.4, 3.6, 4.8, 6, 7.2].map((b, i) => (
          <circle key={i} r="6" fill={i % 2 ? "var(--acc2)" : "var(--acc3)"}>
            <animateMotion dur="9s" begin={`-${b}s`} repeatCount="indefinite"><mpath href="#arb" /></animateMotion>
          </circle>
        ))}
        <g transform="translate(580,110)"><circle r="22" fill="var(--acc)" /><text y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">نجف</text></g>
        <g transform="translate(80,100)"><circle r="24" fill="var(--acc2)" /><text y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">کربلا</text></g>
        <text x="330" y="160" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor" opacity=".8">هر نقطه‌ی رنگی یک زائر پیاده است</text>
      </svg>
    </Fig>
    <div className="grid3">
      <Stat text="۱۳۹۸" label="خادم حرم امام رضا (ع)" icon="dome" i={6} />
      <Stat to={80} label="کیلومتر مسیر نجف تا کربلا" icon="route" i={7} />
      <Stat text="بدون ویزا" label="سفر اربعین برای ایرانیان" icon="check" i={8} />
    </div>
    <div className="grid2">
      <Callout kind="casual" i={9} title="اربعین چیست؟">«اربعین» یعنی چهلم. چهلمین روز شهادت امام حسین (ع)؛ هر سال میلیون‌ها نفر از کشورهای مختلف پیاده به کربلا می‌روند.</Callout>
      <Callout i={10} title="خادم حرم">در ۱۳۹۸، تولیت وقت آستان قدس رضوی حکمی صادر کرد و او را «خادم» حرم امام رضا (ع) در مشهد نامید؛ لقبی که برای مردم بسیار پرارزش است.</Callout>
    </div>
  </Page>
);

export const C5b = () => (
  <Page id="c5b">
    <Kick><Icon name="medal" size={18} /> فصل ۵ · نشان و نگاه جهان</Kick>
    <Title>نشان‌ها <em>و درجه‌ها</em></Title>
    <p className="lead rv" style={d(2)}>نگاه کنید این پله‌ها چطور بالا رفت.</p>
    <table className="tbl rv" style={d(3)}>
      <caption>جدول ۳ · از مربی پادگان تا سپهبد</caption>
      <thead><tr><th>زمان</th><th>رویداد</th><th>توضیح</th></tr></thead>
      <tbody>
        <tr><td>۱۳۵۸</td><td>پیوستن به سپاه</td><td>مربی پادگان آموزشی قدس کرمان</td></tr>
        <tr><td>۱۳۶۰</td><td>فرمانده لشکر ۴۱ ثارالله</td><td>با حکم فرمانده وقت سپاه</td></tr>
        <tr><td>۱۳۷۶</td><td>فرمانده نیروی قدس</td><td>حکم رهبر جمهوری اسلامی</td></tr>
        <tr><td>بهمن ۱۳۸۹</td><td>درجه‌ی سرلشکری</td><td>از فرمانده کل قوا</td></tr>
        <tr><td>۱۹ اسفند ۱۳۹۷</td><td>نشان ذوالفقار</td><td>نخستین دریافت‌کننده پس از انقلاب ۱۳۵۷</td></tr>
        <tr><td>۱۳۹۸</td><td>درجه‌ی سپهبدی</td><td>پس از شهادت</td></tr>
      </tbody>
    </table>
    <Fig cap="پله‌های درجه" tag="اینفوگرافیک ۹" i={4}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 120, justifyContent: "center" }}>
        {[["سرتیپ", "هنگام انتصاب به قدس", 58, "#3b82a0"], ["سرلشکر", "بهمن ۱۳۸۹", 86, "#c8962b"], ["سپهبد", "پس از شهادت", 118, "#0f8a6c"]].map(([t, s, h, c], i) => (
          <div key={t as string} className="rv center" style={{ ...d(5 + i), width: 170, height: h as number, background: `linear-gradient(180deg, ${c}, color-mix(in srgb, ${c} 55%, #000))`, color: "#fff", borderRadius: "12px 12px 0 0", padding: 8 }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 2 }}>{Array.from({ length: i + 1 }).map((_, k) => <Icon key={k} name="star" size={16} anim="pulse" />)}</div>
            <b style={{ fontSize: 18 }}>{t}</b><div style={{ fontSize: 12.5, opacity: .9 }}>{s}</div>
          </div>
        ))}
      </div>
    </Fig>
    <Callout kind="casual" i={9} title="ذوالفقار چه نشانی است؟">عالی‌ترین نشان نظامی ایران. طبق آیین‌نامه به فرماندهان بلندپایه‌ای داده می‌شود که برنامه‌ریزی و هدایتشان در عملیات‌های رزمی به نتیجه‌ی مطلوب رسیده باشد. اسمش از شمشیر معروف امام علی (ع) آمده.</Callout>
    <Pull i={10} by="رهبر انقلاب، هنگام اعطای نشان">انشاءالله خدای متعال زندگی ایشان را با سعادت و عاقبت ایشان را با شهادت قرار بدهد؛ البته نه حالا. هنوز سال‌ها جمهوری اسلامی با ایشان کار دارد.</Pull>
  </Page>
);

export const C5c = () => (
  <Page id="c5c">
    <Kick><Icon name="globe" size={18} /> فصل ۵ · نشان و نگاه جهان</Kick>
    <Title>جهان <em>چه گفت؟</em></Title>
    <p className="lead rv" style={d(2)}>درباره‌ی او هم دوست‌ها حرف زدند و هم دشمن‌ها. جالب این‌که بعضی جمله‌هایشان به هم شبیه است: همه قبول داشتند او آدم «تأثیرگذاری» است.</p>
    <div className="grid3">
      <Stat to={10} label="در فهرست ده متفکر برتر دفاعی-امنیتی مجله‌ی فارین پالیسی (۲۰۱۹)" icon="star" i={3} />
      <Stat text="«فرمانده سایه»" label="لقب او در رسانه‌های غربی؛ برخی تحلیل‌گران او را برترین ژنرال جهان نامیدند" icon="eye" i={4} />
      <Stat text="استراتژیست" label="«محاسبه‌گر»؛ به تعبیر یک فرمانده ارتش آمریکا" icon="target" i={5} />
    </div>
    <h3 className="sub rv" style={d(7)}><Icon name="quote" size={20} /> سخن‌هایی که ماند</h3>
    <div style={{ display: "grid", gap: 11 }}>
      <Pull i={8} by="خطاب به رئیس‌جمهور وقت آمریکا">این جنگ را شما شروع می‌کنید، اما پایانش را ما ترسیم می‌کنیم.</Pull>
      <Pull i={9} by="در همان سخنرانی">در آن جایی که فکر نمی‌کنید، ما نزدیک شما هستیم.</Pull>
      <Pull i={10} by="رهبر انقلاب، بعد از شهادت">شهید سلیمانی... اسم رمز برانگیختگی و بسیج مقاومت در دنیای اسلام شد.</Pull>
    </div>
    <div className="grid2">
      <Callout kind="casual" i={11} title="«جنگ نامتقارن»؟">جنگی بین دو طرف با قدرت خیلی نابرابر. طرف ضعیف‌تر به‌جای رویارویی مستقیم، از روش‌های غیرمعمول استفاده می‌کند؛ او در همین سخنرانی به آن اشاره کرد.</Callout>
      <Callout kind="behind" i={12} title="نامه‌ای که باز نشد">طبق گزارش‌ها، رئیس یک سازمان اطلاعاتی آمریکایی نامه‌ای برایش فرستاد و او آن را نخواند و پس داد. آن مقام آمریکایی بعدها تأیید کرد نامه باز نشده است.</Callout>
    </div>
  </Page>
);

/* ============ CHAPTER 6 ============ */
export const C6 = () => (
  <Page id="c6" variant="opener">
    <ChapterOpener n={6} teaser="شبی که یک خودرو در جاده‌ی فرودگاه، خبر اول جهان شد." epigraph="بعضی صحنه‌ها را نباید نشان داد؛ فقط باید در سکوتش ایستاد." />
  </Page>
);

export const C6a = () => (
  <Page id="c6a">
    <Kick><Icon name="clock" size={18} /> فصل ۶ · ۱۳ دی</Kick>
    <Title>آخرین <em>سفر</em></Title>
    <Fig cap="طرح ساده‌ی صحنه؛ جاده‌ی فرودگاه بغداد (نمادین)" tag="اینفوگرافیک ۱۰" i={2}>
      <svg viewBox="0 0 640 170" width="100%" style={{ display: "block" }}>
        <defs><linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0b1530" /><stop offset="1" stopColor="#233a6e" /></linearGradient></defs>
        <rect x="0" y="0" width="640" height="170" rx="12" fill="url(#sky)" />
        {[40, 120, 220, 330, 420, 520, 600].map((x, i) => <circle key={i} cx={x} cy={14 + (i * 13) % 40} r="1.8" fill="#fff" className="twinkle" style={{ animationDelay: `${i * 0.3}s` }} />)}
        <circle cx="560" cy="34" r="14" fill="#ffe9a8" opacity=".9" />
        <rect x="0" y="122" width="640" height="48" fill="#222a38" />
        <line x1="0" y1="146" x2="640" y2="146" stroke="#e8c76a" strokeWidth="3" strokeDasharray="22 16" />
        <g fill="#cfd8e6"><rect x="30" y="86" width="90" height="36" /><rect x="40" y="70" width="14" height="16" /><polygon points="75,86 95,70 95,86" /></g>
        <text x="75" y="106" textAnchor="middle" fontSize="12" fill="#222a38" fontWeight="800">فرودگاه</text>
        <g>
          <g><rect x="0" y="125" width="52" height="16" rx="5" fill="#9aa7bb" /><rect x="10" y="118" width="30" height="10" rx="4" fill="#b9c4d6" /><circle cx="12" cy="142" r="5" fill="#111" /><circle cx="40" cy="142" r="5" fill="#111" />
            <animateTransform attributeName="transform" type="translate" from="640 0" to="-120 0" dur="9s" begin="-2s" repeatCount="indefinite" /></g>
          <g><rect x="0" y="125" width="52" height="16" rx="5" fill="#7b8aa3" /><rect x="10" y="118" width="30" height="10" rx="4" fill="#9aa7bb" /><circle cx="12" cy="142" r="5" fill="#111" /><circle cx="40" cy="142" r="5" fill="#111" />
            <animateTransform attributeName="transform" type="translate" from="720 0" to="-60 0" dur="9s" begin="-4.5s" repeatCount="indefinite" /></g>
        </g>
        <g className="a-float" style={{ transformOrigin: "330px 50px" }}>
          <circle cx="330" cy="46" r="8" fill="none" stroke="#ff8a6b" strokeWidth="3" /><line x1="330" y1="30" x2="330" y2="62" stroke="#ff8a6b" strokeWidth="2" /><line x1="314" y1="46" x2="346" y2="46" stroke="#ff8a6b" strokeWidth="2" />
          <text x="330" y="22" textAnchor="middle" fontSize="13" fill="#ffd0c4" fontWeight="800">پهپاد</text>
        </g>
      </svg>
    </Fig>
    <Timeline i0={3} items={[
      { when: "بامداد جمعه، ۱۳ دی ۱۳۹۸", title: "حمله‌ی پهپادی", text: "(۳ ژانویه ۲۰۲۰) خودروی او نزدیک فرودگاه بغداد هدف قرار گرفت. ابومهدی المهندس، معاون فرمانده حشد الشعبی، و چند تن از همراهان نیز شهید شدند." },
      { when: "همان روز", title: "مسئولیت‌پذیری آمریکا", text: "وزارت دفاع آمریکا اعلام کرد حمله به دستور دونالد ترامپ، رئیس‌جمهور وقت، انجام شده است." },
      { when: "همان روز", title: "پیام رهبر انقلاب", text: "رهبر ایران او را «چهره‌ی بین‌المللی مقاومت» خواند، سه روز عزای عمومی اعلام کرد و از «انتقام سخت» گفت." },
    ]} />
    <div className="grid2">
      <Callout kind="casual" i={7} title="خودمانی بگویم">یعنی کسی که ۲۲ سال از خطرناک‌ترین جبهه‌ها زنده بیرون آمده بود، در یک سفر رسمی به یک فرودگاه، آخرین مأموریتش را گذراند.</Callout>
      <Callout i={8} title="نام عملیات">در روایت آمریکایی، این حمله به‌نام «آذرخش کبود» (Blue Lightning) هم یاد شده است.</Callout>
    </div>
    <Callout kind="behind" i={9} title="دوربین را پایین می‌آورم">اینجا مستندساز باید ساکت شود. بعضی صحنه‌ها را نباید جزء‌به‌جزء نشان داد؛ فقط باید ایستاد و خبر را شنید، همان‌طور که میلیون‌ها نفر در بامداد آن جمعه شنیدند.</Callout>
  </Page>
);

export const C6b = () => (
  <Page id="c6b">
    <Kick><Icon name="users" size={18} /> فصل ۶ · ۱۳ دی</Kick>
    <Title>واکنش‌ها؛ <em>جهان به تکان آمد</em></Title>
    <p className="lead rv" style={d(2)}>او پیش از این هم چند بار هدف سوءقصد بود: نخستین بار در ۱۳۶۰ از سوی پزشکی وابسته به سازمان مجاهدین خلق، و در اوایل مهر ۱۳۹۸ هم از دستگیری افرادی خبر داده شد که قصد ترورش را در کرمان داشتند.</p>
    <div className="grid2">
      {[
        ["flag", "ایران", "سه روز عزای عمومی. رؤسای سه قوه و مراجع تقلید ایران و عراق در پیام‌هایی شجاعت، اخلاص و فداکاری او را ستودند."],
        ["users", "منطقه", "سید حسن نصرالله، رهبر انصارالله یمن و رؤسای جمهور سوریه، لبنان و عراق این ترور را محکوم کردند."],
        ["globe", "همسایه‌ها و قدرت‌ها", "رؤسای جمهور افغانستان و ترکیه و وزارت خارجه‌ی روسیه به ملت ایران تسلیت گفتند."],
        ["scroll", "سازمان ملل", "گزارشگر ویژه‌ی سازمان ملل، این ترور هدفمند را غیرقانونی و نقض حقوق بین‌الملل دانست."],
        ["pen", "چهره‌های فرهنگی", "یرواند آبراهامیان، تاریخ‌نگار، و مایکل مور، فیلمساز آمریکایی، به اقدام دولت آمریکا اعتراض کردند."],
        ["landmark", "عراق", "پارلمان عراق طرح اخراج نیروهای آمریکایی را تصویب کرد؛ بعضی مراجع هم موضع گرفتند."],
      ].map(([ic, t, tx], i) => (
        <div className="card rv" style={d(3 + i)} key={t}>
          <div className="row" style={{ color: "var(--acc)", fontWeight: 900, fontSize: 17, marginBottom: 2 }}><Icon name={ic} size={22} anim="bob" />{t}</div>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.85, textAlign: "right" }}>{tx}</p>
        </div>
      ))}
    </div>
    <Fig cap="ترازوی واکنش‌ها؛ هر طرف چه کسانی بودند" tag="اینفوگرافیک ۱۱" i={9}>
      <div className="grid3" style={{ alignItems: "center" }}>
        <div className="center"><div style={{ color: "var(--acc)" }}><Icon name="heart" size={30} anim="pulse" /></div><b>تسلیت و ستایش</b><div style={{ fontSize: 14, color: "var(--soft)" }}>مردم ایران، عراق، لبنان و...</div></div>
        <svg viewBox="0 0 200 90" width="100%" aria-hidden="true">
          <g className="a-sway" style={{ transformOrigin: "100px 20px" }}>
            <line x1="30" y1="20" x2="170" y2="20" stroke="var(--acc2)" strokeWidth="5" strokeLinecap="round" />
            <path d="M30 20 L10 62 H50 Z" fill="none" stroke="var(--acc)" strokeWidth="3" /><path d="M170 20 L150 62 H190 Z" fill="none" stroke="var(--acc3)" strokeWidth="3" />
          </g>
          <line x1="100" y1="20" x2="100" y2="80" stroke="var(--acc2)" strokeWidth="5" /><line x1="75" y1="82" x2="125" y2="82" stroke="var(--acc2)" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <div className="center"><div style={{ color: "var(--acc3)" }}><Icon name="alert" size={30} anim="pulse" /></div><b>انتقاد و مخالفت</b><div style={{ fontSize: 14, color: "var(--soft)" }}>بخشی از ایرانیان و عراقی‌ها و سوری‌ها (ص ۴۰)</div></div>
      </div>
    </Fig>
    <Callout kind="casual" i={10}>واکنش‌ها یک‌دست نبود. آنچه این صفحه نشان داد «موافقت‌های رسمی و بین‌المللی» بود؛ سمت دیگر ترازو، در فصل هشتم است.</Callout>
  </Page>
);

export const C6c = () => (
  <Page id="c6c">
    <Kick><Icon name="rocket" size={18} /> فصل ۶ · ۱۳ دی</Kick>
    <Title>پاسخ <em>موشکی</em></Title>
    <p className="lead rv" style={d(2)}>۱۸ دی ۱۳۹۸ (۸ ژانویه ۲۰۲۰)، ساعت ۱ و ۲۰ دقیقه‌ی بامداد؛ همان ساعتی که پنج شب پیش خودروی او هدف قرار گرفته بود. سپاه پاسداران موشک‌هایی را از کرمانشاه به سمت پایگاه آمریکایی «عین‌الاسد» در استان انبار عراق و یک پایگاه در اربیل شلیک کرد. اسم عملیات: «شهید سلیمانی».</p>
    <Fig cap="مسیر موشک‌ها (نمادین)" tag="نمودار ۷" i={3}>
      <svg viewBox="0 0 640 190" width="100%" style={{ display: "block" }}>
        <rect x="0" y="0" width="640" height="190" rx="12" fill="color-mix(in srgb, var(--acc) 8%, transparent)" />
        <path id="m1" className="flowline" d="M560 150 Q 400 10, 200 110" fill="none" stroke="var(--acc3)" strokeWidth="4" />
        <path id="m2" className="flowline" d="M560 150 Q 380 40, 120 60" fill="none" stroke="var(--acc2)" strokeWidth="4" />
        <circle r="7" fill="var(--acc3)"><animateMotion dur="3.4s" repeatCount="indefinite"><mpath href="#m1" /></animateMotion></circle>
        <circle r="7" fill="var(--acc2)"><animateMotion dur="4.2s" repeatCount="indefinite"><mpath href="#m2" /></animateMotion></circle>
        <g transform="translate(560,150)"><circle r="20" fill="var(--acc)" /><text y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">کرمانشاه</text></g>
        <g transform="translate(200,110)"><circle r="26" fill="var(--paper)" stroke="var(--acc3)" strokeWidth="4" /><text y="5" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="currentColor">عین‌الاسد</text></g>
        <g transform="translate(110,62)"><circle r="22" fill="var(--paper)" stroke="var(--acc2)" strokeWidth="4" /><text y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="currentColor">اربیل</text></g>
      </svg>
    </Fig>
    <div className="grid4">
      <Stat text="۱:۲۰" label="بامداد، ۱۸ دی" icon="clock" i={4} />
      <Stat to={13} label="موشک، به گفته‌ی فرمانده هوافضای سپاه" icon="rocket" i={5} />
      <Stat to={0} label="کشته‌ی آمریکایی، طبق گزارش رسمی" icon="shield" i={6} />
      <Stat text="۱۰۰+" label="مصدوم با آسیب مغزی، بعدها اعلام شد" icon="alert" i={7} />
    </div>
    <p className="rv" style={d(8)}>سپاه گفت هدفش «کشتن افراد» نبود، بلکه ضربه به تجهیزات و مراکز فرماندهی بود. منابع مختلف هم گزارش داده‌اند نیروهای آمریکایی از قبل آگاه شده بودند و به پناهگاه رفتند؛ برای همین تلفات جانی گزارش نشد.</p>
    <Callout kind="behind" i={9} title="یک غم دیگر">در همان ساعات آماده‌باش، پرواز شماره‌ی ۷۵۲ هواپیمایی اوکراین از تهران به‌اشتباه هدف قرار گرفت و ۱۷۶ نفر جان باختند. نیروهای مسلح ایران سه روز بعد رسماً «خطای انسانی» را پذیرفتند. این صفحه را بدون یادی از آن‌ها نمی‌شد بست.</Callout>
  </Page>
);

/* ============ CHAPTER 7 ============ */
export const C7 = () => (
  <Page id="c7" variant="opener">
    <ChapterOpener n={7} teaser="از نجف تا کرمان؛ پنج روز بدرقه و سال‌ها یادواره." epigraph="مردم آمدند؛ نه به دعوت، که به دلشان." />
  </Page>
);

export const C7a = () => (
  <Page id="c7a">
    <Kick><Icon name="route" size={18} /> فصل ۷ · بدرقه و ماندگاری</Kick>
    <Title>مسیر <em>بدرقه</em></Title>
    <Fig cap="پیکر او از کجا به کجا رفت (نمادین)" tag="اینفوگرافیک ۱۲" i={2}>
      <svg viewBox="0 0 640 140" width="100%" style={{ display: "block" }}>
        <path id="funeral" d="M600 70 H40" stroke="currentColor" strokeOpacity=".2" strokeWidth="10" strokeLinecap="round" />
        <path className="flowline" d="M600 70 H40" stroke="var(--acc)" strokeWidth="4" />
        <circle r="9" fill="var(--acc2)"><animateMotion dur="8s" repeatCount="indefinite" path="M600 70 H40" /></circle>
        {[["بغداد", 600, "۱۴ دی"], ["کربلا", 520, "۱۴ دی"], ["نجف", 440, "۱۴ دی"], ["اهواز", 350, "۱۵ دی"], ["مشهد", 260, "۱۵ دی"], ["تهران", 170, "۱۶ دی"], ["کرمان", 60, "۱۷–۱۸ دی"]].map(([t, x, dd], i) => (
          <g key={i}>
            <circle cx={x as number} cy="70" r="12" fill="var(--paper)" stroke="var(--acc)" strokeWidth="4" className="a-pulse" style={{ transformOrigin: `${x}px 70px`, animationDelay: `${i * 0.2}s` }} />
            <text x={x as number} y={i % 2 ? 108 : 40} textAnchor="middle" fontSize="15" fontWeight="800" fill="currentColor">{t}</text>
            <text x={x as number} y={i % 2 ? 126 : 24} textAnchor="middle" fontSize="12.5" fill="var(--acc2)" fontWeight="800">{dd}</text>
          </g>
        ))}
      </svg>
    </Fig>
    <Timeline compact i0={3} items={[
      { when: "۱۴ دی · عراق", title: "بغداد، کربلا و نجف", text: "در کربلا تولیت حرم حضرت عباس (ع) و در نجف شیخ بشیر نجفی بر پیکرها نماز گزاردند." },
      { when: "۱۵ دی", title: "اهواز و مشهد", text: "پیکرهای شهدای ایرانی و ابومهدی المهندس به ایران منتقل شد." },
      { when: "۱۶ دی", title: "تهران و قم", text: "رهبر انقلاب بر پیکر او نماز گزارد. اسماعیل هنیه، رئیس وقت دفتر سیاسی حماس، او را «شهید القدس» نامید." },
      { when: "۱۷ دی", title: "کرمان", text: "بدرقه در شهر خودش." },
      { when: "۱۸ دی", title: "خاک‌سپاری", text: "در گلزار شهدای کرمان دفن شد." },
    ]} />
    <div className="grid3">
      <Stat text="۲۵ میلیون" label="حاضران، به ادعای سخنگوی سپاه" icon="users" i={9} />
      <Stat to={8} label="شهر در دو کشور" icon="map" i={10} />
      <Stat to={5} label="روز بدرقه" icon="calendar" i={11} />
    </div>
    <Callout kind="behind" i={12} title="هم شکوه، هم غم">رسانه‌ای روسی تشییع او را پس از تشییع امام خمینی، بزرگ‌ترین تشییع تاریخ دانست. اما در ازدحام جمعیت در کرمان، ده‌ها نفر جان باختند؛ و این هم بخشی از آن روز بود.</Callout>
  </Page>
);

export const C7b = () => {
  const spokes: [string, string][] = [["flag", "پیروی از رهبری"], ["scroll", "حمایت از ولایت فقیه"], ["heart", "توجه به فرزندان شهیدان"], ["shield", "احترام به نیروهای مسلح"], ["landmark", "پاسداری از جمهوری اسلامی"]];
  return (
    <Page id="c7b">
      <Kick><Icon name="scroll" size={18} /> فصل ۷ · بدرقه و ماندگاری</Kick>
      <Title>وصیت‌نامه؛ <em>آخرین حرف‌ها</em></Title>
      <p className="lead rv" style={d(2)}>وصیت‌نامه‌ی او در ۲۴ بهمن ۱۳۹۸، روز چهلم، در تهران خوانده شد؛ اسماعیل قاآنی، فرمانده‌ی بعدی نیروی قدس، آن را قرائت کرد.</p>
      <Fig cap="پنج سفارش اصلی" tag="اینفوگرافیک ۱۳" i={3}>
        <svg viewBox="0 0 640 330" width="100%" style={{ display: "block" }}>
          {spokes.map(([ic, t], i) => {
            const a = -Math.PI / 2 - (i * 2 * Math.PI) / 5;
            const cx = 320 + Math.cos(a) * 125, cy = 160 + Math.sin(a) * 118;
            return (
              <g key={i}>
                <line x1="320" y1="160" x2={cx} y2={cy} stroke="var(--acc2)" strokeWidth="3" className="flowline" />
                <circle cx={cx} cy={cy} r="38" fill="var(--paper)" stroke="var(--acc)" strokeWidth="4" className="a-pulse" style={{ transformOrigin: `${cx}px ${cy}px`, animationDelay: `${i * 0.3}s` }} />
                <g transform={`translate(${cx - 11},${cy - 24}) scale(.92)`} fill="none" stroke="var(--acc)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ICONS[ic]}</g>
                <text x={cx} y={cy + 22} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="currentColor">{t.split(" ").slice(0, 2).join(" ")}</text>
                <text x={cx} y={cy + 55} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="currentColor">{t.split(" ").slice(2).join(" ")}</text>
              </g>
            );
          })}
          <circle cx="320" cy="160" r="44" fill="var(--acc)" className="a-pulse" style={{ transformOrigin: "320px 160px" }} />
          <text x="320" y="156" textAnchor="middle" fontSize="16" fontWeight="900" fill="#fff">وصیت‌نامه</text>
          <text x="320" y="176" textAnchor="middle" fontSize="12.5" fill="#fff" opacity=".9">۲۴ بهمن ۱۳۹۸</text>
        </svg>
      </Fig>
      <p className="rv" style={d(8)}>او در بخشی از وصیت‌نامه، جمهوری اسلامی را «قرارگاه حسین بن علی» و «حرم» نامید و هشدار داد اگر دشمن این حرم را از بین ببرد، حرمی باقی نمی‌ماند: نه حرم ابراهیمی و نه حرم محمدی (ص).</p>
      <Pull i={9} by="به مضمون وصیت‌نامه">اگر این حرم از بین برود، دیگر هیچ حرمی باقی نمی‌ماند.</Pull>
      <Callout kind="casual" i={10} title="«حرم» اینجا یعنی چه؟">او جمهوری اسلامی را مثل «حرم» می‌دید: جایی که باید از آن مثل زیارتگاه محافظت شود. این تعبیر نمادین است و بخشی از جهان‌بینی او را نشان می‌دهد.</Callout>
    </Page>
  );
};

const ICONS: Record<string, ReactElement> = {
  flag: <><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><path d="M4 22v-7" /></>,
  scroll: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M16 13H8M16 17H8" /></>,
  heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  landmark: <><path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7" /><polygon points="12 2 20 7 4 7" /></>,
};

export const C7c = () => (
  <Page id="c7c">
    <Kick><Icon name="film" size={18} /> فصل ۷ · بدرقه و ماندگاری</Kick>
    <Title>میراث <em>ماندگار</em></Title>
    <div className="grid2" style={{ alignItems: "stretch" }}>
      <Callout i={2} title="روز جهانی مقاومت">سالروز شهادتش، ۱۳ دی، در تقویم رسمی ایران «روز جهانی مقاومت» نام گرفت (پیشنهاد بنیاد حفظ آثار دفاع مقدس و تصویب شورای عالی انقلاب فرهنگی، ۱۷ دی ۱۳۹۸).</Callout>
      <Callout kind="behind" i={3} title="سالگرد و زخمی تازه">هر سال در این روز، در کرمان و بسیاری شهرهای دیگر مراسمی برگزار می‌شود؛ ۱۳ دی ۱۴۰۲ حمله‌ی تروریستی در مسیر گلزار شهدا ده‌ها نفر را کشت (نزدیک به ۹۴ نفر) و داعش مسئولیتش را پذیرفت.</Callout>
    </div>
    <table className="tbl rv" style={d(4)}>
      <caption>جدول ۴ · مستندهایی درباره‌ی او</caption>
      <thead><tr><th>نام</th><th>درباره‌ی چیست؟</th></tr></thead>
      <tbody>
        <tr><td>«قاسم»</td><td>از تولد تا شهادت و چهار دهه فعالیت؛ دوبله‌ی اسپانیایی و پخش برای اسپانیایی‌زبانان جهان</td></tr>
        <tr><td>«خاطرات آن مرد»</td><td>مستند به عشق او؛ از دل خاطرات اطرافیان</td></tr>
        <tr><td>«۷۲ ساعت»</td><td>سه روز پایانی زندگی او</td></tr>
        <tr><td>«اوایل ژانویه»</td><td>مجاهدت‌های او؛ پخش از شبکه‌ی یک</td></tr>
      </tbody>
    </table>
    <table className="tbl rv" style={d(5)}>
      <caption>جدول ۵ · کتاب‌هایی که درباره‌ی او منتشر شد</caption>
      <thead><tr><th>کتاب</th><th>درباره‌ی چیست؟</th></tr></thead>
      <tbody>
        <tr><td>از چیزی نمی‌ترسیدم</td><td>خودنوشت او از کودکی تا مبارزه‌ی ۱۳۵۷ (۱۳۶ صفحه، ۱۳۹۹)</td></tr>
        <tr><td>حاج قاسم</td><td>خاطرات و سخنرانی‌های دوران جنگ (۱۶۷ صفحه؛ ترجمه‌ی عربی هم دارد)</td></tr>
        <tr><td>سربازان سردار</td><td>معرفی او و مدافعان حرم (۲۰۸ صفحه؛ ترجمه‌ی ترکی استانبولی)</td></tr>
        <tr><td>سلوک در مکتب سلیمانی</td><td>اصول و روش «عرفان اجتماعی» او (۲۶۴ صفحه، ۱۳۹۹)</td></tr>
        <tr><td>سلیمانی عزیز</td><td>زندگی، رزم و متن وصیت‌نامه (۲۵۶ صفحه)</td></tr>
      </tbody>
    </table>
    <div className="chips rv" style={d(6)}>
      <span className="chip"><Icon name="palette" size={16} />«نقش نگین سلیمانی» · قم، ۲۳ دی ۱۳۹۸</span>
      <span className="chip"><Icon name="palette" size={16} />«سرو بلند انقلاب اسلامی» · بهمن ۱۳۹۸</span>
      <span className="chip"><Icon name="camera" size={16} />یادواره‌ی «مکتب حاج قاسم» · اهواز، ۱۳۹۹</span>
    </div>
  </Page>
);

/* ============ CHAPTER 8 ============ */
export const C8 = () => (
  <Page id="c8">
    <BandHead n={8} icon="globe" />
    <Kick><Icon name="eye" size={18} /> تا اینجا بیشتر روایت نزدیک به او را خواندید؛ برای صداقت، پنجره‌ی دیگر را هم نشان می‌دهیم</Kick>
    <Title>هر روایت <em>یک پنجره است</em></Title>
    <table className="tbl rv" style={d(3)}>
      <caption>جدول ۶ · دو نگاه کنار هم</caption>
      <thead><tr><th>ستایشگران می‌گویند</th><th>منتقدان می‌گویند</th></tr></thead>
      <tbody>
        <tr><td style={{ whiteSpace: "normal", fontWeight: 500, color: "var(--ink)" }}>چهره‌ی بین‌المللی مقاومت و مدافع حرم و مردم در برابر داعش.</td><td style={{ fontWeight: 500 }}>فرمانده‌ای که با حمایت از دولت بشار اسد، در کشتار و جنگ داخلی سوریه نقش داشت.</td></tr>
        <tr><td style={{ whiteSpace: "normal", fontWeight: 500, color: "var(--ink)" }}>فرمانده‌ای صمیمی، مردمی و ساده‌زیست که در خط مقدم حاضر بود.</td><td style={{ fontWeight: 500 }}>یکی از ارکان قدرتِ منطقه‌ای ایران که در امور کشورهای دیگر دخالت می‌کرد.</td></tr>
        <tr><td style={{ whiteSpace: "normal", fontWeight: 500, color: "var(--ink)" }}>بدرقه‌ی میلیونی مردم نشانه‌ی محبوبیت اوست.</td><td style={{ fontWeight: 500 }}>بعضی ایرانی‌ها او را بخشی از دستگاه سرکوب می‌دانند؛ پس از سقوط هواپیمای اوکراینی و در اعتراضات ۱۴۰۱ تصاویر و مجسمه‌هایش در جاهایی پاره یا سوزانده شد.</td></tr>
        <tr><td style={{ whiteSpace: "normal", fontWeight: 500, color: "var(--ink)" }}>ترورش غیرقانونی و نقض حقوق بین‌الملل بود (گزارشگر ملل متحد).</td><td style={{ fontWeight: 500 }}>دولت آمریکا او را از ۲۰۰۵ تروریست می‌دانست؛ اتحادیه‌ی اروپا و سازمان ملل هم او را تحریم کرده بودند.</td></tr>
      </tbody>
    </table>
    <Callout kind="behind" i={4} title="شادی و سوگ">ساعاتی پس از خبر مرگش، گروهی از شهروندان عراقی در بغداد و مخالفان اسد در ادلب سوریه شادی و شیرینی‌پخش کردند؛ هم‌زمان در بسیاری شهرها عزاداری بود. یادتان باشد: بسیاری از آمارهای این کتاب «به گفته‌ی» یک طرف آمده‌اند.</Callout>
    <Pull i={6} by="مستندساز">کار من نه دادگاه است، نه تریبون. دوربین را می‌گذارم، هر دو پنجره را نشان می‌دهم، و قضاوت را به بیننده می‌سپارم.</Pull>
  </Page>
);
