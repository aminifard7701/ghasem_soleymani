import { Bars, Callout, ChapterOpener, Count, Fig, Flow, FlowH, Icon, Kick, Page, Pull, Stat, Timeline, Title, d } from "./ui";
/* ============ CHAPTER 3 ============ */
export const C3 = () => (
  <Page id="c3" variant="opener">
    <ChapterOpener n={3} teaser="از ۱۳۷۶ به بعد، میدان کارش دیگر یک استان یا یک مرز نبود؛ منطقه‌ای بود با چند کشور و چند جبهه." epigraph="میدان بهترین کلاسِ درس است؛ به شرط آن‌که خودت در آن باشی." />
  </Page>
);

export const C3a = () => (
  <Page id="c3a">
    <Kick><Icon name="compass" size={18} /> فصل ۳ · نیروی قدس</Kick>
    <Title>نیروی قدس <em>چیست؟</em></Title>
    <p className="lead rv" style={d(2)}>سپاه پاسداران پنج نیروی اصلی دارد. یکی‌شان «نیروی قدس» است؛ شاخه‌ی برون‌مرزی سپاه که مأموریت‌هایش بیرون از مرزهای ایران است. در ۱۳۶۹ به ساختار سپاه اضافه شد.</p>
    <Fig cap="ساختار نیروهای سپاه پاسداران" tag="اینفوگرافیک ۴" i={3}>
      <div style={{ textAlign: "center" }}>
        <div className="fn start" style={{ display: "inline-block", fontSize: 17 }}>سپاه پاسداران انقلاب اسلامی</div>
        <div style={{ width: 2, height: 16, background: "var(--acc)", margin: "0 auto" }} />
        <div style={{ height: 2, background: "var(--acc)", margin: "0 10%" }} />
      </div>
      <div className="grid4" style={{ gridTemplateColumns: "repeat(5,1fr)", marginTop: 0 }}>
        {[["layers", "زمینی"], ["plane", "هوافضا"], ["nav", "دریایی"], ["compass", "قدس"], ["users", "بسیج"]].map(([ic, t], i) => {
          const on = t === "قدس";
          return (
            <div key={t} className="rv" style={{ ...d(4 + i), textAlign: "center", paddingTop: 0 }}>
              <div style={{ width: 2, height: 12, background: "var(--acc)", margin: "0 auto" }} />
              <div style={{ borderRadius: 14, padding: "10px 4px", background: on ? "var(--acc2)" : "var(--paper)", color: on ? "#fff" : "var(--ink)", border: `2px solid ${on ? "var(--acc2)" : "var(--acc)"}`, boxShadow: on ? "0 8px 22px rgba(184,134,27,.5)" : "none" }}>
                <Icon name={ic} size={26} anim={on ? "spin" : "float"} /><div style={{ fontWeight: 800, fontSize: 15.5 }}>{t}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Fig>
    <p className="rv" style={d(9)}>نخستین فرمانده‌ی این نیرو احمد وحیدی بود. در سال ۱۳۷۶، هم‌زمان با اوج‌گیری طالبان در افغانستان، رهبر جمهوری اسلامی، قاسم سلیمانی را به این سمت گماشت. او تا آخرین روز عمرش این مسئولیت را داشت و پس از او اسماعیل قاآنی فرمانده شد.</p>
    <Fig cap="مدت فرماندهی (سال)" tag="نمودار ۴" i={10}>
      <Bars data={[{ l: "احمد وحیدی (۱۳۶۹–۱۳۷۶)", v: 7, c: "#3b82a0", c2: "#8cc4dc" }, { l: "قاسم سلیمانی (۱۳۷۶–۱۳۹۸)", v: 22, c: "#0f8a6c", c2: "#5fd1b0" }]} max={24} unit=" سال" />
    </Fig>
    <Callout kind="casual" i={11} title="«قدس» یعنی؟">قدس همان بیت‌المقدس است. اسم نیرو را از آن گرفته‌اند. اما «برون‌مرزی» ساده‌اش این است: کارش بیرون از کشور است؛ جایی که باید با نیروها و مردم کشورهای دیگر همکاری کنی.</Callout>
  </Page>
);

export const C3b = () => (
  <Page id="c3b">
    <Kick><Icon name="handshake" size={18} /> فصل ۳ · نیروی قدس</Kick>
    <Title>افغانستان؛ <em>اعتماد پیش از اسلحه</em></Title>
    <p className="lead rv" style={d(2)}>اولین امتحان جدی او در سمت تازه، افغانستانِ زیر سایه‌ی طالبان بود. او با مجاهدان افغان از جمله احمدشاه مسعود همکاری می‌کرد و فیلمی از حضور و دیدارش با مسعود در دره‌ی پنجشیر منتشر شده است.</p>
    <Timeline compact i0={3} items={[
      { when: "۱۳۷۶", title: "اوج‌گیری طالبان", text: "او تازه فرمانده‌ی نیروی قدس شده است." },
      { when: "۱۳۷۷", title: "بحران دیپلمات‌ها", text: "ده دیپلمات و یک خبرنگار ایرانی در افغانستان کشته شدند. روابط به‌شدت خراب شد و ایران نیروی بسیاری کنار مرز مستقر کرد." },
      { when: "پس از بحران", title: "آرام کردن تنش", text: "به‌جای درگیری مستقیم، حمایت از ائتلاف شمال را پی گرفت و تنش را بدون خشونت بیشتر پایین آورد." },
      { when: "۱۳۸۰", title: "پس از ۱۱ سپتامبر", text: "گفت‌وگوهای دیپلمات‌های ایران و آمریکا در ژنو درباره‌ی دشمن مشترک (طالبان) برگزار شد." },
    ]} />
    <Fig cap="رمز موفقیت او در افغانستان، به گفته‌ی نظامیان افغان" tag="الگوریتم ۲" i={8}>
      <FlowH i0={9} steps={[{ icon: "handshake", t: "صمیمیت", sub: "شخصیتی گرم و بی‌تکلف" }, { icon: "link", t: "اعتماد", sub: "جلب نظر طرف مقابل" }, { icon: "flag", t: "آتش‌بس", sub: "زمینه‌سازی توافق" }, { icon: "users", t: "همکاری", sub: "میان نیروها" }]} />
    </Fig>
    <div className="grid2">
      <Callout kind="casual" i={13} title="ائتلاف شمال؟">اتحادی از گروه‌های افغان بود که در شمال افغانستان با طالبان می‌جنگیدند. احمدشاه مسعود از چهره‌های اصلی آن بود.</Callout>
      <Callout kind="behind" i={14}>بعد از جنگ‌های داخلی افغانستان، او اقداماتی هم برای بازسازی آنجا انجام داد. یعنی تصویرش فقط «فرمانده‌ی جنگ» نبود؛ در این سال‌ها بیشتر شبیه یک «میانجی» دیده می‌شد.</Callout>
    </div>
  </Page>
);

export const C3c = () => (
  <Page id="c3c">
    <Kick><Icon name="globe" size={18} /> فصل ۳ · نیروی قدس</Kick>
    <Title>لبنان <em>و فلسطین</em></Title>
    <p className="lead rv" style={d(2)}>دو صحنه‌ی دیگر از کار او، در مرز اسرائیل بود: جنوب لبنان و نوار غزه. دو جنگ، با دو عدد معروف: ۳۳ روز و ۲۲ روز.</p>
    <div className="grid2">
      <div className="card rv" style={d(3)}>
        <h3 className="sub"><Icon name="shield" size={20} anim="pulse" /> لبنان</h3>
        <div className="stat" style={{ margin: "6px 0" }}><div className="sv"><Count to={33} /> روز</div><div className="sl">جنگ ۳۳ روزه، تابستان ۱۳۸۵ (۲۰۰۶)</div></div>
        <p style={{ fontSize: 15.5, margin: 0 }}>در جریان حمله‌ی اسرائیل به لبنان، او در ضاحیه‌ی جنوبی بیروت و در اتاق مرکزی فرماندهی عملیات حزب‌الله حضور داشت. حزب‌الله، گروه مسلح و سیاسی شیعه‌ی لبنان است.</p>
      </div>
      <div className="card rv" style={d(4)}>
        <h3 className="sub"><Icon name="flag" size={20} anim="pulse" /> فلسطین</h3>
        <div className="stat" style={{ margin: "6px 0" }}><div className="sv"><Count to={22} /> روز</div><div className="sl">جنگ ۲۲ روزه‌ی غزه، زمستان ۱۳۸۷</div></div>
        <p style={{ fontSize: 15.5, margin: 0 }}>به گفته‌ی یکی از رهبران حماس، او رابطه‌ای عمیق با این جنبش داشت و از مقاومت فلسطین حمایت می‌کرد. بر همین اساس گفته می‌شود حماس را به سلاح‌های پیشرفته مجهز کرد.</p>
      </div>
    </div>
    <p className="rv" style={d(5)}>همچنین نقل شده تونل‌های زیرزمینی که برای مقابله با اسرائیل حفر شد، از طرح‌های عملیاتی عماد مغنیه، فرمانده‌ی حزب‌الله، و قاسم سلیمانی بوده است.</p>
    <Fig cap="جغرافیای کار؛ از تهران تا مرز اسرائیل" tag="اینفوگرافیک ۵" i={6}>
      <FlowH i0={7} steps={[{ icon: "pin", t: "تهران", sub: "مرکز تصمیم" }, { icon: "pin", t: "بغداد", sub: "عراق" }, { icon: "pin", t: "دمشق", sub: "سوریه" }, { icon: "pin", t: "بیروت", sub: "لبنان" }, { icon: "pin", t: "غزه", sub: "فلسطین" }]} />
    </Fig>
    <div className="grid2">
      <Callout kind="casual" i={12} title="«محور مقاومت» چیست؟">اسمی است که ایران و همپیمانانش (مثل حزب‌الله و حماس و گروه‌های عراقی و یمنی) برای اتحاد خودشان در برابر اسرائیل و آمریکا به کار می‌برند.</Callout>
      <Callout kind="behind" i={13} title="یک یادآوری">این‌ها روایت‌های نزدیک به او و متحدانش است. طرف مقابل، یعنی اسرائیل و آمریکا، حضور او را تهدید می‌دانستند و روایت دیگری دارند (ص ۴۰).</Callout>
    </div>
  </Page>
);

const TRAITS: [string, string][] = [["heart", "اخلاص"], ["shield", "شجاعت"], ["flame", "شهادت‌طلبی"], ["dome", "ارادت به اهل‌بیت"], ["flag", "ولایت‌مداری"], ["moon", "معنویت"], ["target", "نبوغ نظامی"], ["clock", "نظم و انضباط"], ["users", "مردمی بودن"]];
export const C3d = () => (
  <Page id="c3d">
    <Kick><Icon name="route" size={18} /> فصل ۳ · نیروی قدس</Kick>
    <Title>روش کار <em>حاج قاسم</em></Title>
    <p className="lead rv" style={d(2)}>اگر گزارش‌های مختلف را کنار هم بگذاریم، یک الگوی تکرارشونده می‌بینیم. این نتیجه‌ی من، به‌عنوان مستندساز است، نه یک سند رسمی.</p>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 330px", gap: 16, alignItems: "start" }}>
      <div style={{ display: "grid", gap: 9 }}>
        <p className="rv" style={d(3)}>اول از همه، <b>حضور</b>. او را در پنجشیر، ضاحیه‌ی بیروت، آمرلی و بوکمال دیده‌اند؛ یعنی دقیقاً جایی که خطر بود.</p>
        <p className="rv" style={d(4)}>دوم، <b>مردمِ محلی</b>. به‌جای فرستادن نیرو از بیرون، سازمان‌دادن نیروهای محلی و مشاوره دادن به آن‌ها: حشد الشعبی و ارتش عراق و پیشمرگه‌ها در عراق، نیروهای دفاع ملی در سوریه.</p>
        <p className="rv" style={d(5)}>سوم، <b>رابطه</b>. نظامیان افغان می‌گفتند شخصیتی صمیمی دارد و به‌راحتی اعتماد جلب می‌کند. جنگ‌ها را با اسلحه نمی‌بُرد؛ اول با رابطه می‌برد.</p>
        <Callout kind="casual" i={6}>به زبان ساده: اول برو آنجا، بعد با آدم‌ها دوست شو، بعد کمک کن خودشان کار را دست بگیرند. نه جنگ از راه دور، نه فرماندهی از پشت میز.</Callout>
        <h3 className="sub rv" style={d(7)}><Icon name="star" size={18} /> ویژگی‌های پرتکرار</h3>
        <div className="chips">
          {TRAITS.map(([ic, t], i) => (<span key={t} className="chip rv" style={d(8 + i * 0.5)}><Icon name={ic} size={16} anim="pulse" />{t}</span>))}
        </div>
      </div>
      <Fig cap="گردش‌کار یک مأموریت" tag="الگوریتم ۳" i={3} style={{ padding: "10px 6px" }}>
        <Flow i0={4} nodes={[
          { k: "start", t: "بحران در یک کشور دوست" },
          { t: "رفتن به خود میدان", sub: "حضور شخصی" },
          { t: "دیدار با فرماندهان و بزرگان محلی" },
          { t: "ساختن اعتماد", sub: "صمیمیت و احترام" },
          { k: "dec", t: "نیروی محلی سازمان‌یافته هست؟", side: "نه: سازمان‌دادن نیروی مردمی (حشد، دفاع ملی)", label: "بله" },
          { t: "مشاوره و پشتیبانی", sub: "تصمیم با نیروی محلی؛ زمینه‌ی آتش‌بس" },
          { k: "end", t: "میدان در دست نیروی محلی" },
        ]} />
      </Fig>
    </div>
  </Page>
);

/* ============ CHAPTER 4 ============ */
export const C4 = () => (
  <Page id="c4" variant="opener">
    <ChapterOpener n={4} teaser="گروهی که ادعا می‌کرد خلافت دارد، بغداد را تا لبه‌ی سقوط برد. او چه کرد و چگونه؟" epigraph="تاریخ را آن‌ها می‌نویسند که در لحظه‌ی خطر حاضر بودند." />
  </Page>
);

export const C4a = () => (
  <Page id="c4a">
    <Kick><Icon name="flame" size={18} /> فصل ۴ · روزهای داعش</Kick>
    <Title>داعش از کجا <em>آمد؟</em></Title>
    <p className="lead rv" style={d(2)}>داعش گروهی تکفیری بود که بعد از سقوط صدام حسین در عراق و در خلأ قدرتِ ناشی از آن سر برآورد. سال‌ها در گوشه‌وکنار فعال بود، تا این‌که ناگهان بزرگ شد.</p>
    <div className="grid2" style={{ alignItems: "center" }}>
      <div className="stat rv" style={{ ...d(3), padding: "20px 10px", background: "linear-gradient(135deg,var(--hero-a),var(--hero-b))", color: "#fff", border: 0 }}>
        <div style={{ fontSize: 14, color: "#f3d98a", fontWeight: 800 }}>روزی که همه‌چیز عوض شد</div>
        <div style={{ fontSize: 50, fontWeight: 900, lineHeight: 1.4 }}>۲۰ خرداد ۱۳۹۳</div>
        <div style={{ fontSize: 15, opacity: .9 }}>(ژوئن ۲۰۱۴) · سقوط موصل</div>
      </div>
      <div className="rv" style={d(4)}>
        <p style={{ margin: 0 }}>موصل، یکی از بزرگ‌ترین شهرهای عراق، به تصرف داعش درآمد و بغداد تا مرز سقوط پیش رفت. دنیا غافلگیر شد؛ اما به روایت یک کارشناس مسائل منطقه، او حدود شش ماه پیش‌تر درباره‌ی گروه‌های تکفیری در استان‌های غربی عراق به مقام‌های عراقی هشدار داده بود.</p>
      </div>
    </div>
    <h3 className="sub rv" style={d(5)}><Icon name="alert" size={20} /> چهار عامل ظهور</h3>
    <div className="grid4">
      {[["users", "خلأ قدرت", "بعد از سقوط صدام"], ["flame", "گروه‌های تکفیری", "پیش‌تر در عراق فعال"], ["globe", "حمایت‌های خارجی", "به روایت منابع نزدیک به او"], ["alert", "ارتش غافل", "باور نمی‌کردند چنین خطری باشد"]].map(([ic, t, s], i) => (
        <div className="card rv center" key={t} style={d(6 + i)}>
          <div style={{ color: "var(--acc3)" }}><Icon name={ic} size={28} anim="float" /></div>
          <b style={{ fontSize: 15.5 }}>{t}</b>
          <div style={{ fontSize: 13.5, color: "var(--soft)", lineHeight: 1.6 }}>{s}</div>
        </div>
      ))}
    </div>
    <Callout kind="casual" i={10} title="تکفیری یعنی چه؟">تکفیری کسی است که هر مسلمانی را که مثل خودش فکر نکند «کافر» اعلام می‌کند و اجازه‌ی کشتنش را می‌دهد. داعش هم از همین جنس بود و قربانیانش از هر مذهبی بودند.</Callout>
    <Callout kind="behind" i={11}>در آن روزها خیلی‌ها باور نمی‌کردند ارتش عراق از پس چنین گروهی برنیاید. مستندساز می‌داند که «پیش‌بینیِ درست» همیشه به معنی «شنیده شدن» نیست.</Callout>
    <Timeline compact i0={12} items={[
      { when: "پیش از ۱۳۹۳", title: "هشدار به دولت و ارتش عراق" },
      { when: "۲۰ خرداد ۱۳۹۳", title: "سقوط موصل؛ خطر برای بغداد" },
    ]} />
  </Page>
);

export const C4b = () => (
  <Page id="c4b">
    <Kick><Icon name="scroll" size={18} /> فصل ۴ · روزهای داعش</Kick>
    <Title>یک دیدار، <em>یک فتوا</em></Title>
    <p className="lead rv" style={d(2)}>وقتی موصل افتاد و بغداد در خطر بود، یک دیدار همه‌چیز را عوض کرد: دیدار او با آیت‌الله سید علی سیستانی، از بزرگ‌ترین مراجع تقلید عراق.</p>
    <p className="rv" style={d(3)}>پس از آن دیدار، آیت‌الله سیستانی فتوای «جهاد کفایی» علیه داعش را صادر کرد. فتوا یک نکته‌ی ساده داشت: همه‌ی مردم موظف نبودند بجنگند، اما باید به‌اندازه‌ی کافی نیرو برای دفع خطر آماده می‌شد.</p>
    <Fig cap="از سقوط تا حشد؛ زنجیره‌ی حوادث" tag="الگوریتم ۴" i={4}>
      <FlowH i0={5} steps={[{ icon: "alert", t: "سقوط موصل", sub: "خرداد ۱۳۹۳" }, { icon: "handshake", t: "دیدار با مرجع", sub: "سلیمانی و سیستانی" }, { icon: "scroll", t: "فتوای جهاد کفایی" }, { icon: "users", t: "هزاران داوطلب", sub: "از همه‌ی اقشار" }, { icon: "shield", t: "حشد الشعبی", sub: "کنار ارتش عراق" }]} />
    </Fig>
    <div className="grid2">
      <Callout kind="casual" i={10} title="جهاد کفایی؟">در فقه شیعه، یعنی وظیفه‌ای که اگر عده‌ی کافی انجامش دهند، از دوش بقیه برداشته می‌شود. مثل نجات‌غریق: اگر چند نفر برسند و غریق را نجات دهند، بقیه تکلیفی ندارند.</Callout>
      <Callout kind="casual" i={11} title="مرجع تقلید؟">عالمی دینی که مردم در مسائل شرعی از او پیروی می‌کنند. سخنش در میان میلیون‌ها نفر وزن دارد.</Callout>
    </div>
    <p className="rv" style={d(12)}>او با سازمان‌دادن بخشی از نیروهای حشد الشعبی، یعنی بسیج مردمی عراق، نقش مؤثری در بیرون راندن داعش از عراق داشت. حیدر العبادی، نخست‌وزیر وقت عراق، از او به‌عنوان یکی از اصلی‌ترین متحدان عراق در مبارزه با داعش یاد کرد.</p>
    <Pull i={13} by="تعبیر مستندساز">وقتی کشوری در لبه‌ی سقوط است، گاهی یک دیدار از یک لشکر مهم‌تر است.</Pull>
  </Page>
);

export const C4c = () => (
  <Page id="c4c">
    <Kick><Icon name="map" size={18} /> فصل ۴ · روزهای داعش</Kick>
    <Title>عراق؛ <em>چهار شهر، چهار نبرد</em></Title>
    <p className="lead rv" style={d(2)}>او در بسیاری از عملیات‌ها به حشد الشعبی، ارتش عراق و نیروهای اقلیم کردستان «مشاوره» داد. دقت کنید: نوشته‌ها از مشاوره می‌گویند، نه فرماندهی مستقیم.</p>
    <table className="tbl rv" style={d(3)}>
      <caption>جدول ۲ · شهرهایی که نامشان با او گره خورد</caption>
      <thead><tr><th>شهر</th><th>نقش گزارش‌شده</th></tr></thead>
      <tbody>
        <tr><td>آمرلی</td><td>شهر کوچکی در استان صلاح‌الدین که محاصره شده بود؛ آزادسازی آن با مشاوره‌ی او انجام شد.</td></tr>
        <tr><td>سامرا</td><td>نبرد با داعش در اطراف شهر زیارتی سامرا؛ عملیات «بلد» در شهریور ۱۳۹۳.</td></tr>
        <tr><td>تکریت</td><td>بازپس‌گیری شهر از داعش (حدود ۲۰۱۵).</td></tr>
        <tr><td>اربیل</td><td>جلوگیری از نفوذ داعش به شهر اربیل در شمال عراق.</td></tr>
      </tbody>
    </table>
    <Fig cap="سپرِ شهرهای زیارتی" tag="اینفوگرافیک ۶" i={4}>
      <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "8px 0" }}>
        {[["dome", "سامرا"], ["dome", "کربلا"], ["dome", "نجف"]].map(([ic, t], i) => (
          <div key={t} className="rv center" style={d(5 + i)}>
            <div style={{ position: "relative", width: 96, height: 96, display: "grid", placeItems: "center", color: "var(--acc)" }}>
              <div className="pulse-ring" style={{ inset: 0, borderColor: "var(--acc2)" }} />
              <Icon name="shield" size={90} stroke={1.2} anim="pulse" style={{ position: "absolute", opacity: .35 }} />
              <Icon name={ic} size={42} anim="float" />
            </div>
            <b style={{ fontSize: 17 }}>{t}</b>
          </div>
        ))}
      </div>
      <p style={{ textAlign: "center", margin: 0, fontSize: 15 }}>از دستاوردهایی که برایش برمی‌شمارند: دور ساختن تهدید داعش از سامرا، نجف و کربلا.</p>
    </Fig>
    <div className="grid2">
      <Callout kind="casual" i={8} title="پیشمرگه؟">نیروهای مسلح اقلیم کردستان عراق. پیشمرگ در کردی یعنی «کسی که پیشِ مرگ می‌رود».</Callout>
      <Callout i={9} title="چرا شهرهای زیارتی؟">سامرا، نجف و کربلا برای شیعیان جهان مقدس‌اند؛ خطر برای این شهرها، خطر برای میلیون‌ها زائر بود.</Callout>
    </div>
  </Page>
);

export const C4d = () => (
  <Page id="c4d">
    <Kick><Icon name="shield" size={18} /> فصل ۴ · روزهای داعش</Kick>
    <Title>سوریه؛ <em>مدافعان حرم</em></Title>
    <p className="lead rv" style={d(2)}>در سوریه هم همان فرمول تکرار شد: سازمان‌دادن نیروهای محلی. او «نیروهای دفاع ملی» سوریه را سازمان داد.</p>
    <p className="rv" style={d(3)}>از ۲۰۱۱ به بعد، نیروهایی که با او مرتبط بودند و به «مدافعان حرم» معروف شدند، راهی سوریه شدند؛ از جمله «لشکر فاطمیون» که عمدتاً از افغان‌ها بود و «لشکر زینبیون» که عمدتاً از پاکستانی‌ها بود. اسم «مدافعان حرم» از همین‌جا آمده: دفاع از حرم‌های مقدس، مثل حرم حضرت زینب (س) در دمشق.</p>
    <h3 className="sub rv" style={d(4)}><Icon name="flag" size={20} /> سه شهری که نامشان در کارنامه‌اش آمده</h3>
    <div className="grid3">
      {[["القصیر", "شهری در استان حمص", "flag"], ["تدمر", "شهر تاریخیِ جنوب‌شرقی حمص", "landmark"], ["بوکمال", "شهر مرزی، نزدیک عراق؛ آخرین پایگاه بزرگ داعش", "target"]].map(([t, s, ic], i) => (
        <div key={t} className="card rv center" style={d(5 + i)}>
          <div style={{ color: "var(--acc2)" }}><Icon name={ic} size={34} anim="bob" /></div>
          <div style={{ fontSize: 22, fontWeight: 900, color: "var(--acc)" }}>{t}</div>
          <div style={{ fontSize: 14.5, color: "var(--soft)", lineHeight: 1.75 }}>{s}</div>
        </div>
      ))}
    </div>
    <Fig cap="دو کشور، یک تهدید" tag="اینفوگرافیک ۷" i={9}>
      <svg viewBox="0 0 640 150" width="100%" style={{ display: "block" }}>
        <rect x="40" y="30" width="230" height="90" rx="16" fill="var(--acc)" opacity=".15" stroke="var(--acc)" strokeWidth="2" />
        <rect x="370" y="30" width="230" height="90" rx="16" fill="var(--acc2)" opacity=".15" stroke="var(--acc2)" strokeWidth="2" />
        <text x="155" y="68" textAnchor="middle" fontSize="22" fontWeight="900" fill="currentColor">سوریه</text>
        <text x="155" y="95" textAnchor="middle" fontSize="14" fill="currentColor">دفاع ملی · مدافعان حرم</text>
        <text x="485" y="68" textAnchor="middle" fontSize="22" fontWeight="900" fill="currentColor">عراق</text>
        <text x="485" y="95" textAnchor="middle" fontSize="14" fill="currentColor">حشد الشعبی · ارتش · پیشمرگه</text>
        <path className="flowline" d="M270 75 L370 75" stroke="var(--acc3)" strokeWidth="4" />
        <circle cx="320" cy="75" r="22" fill="var(--paper)" stroke="var(--acc3)" strokeWidth="3" className="a-pulse" style={{ transformOrigin: "320px 75px" }} />
        <text x="320" y="81" textAnchor="middle" fontSize="16" fontWeight="900" fill="var(--acc3)">داعش</text>
      </svg>
    </Fig>
    <Callout kind="behind" i={10} title="دو روی یک سکه">ستایشگران این حضور را دفاع از زیارتگاه‌ها و مردم می‌دانند؛ منتقدان آن را مداخله در جنگ داخلی سوریه (فصل ۸). مستندساز هر دو دوربین را روشن گذاشته است.</Callout>
  </Page>
);

export const C4e = () => (
  <Page id="c4e">
    <Kick><Icon name="clock" size={18} /> فصل ۴ · روزهای داعش</Kick>
    <Title>وعده‌ی <em>سه‌ماهه</em></Title>
    <p className="lead rv" style={d(2)}>۳۰ شهریور ۱۳۹۶، او وعده داد کمتر از سه ماه دیگر پایان حکومت داعش در کره‌ی زمین را اعلام می‌کند. وعده‌ای بزرگ، آن هم وقتی هنوز آخرین شهرهای مهم در دست داعش بود.</p>
    <div className="grid3">
      <Stat to={90} label="سقفِ وعده (روز)" icon="calendar" i={3} />
      <Stat to={60} label="مدتی که طول کشید (روز)" icon="check" i={4} />
      <Stat to={30} label="روز زودتر از وعده" icon="star" i={5} />
    </div>
    <Fig cap="شمارش معکوس؛ وعده در برابر واقعیت" tag="نمودار ۵" i={6}>
      <Bars data={[{ l: "سقف وعده‌ی سه‌ماهه", v: 90, c: "#b6452c", c2: "#e58a6e" }, { l: "از وعده تا اعلام پایان", v: 60, c: "#0f8a6c", c2: "#5fd1b0" }]} max={90} unit=" روز" />
    </Fig>
    <Timeline compact i0={7} items={[
      { when: "۳۰ شهریور ۱۳۹۶", title: "وعده‌ی علنی", text: "«کمتر از سه ماه دیگر» پایان حکومت داعش را اعلام می‌کنم." },
      { when: "آبان ۱۳۹۶", title: "بوکمال آزاد می‌شود", text: "آخرین شهر مهم نزدیک مرز عراق از داعش پس گرفته شد." },
      { when: "۳۰ آبان ۱۳۹۶", title: "نامه به رهبر", text: "پایان سیطره‌ی داعش را در نامه‌ای رسماً اعلام کرد و از برافراشته شدن پرچم سوریه در بوکمال خبر داد." },
    ]} />
    <Pull i={11} by="پاسخ رهبر جمهوری اسلامی به نامه">شما با متلاشی ساختن تودهٔ سرطانی و مهلک داعش، نه‌فقط به کشورهای منطقه و به جهان اسلام بلکه به همهٔ ملت‌ها و به بشریت خدمتی بزرگ کردید.</Pull>
    <Callout kind="casual" i={12}>«سیطره‌ی داعش» یعنی دوره‌ای که داعش بر خاک و شهرها حکومت می‌کرد. پایان آن سیطره البته به معنای نابودی کامل گروه یا فکرش نبود؛ و حمله‌های بعدی داعش، که در ص ۳۹ می‌خوانید، نشان داد خطر بالکل از بین نرفته بود.</Callout>
  </Page>
);

export const C4f = () => {
  const cols: { y: string; items: [string, string][] }[] = [
    { y: "۲۰۱۳", items: [["flag", "القصیر · سوریه"]] },
    { y: "۲۰۱۴", items: [["alert", "سقوط موصل"], ["scroll", "فتوای جهاد کفایی"], ["shield", "آمرلی"], ["map", "اربیل"], ["target", "بلد و سامرا"]] },
    { y: "۲۰۱۵", items: [["flag", "بازپس‌گیری تکریت"]] },
    { y: "۲۰۱۶", items: [["landmark", "تدمر · سوریه"]] },
    { y: "۲۰۱۷", items: [["target", "بوکمال"], ["pen", "نامه‌ی پایان سیطره"]] },
  ];
  return (
    <Page id="c4f">
      <Kick><Icon name="chart" size={18} /> فصل ۴ · روزهای داعش</Kick>
      <Title>نبرد <em>در یک نگاه</em></Title>
      <p className="lead rv" style={d(2)}>همه‌ی آنچه خواندید، روی یک محور: از اولین صحنه‌ی سوریه تا نامه‌ی پایان. (سال‌ها میلادی است تا با منابع بین‌المللی هماهنگ باشد.)</p>
      <Fig cap="محور زمانی ۲۰۱۳ تا ۲۰۱۷" tag="نمودار ۶" i={3}>
        <div style={{ position: "relative", padding: "8px 0 4px" }}>
          <svg viewBox="0 0 640 40" width="100%" style={{ display: "block" }}>
            <line x1="20" y1="20" x2="620" y2="20" stroke="currentColor" strokeOpacity=".2" strokeWidth="5" strokeLinecap="round" />
            <line className="flowline" x1="620" y1="20" x2="20" y2="20" stroke="var(--acc)" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, marginTop: -26 }}>
            {cols.map((c, i) => (
              <div key={c.y} className="rv center" style={d(4 + i)}>
                <div style={{ display: "inline-grid", placeItems: "center", width: 56, height: 56, borderRadius: "50%", background: "var(--acc)", color: "#fff", fontWeight: 900, fontSize: 16, border: "4px solid var(--paper)", boxShadow: "0 4px 14px rgba(0,0,0,.25)" }} className="a-pulse">{c.y}</div>
                <div style={{ display: "grid", gap: 7, marginTop: 12 }}>
                  {c.items.map(([ic, t]) => (
                    <div key={t} className="card" style={{ padding: "7px 4px", fontSize: 14, fontWeight: 700, lineHeight: 1.55 }}>
                      <div style={{ color: "var(--acc2)" }}><Icon name={ic} size={20} anim="bob" /></div>{t}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Fig>
      <div className="grid3">
        <Stat to={4} label="شهر در عراق" icon="map" i={10} />
        <Stat to={3} label="شهر در سوریه" icon="map" i={11} />
        <Stat to={4} label="سال از موصل تا بوکمال" icon="clock" i={12} />
      </div>
      <Callout i={13} title="جمع‌بندی فصل">از خرداد ۱۳۹۳ تا آبان ۱۳۹۶، حدود سه سال و نیم از سقوط موصل تا اعلام پایان سیطره‌ی داعش گذشت؛ دورانی که نام او با نام «مدافعان حرم» و «حشد الشعبی» گره خورد. این دستاوردها را باید در کنار هزینه‌ها و نقدها دید (فصل ۸).</Callout>
    </Page>
  );
};
