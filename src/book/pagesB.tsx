import { Callout, ChapterOpener, Fig, Flow, Icon, Kick, Page, Pull, Stat, Timeline, Title, d } from "./ui";

/* ============ CHAPTER 1 ============ */
export const C1 = () => (
  <Page id="c1" variant="opener">
    <ChapterOpener n={1} teaser="پسری از دامنه‌ی کوه که هنوز نمی‌دانست روزی نامش از کرمان تا بغداد خواهد رسید." epigraph="هر قصه‌ی بزرگی از یک نقطه‌ی کوچک شروع می‌شود؛ این یکی از یک روستا." />
  </Page>
);

function QanatSvg() {
  const shafts = [480, 380, 280, 180, 80];
  const sy = (x: number) => 77 + (560 - x) * 0.209;
  const cy = (x: number) => 170 + (560 - x) * 0.037;
  return (
    <svg viewBox="0 0 640 250" width="100%" style={{ display: "block" }}>
      <path d="M0 250 L0 192 L20 190 L560 77 L640 40 L640 250 Z" fill="#a9865a" opacity=".5" />
      <path d="M20 190 L560 77 L640 40" fill="none" stroke="#7a5a30" strokeWidth="3" />
      {/* village */}
      <g>
        <rect x="30" y="150" width="26" height="22" fill="#d8b98a" stroke="#7a5a30" /><polygon points="26,150 43,138 60,150" fill="#b6452c" />
        <rect x="70" y="158" width="22" height="18" fill="#e5cfa6" stroke="#7a5a30" /><polygon points="66,158 81,147 96,158" fill="#b6452c" />
        <circle cx="120" cy="164" r="11" fill="#2f8f4e" /><rect x="118" y="168" width="4" height="10" fill="#6b4a22" />
        <circle cx="140" cy="168" r="9" fill="#3aa65d" /><rect x="138" y="172" width="4" height="9" fill="#6b4a22" />
      </g>
      {/* mother well */}
      <rect x="552" y="72" width="16" height="100" fill="#4b3a22" opacity=".85" />
      <text x="560" y="56" textAnchor="middle" fontSize="14" fontWeight="800" fill="currentColor">چاهِ مادر</text>
      {/* channel */}
      <path d="M560 172 L20 192" stroke="#d9f3ff" strokeWidth="9" strokeLinecap="round" opacity=".5" />
      <path className="flowline" d="M556 172 L24 192" stroke="#1ea7e8" strokeWidth="4" strokeLinecap="round" fill="none" />
      {shafts.map((x, i) => (
        <g key={x}>
          <line x1={x} y1={sy(x)} x2={x} y2={cy(x)} stroke="#4b3a22" strokeWidth="8" opacity=".85" />
          <ellipse cx={x} cy={sy(x) - 2} rx="12" ry="5" fill="#7a5a30" />
          <circle cx={x} cy={cy(x)} r="4" fill="#1ea7e8" className="a-pulse" style={{ transformOrigin: `${x}px ${cy(x)}px` }} />
          {i === 2 && <text x={x} y={sy(x) - 30} textAnchor="middle" fontSize="13" fontWeight="800" fill="currentColor">میله‌چاه (برای هوا و لای‌روبی)</text>}
        </g>
      ))}
      <text x="300" y="224" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1ea7e8">مجرای آب در دل زمین</text>
      <g className="a-float"><path d="M14 196 q-8 -14 0 -24 q8 10 0 24z" fill="#1ea7e8" transform="translate(6,2)" /></g>
      <text x="84" y="124" textAnchor="middle" fontSize="14" fontWeight="800" fill="currentColor">ده و کشتزار</text>
      <text x="560" y="206" textAnchor="middle" fontSize="13" fill="currentColor" opacity=".8">کوه (سرچشمه)</text>
    </svg>
  );
}

export const C1a = () => (
  <Page id="c1a">
    <Kick><Icon name="mountain" size={18} /> فصل ۱ · ریشه‌ها</Kick>
    <Title>قنات‌ملک؛ دهی در <em>دامنه‌ی کوه</em></Title>
    <p className="lead rv" style={d(2)}>بیستم اسفند ۱۳۳۵. هوا هنوز زمستانی است و در روستایی کوهستانی به نام قنات‌ملک، در شهرستان رابر کرمان، پسری به دنیا می‌آید که اسمش را «قاسم» می‌گذارند.</p>
    <p className="rv" style={d(3)}>پدرش حسن بود و مادرش فاطمه. از طایفه‌ی سلیمانی بودند؛ همان‌جور روستاهایی که ساختار زندگی‌شان طایفه‌ای است و همه‌ی اهالی هم‌دیگر را می‌شناسند. قاسم یک خواهر و دو برادر داشت.</p>
    <Fig cap="قنات چگونه کار می‌کند؟ (مقطع کوه و روستا)" tag="اینفوگرافیک ۱" i={4}><div style={{ width: "94%", margin: "0 auto" }}><QanatSvg /></div></Fig>
    <div className="grid2">
      <Callout kind="casual" i={5} title="قنات یعنی چه؟">قنات یعنی یک رودخانه‌ی پنهان زیر زمین. مردم کویر صدها سال پیش فهمیدند آب را از دل کوه به ده بیاورند، بی‌آن‌که زیر آفتاب تبخیر شود. «قنات‌ملک» هم اسمش را از همین‌جا دارد.</Callout>
      <Callout kind="behind" i={6}>وقتی این صحنه را مجسم می‌کنم، دوربین را روی قنات می‌گذارم: آبی که آرام و پنهان از دل کوه می‌آید و همه‌ی ده را سیراب می‌کند. شاید استعاره‌ی خوبی باشد برای کسی که سال‌ها بی‌سروصدا کار کرد.</Callout>
    </div>
    <div className="grid4">
      <Stat text="۱۳۳۵" label="سال تولد" icon="calendar" i={7} />
      <Stat text="رابر" label="شهرستان، استان کرمان" icon="pin" i={8} />
      <Stat to={3} label="خواهر و برادر" icon="users" i={9} />
      <Stat text="سلیمانی" label="نام طایفه" icon="home" i={10} />
    </div>
  </Page>
);

export const C1b = () => (
  <Page id="c1b">
    <Kick><Icon name="hammer" size={18} /> فصل ۱ · ریشه‌ها</Kick>
    <Title>از بنایی <em>تا اداره‌ی آب</em></Title>
    <p className="lead rv" style={d(2)}>حدود دوازده‌سالگی روستا را برای کار ترک کرد و به شهر کرمان آمد. نوجوانی‌اش با کار بنایی گذشت: ماله، سیمان، آجر و بالا رفتن از داربست.</p>
    <p className="rv" style={d(3)}>در جوانی، حدود هجده‌سالگی، به اداره‌ی آب کرمان راه یافت. بعضی روایت‌ها او را از پیمانکاران آب شهر می‌دانند. کار تازه‌اش یعنی سروکله زدن با لوله و کانال و چاه؛ همان آبی که کودکی‌اش را در روستا با آن گذرانده بود، حالا شغلش شده بود.</p>
    <Fig cap="پله‌های زندگی پیش از سپاه (ارتفاع ستون = جایگاه)" tag="اینفوگرافیک ۲" i={4}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 250 }}>
        {[["home", "روستا", "تا ۱۲ سالگی", 80], ["hammer", "کارگر و بنا", "۱۲ تا ۱۸ سالگی", 130], ["drop", "اداره‌ی آب", "حدود ۱۸ سالگی", 185], ["shield", "سپاه", "۱۳۵۸ · حدود ۲۲ سالگی", 240]].map(([ic, t, s, h], i) => (
          <div key={t as string} className="rv" style={{ ...d(5 + i), flex: 1, height: h as number, borderRadius: "14px 14px 0 0", background: `linear-gradient(180deg, ${["#c8962b", "#b6452c", "#3b82a0", "#0f8a6c"][i]}, color-mix(in srgb, ${["#c8962b", "#b6452c", "#3b82a0", "#0f8a6c"][i]} 55%, #000))`, color: "#fff", textAlign: "center", padding: "10px 4px", display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <Icon name={ic as string} size={28} anim={["float", "bob", "float", "bob"][i]} />
            <b style={{ fontSize: 16 }}>{t}</b><span style={{ fontSize: 13, opacity: .9 }}>{s}</span>
          </div>
        ))}
      </div>
    </Fig>
    <div className="grid3">
      <Stat to={12} label="سالگی؛ ترک روستا" icon="home" i={9} />
      <Stat to={18} label="سالگی؛ اداره‌ی آب" icon="drop" i={10} />
      <Stat to={22} suffix="+" label="سالگی؛ پیوستن به سپاه" icon="shield" i={11} />
    </div>
    <Callout kind="casual" i={12} title="خودمانی بگویم">پیش از سال ۱۳۵۸ هیچ تجربه‌ی نظامی نداشت. یعنی همان آدمی که بعدها نامش را روی نقشه‌های جنگ می‌دیدند، تا دیروز کارش بالا رفتن از داربست بود. فرماندهی‌اش را از «کف» یاد گرفت، نه از کلاس درس.</Callout>
    <p className="rv" style={d(13)}>در همان سال‌های جنگ ازدواج کرد و بعدها صاحب چند فرزند شد؛ از جمله دو دخترش، زینب و نرجس، که نامشان بعدها در رسانه‌ها زیاد شنیده شد.</p>
  </Page>
);

export const C1c = () => (
  <Page id="c1c">
    <Kick><Icon name="flag" size={18} /> فصل ۱ · ریشه‌ها</Kick>
    <Title>انقلاب؛ <em>نقطه‌ی عطف</em></Title>
    <p className="lead rv" style={d(2)}>یکی دو سال مانده به انقلاب ۱۳۵۷، مبلغی از مشهد در ماه رمضان به کرمان آمد: سید رضا کامیاب. او یکی از گردانندگان اصلی راهپیمایی‌ها و اعتصاب‌های کرمان بود و جوانی به نام قاسم را به جمع طرفداران امام خمینی کشاند.</p>
    <Timeline i0={3} items={[
      { when: "حدود ۱۳۵۶–۵۷", title: "آشنایی با نهضت", text: "با تبلیغ کامیاب جذب جریان انقلاب می‌شود. کامیاب بعدها او را با آیت‌الله خامنه‌ای هم آشنا کرد؛ و در ۷ مرداد ۱۳۶۰ ترور شد." },
      { when: "۱۳۵۷", title: "خیابان‌های کرمان", text: "به گفته‌ی خودش، از گردانندگان راهپیمایی‌ها و اعتصاب‌ها و مبارزه با حکومت شاهنشاهی بوده است." },
      { when: "۱۳۵۸", title: "پیوستن به سپاه", text: "ابتدا در «سپاه افتخاری» و هم‌زمان با کارش در اداره‌ی آب؛ بعد با تشکیل سپاه پاسداران، رسماً به آن پیوست. دوره‌ی آموزش آن‌ها حداکثر ۴۵ روز بود، ولی عملکرد خوبش او را «مربی» کرد." },
      { when: "۱۳۵۸", title: "مأموریت مهاباد", text: "مدتی کوتاه بعد با گروهی از سپاهیان برای کمک به حفظ شهر مهاباد در ناآرامی‌های غرب کشور فرستاده شد." },
      { when: "۱۳۵۹", title: "فرمانده پادگان قدس کرمان", text: "پس از بازگشت از مهاباد تا آغاز جنگ، فرماندهی پادگان قدس سپاه کرمان را بر عهده داشت." },
    ]} />
    <div className="grid2">
      <Callout kind="casual" i={9} title="سپاه یعنی چه؟">سپاه پاسداران انقلاب اسلامی نهادی نظامی است که بعد از انقلاب تشکیل شد تا از آن حفاظت کند. حاج قاسم خودش را «سرباز ولایت» می‌نامید، یعنی پیرو رهبری انقلاب.</Callout>
      <Pull i={10} by="تصویر مستندساز">آدمی که تا دیروز با گچ و سیمان سروکار داشت، حالا باید به دیگران جنگیدن یاد می‌داد.</Pull>
    </div>
  </Page>
);

/* ============ CHAPTER 2 ============ */
export const C2 = () => (
  <Page id="c2" variant="opener">
    <ChapterOpener n={2} teaser="جنگی که او را ساخت: از یک گردان کوچک تا لشکری که به «خط‌شکن» معروف شد." epigraph="در جبهه، رتبه‌ات را نه حکم، که کاری که می‌کنی تعیین می‌کند." />
  </Page>
);

export const C2a = () => (
  <Page id="c2a">
    <Kick><Icon name="shield" size={18} /> فصل ۲ · جبهه</Kick>
    <Title>از گردان <em>تا لشکر</em></Title>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 18, alignItems: "start" }}>
      <div style={{ display: "grid", gap: 8 }}>
        <p className="lead rv" style={d(2)}>جنگ ایران و عراق که شروع شد، او گردانی از نیروهای رزمی کرمان تشکیل داد. گردانی که کمی بعد تیپ و در نهایت «لشکر ۴۱ ثارالله» شد.</p>
        <p className="rv" style={d(3)}>فرماندهی‌اش را محسن رضایی، فرمانده وقت سپاه، ابلاغ کرد. حکم را ۱۳۶۰ و تشکیل رسمی لشکر را ۱۳۶۱ نوشته‌اند. لشکر او نیروهایی از سه استان کرمان، سیستان‌وبلوچستان و هرمزگان داشت.</p>
        <p className="rv" style={d(4)}>یک نکته‌ی صادقانه: تا عملیات رمضان، یگان او بیشتر نقش پشتیبانی داشت. یعنی همه‌چیز از همان ابتدا درخشان نبود؛ پله‌پله بالا آمد.</p>
        <div className="grid2" style={{ gap: 8 }}>
          <Stat to={3} label="استان در یک لشکر" icon="map" i={5} />
          <Stat to={15} label="سال فرماندهی لشکر (۱۳۶۱–۱۳۷۶)" icon="clock" i={6} />
        </div>
        <Callout kind="casual" i={7} title="«خط‌شکن» یعنی چه؟">لشکری که در عملیات‌ها جلوی صف می‌رود و اول از همه خط دفاعی دشمن را می‌شکند تا راه برای بقیه باز شود.</Callout>
      </div>
      <Fig cap="الگوریتم رشد یک یگان" tag="الگوریتم ۱" i={3} style={{ padding: "10px 6px" }}>
        <Flow i0={4} nodes={[
          { k: "start", t: "آغاز جنگ", sub: "۱۳۵۹" },
          { t: "تشکیل گردان", sub: "از نیروهای رزمی کرمان" },
          { t: "ارتقا به تیپ", sub: "پیش از فتح‌المبین؛ پشتیبانی تا رمضان" },
          { k: "dec", t: "آماده‌ی مأموریت بزرگ‌تر؟", side: "نه: تجربه‌ی بیشتر و برگشت به گام ۳", label: "بله" },
          { t: "لشکر ۴۱ ثارالله", sub: "کرمان + سیستان‌وبلوچستان + هرمزگان" },
          { k: "end", t: "فرماندهی تا ۱۳۷۶", sub: "لقب: خط‌شکن" },
        ]} />
      </Fig>
    </div>
  </Page>
);

export const C2b = () => (
  <Page id="c2b">
    <Kick><Icon name="flag" size={18} /> فصل ۲ · جبهه</Kick>
    <Title>عملیات‌هایی که <em>نامش را ساخت</em></Title>
    <p className="lead rv" style={d(2)}>اگر جنگ را یک دانشگاه هشت‌ساله بدانیم، این‌ها مهم‌ترین «کلاس‌های» او بودند. در جدول زیر، نقش او را در هر عملیات می‌بینید؛ و مهم‌تر، بهایی که پرداخت.</p>
    <table className="tbl rv" style={d(3)}>
      <caption>جدول ۱ · عملیات‌های جنگ و نقش او</caption>
      <thead><tr><th>عملیات</th><th>سال</th><th>نقش او / یگانش</th></tr></thead>
      <tbody>
        <tr><td>طریق‌القدس</td><td>۱۳۶۰</td><td>بر اثر انفجار خمپاره، از ناحیه‌ی دست و شکم مجروح شد.</td></tr>
        <tr><td>بستان</td><td>۱۳۶۰</td><td>از ناحیه‌ی شکم مجروح شد.</td></tr>
        <tr><td>فتح‌المبین</td><td>۱۳۶۱</td><td>یگانش پیش از آن به سطح تیپ ارتقا یافت؛ او به جلسه‌ی فرماندهان راه پیدا کرد.</td></tr>
        <tr><td>رمضان</td><td>۱۳۶۱</td><td>تیپ او بیشتر نقش پشتیبانی داشت.</td></tr>
        <tr><td>والفجر ۸</td><td>۱۳۶۴</td><td>از فرماندهان عملیات.</td></tr>
        <tr><td>کربلای ۴</td><td>۱۳۶۵</td><td>از فرماندهان عملیات.</td></tr>
        <tr><td>کربلای ۵</td><td>۱۳۶۵</td><td>از فرماندهان عملیات.</td></tr>
      </tbody>
    </table>
    <Fig cap="عملیات‌ها روی محور زمان" tag="نمودار ۳" i={4}>
      <svg viewBox="0 0 640 120" width="100%" style={{ display: "block" }}>
        <line x1="30" y1="62" x2="610" y2="62" stroke="currentColor" strokeOpacity=".25" strokeWidth="4" strokeLinecap="round" />
        <line className="flowline" x1="610" y1="62" x2="30" y2="62" stroke="var(--acc)" strokeWidth="4" strokeLinecap="round" />
        {[["۱۳۶۰", 570, "طریق‌القدس · بستان", 0], ["۱۳۶۱", 470, "فتح‌المبین · رمضان", 1], ["۱۳۶۴", 230, "والفجر ۸", 0], ["۱۳۶۵", 90, "کربلای ۴ و ۵", 1]].map(([y, x, l, up], i) => (
          <g key={i}>
            <circle cx={x as number} cy="62" r="11" fill="var(--paper)" stroke="var(--acc2)" strokeWidth="5" className="a-pulse" style={{ transformOrigin: `${x}px 62px`, animationDelay: `${i * 0.3}s` }} />
            <text x={x as number} y={up ? 100 : 36} textAnchor="middle" fontSize="14" fontWeight="800" fill="currentColor">{l}</text>
            <text x={x as number} y={up ? 117 : 22} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--acc2)">{y}</text>
          </g>
        ))}
      </svg>
    </Fig>
    <div className="grid2">
      <Callout kind="casual" i={5} title="«دفاع مقدس» یعنی چه؟">اسم رسمی هشت سال جنگ ایران و عراق (۱۳۵۹ تا ۱۳۶۷) در ایران. «مقدس» چون جنگ را دفاع از کشور و دین می‌دانند.</Callout>
      <Callout kind="behind" i={6} title="قیمت میدان">او چند بار مجروح شد و یک‌بار جراحتش شدید بود. یعنی فرمانده‌ای که فقط از پشت نقشه فرمان نمی‌داد؛ جای زخمش را هم با خودش داشت.</Callout>
    </div>
  </Page>
);

export const C2c = () => (
  <Page id="c2c">
    <Kick><Icon name="map" size={18} /> فصل ۲ · جبهه</Kick>
    <Title>مرزبان <em>شرق</em></Title>
    <p className="lead rv" style={d(2)}>جنگ در ۱۳۶۷ تمام شد، ولی کار او نه. لشکر ۴۱ ثارالله به کرمان برگشت و با دشمنی تازه رو‌به‌رو شد: گروه‌های مسلح و قاچاقچیان موادمخدر که از مرزهای شرقی کشور رفت‌وآمد می‌کردند.</p>
    <Fig cap="مرز شرقی؛ جاهایی که امنیتش را برقرار کرد (نقشه‌ی ذهنی، نه مقیاس‌دار)" tag="اینفوگرافیک ۳" i={3}>
      <svg viewBox="0 0 640 330" width="100%" style={{ display: "block" }}>
        <path className="flowline" d="M520 50 L440 100 L380 135" stroke="var(--acc)" strokeWidth="4" fill="none" />
        <path className="flowline" d="M380 135 C 420 200, 480 280, 520 320" stroke="var(--acc)" strokeWidth="4" fill="none" />
        <path className="flowline" d="M520 320 C 540 290, 560 280, 565 255" stroke="var(--acc)" strokeWidth="4" fill="none" />
        <path className="flowline" d="M380 135 C 300 170, 240 220, 205 250 L 135 295" stroke="var(--acc3)" strokeWidth="4" fill="none" />
        {[[520, 50, "تایباد"], [440, 100, "قائن"], [380, 135, "بیرجند"], [520, 320, "زاهدان"], [565, 252, "زابل"], [205, 250, "شهداد"], [135, 295, "کرمان"]].map(([x, y, l], i) => (
          <g key={i}>
            <circle cx={x as number} cy={y as number} r="22" fill="var(--acc2)" opacity=".25" className="a-pulse" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${i * 0.25}s` }} />
            <circle cx={x as number} cy={y as number} r="9" fill="var(--acc)" stroke="var(--paper)" strokeWidth="3" />
            <text x={(x as number) + 16} y={(y as number) + 5} fontSize="15" fontWeight="800" fill="currentColor">{l}</text>
          </g>
        ))}
        <text x="20" y="40" fontSize="13.5" fill="currentColor" opacity=".7">افغانستان ←</text>
        <text x="20" y="310" fontSize="13.5" fill="currentColor" opacity=".7">← پاکستان</text>
      </svg>
    </Fig>
    <p className="rv" style={d(4)}>به گفته‌ی یکی از فرماندهان وقت منطقه، او برای برقراری امنیت از تایباد تا زابل و زاهدان تلاش کرد؛ جاده‌ی بیرجند–قائن و بیرجند–زاهدان را امن کرد و راه بیرجند به کرمان در کویر سوزان شهداد را از اشرار پاک‌سازی کرد.</p>
    <h3 className="sub rv" style={d(5)}><Icon name="layers" size={20} /> سه تجربه، یک رزومه</h3>
    <div className="grid3">
      {[["shield", "هشت سال جنگ", "فرماندهی در بزرگ‌ترین عملیات‌ها"], ["target", "مرز و موادمخدر", "نبرد روزمره با باندهای مسلح"], ["map", "ناآرامی‌های غرب", "تجربه‌ی مهاباد و کردستان"]].map(([ic, t, s], i) => (
        <div className="card rv center" style={d(6 + i)} key={t}>
          <div style={{ color: "var(--acc2)" }}><Icon name={ic} size={30} anim="bob" /></div>
          <b style={{ fontSize: 16.5 }}>{t}</b>
          <div style={{ fontSize: 14.5, color: "var(--soft)", lineHeight: 1.7 }}>{s}</div>
        </div>
      ))}
    </div>
    <Callout i={9} title="چرا او را برگزیدند؟">در ۱۳۷۶ وقتی لازم شد کسی فرماندهی نیروی برون‌مرزی سپاه را بگیرد، همین سه تجربه به رزومه‌ی او وزن داد. قدمِ بعدی، فصل بعد است.</Callout>
  </Page>
);
