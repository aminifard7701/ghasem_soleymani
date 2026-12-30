export const fa = (n: number | string) =>
  String(n).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export type PageMeta = { id: string; title: string; ch: number };

export type Chapter = { n: number; id: string; title: string; sub: string; icon: string };

export const BOOK_TITLE = "سردار دل‌ها";

export const CHAPTERS: Chapter[] = [
  { n: 1, id: "c1", title: "ریشه‌ها", sub: "از قنات‌ملک تا انقلاب", icon: "mountain" },
  { n: 2, id: "c2", title: "جبهه", sub: "از یک گردان تا لشکر خط‌شکن", icon: "shield" },
  { n: 3, id: "c3", title: "نیروی قدس", sub: "فرمانده‌ای که میدان را می‌شناخت", icon: "compass" },
  { n: 4, id: "c4", title: "روزهای داعش", sub: "عراق، سوریه و یک وعده", icon: "flame" },
  { n: 5, id: "c5", title: "اربعین، نشان و نگاه جهان", sub: "وجه فرهنگی و بین‌المللی", icon: "medal" },
  { n: 6, id: "c6", title: "۱۳ دی", sub: "بامداد جمعه، فرودگاه بغداد", icon: "clock" },
  { n: 7, id: "c7", title: "بدرقه و ماندگاری", sub: "تشییع، وصیت و یادها", icon: "heart" },
  { n: 8, id: "c8", title: "نگاه‌های دیگر", sub: "هر روایت یک پنجره است", icon: "globe" },
];

export const PAGES: PageMeta[] = [
  { id: "cover", title: "جلد", ch: 0 },
  { id: "guide", title: "راهنمای خواندن", ch: 0 },
  { id: "toc", title: "فهرست مطالب", ch: 0 },
  { id: "visuals", title: "فهرست تصویری", ch: 0 },
  { id: "preface", title: "مقدمه: پیش از آن‌که دوربین روشن شود", ch: 0 },
  { id: "pact", title: "قرارمان با شما", ch: 0 },
  { id: "glance", title: "شناسنامه در یک نگاه", ch: 0 },
  { id: "lifechart", title: "۶۲ سال در یک نمودار", ch: 0 },

  { id: "c1", title: "فصل اول: ریشه‌ها", ch: 1 },
  { id: "c1a", title: "قنات‌ملک؛ دهی در دامنه‌ی کوه", ch: 1 },
  { id: "c1b", title: "از بنایی تا اداره‌ی آب", ch: 1 },
  { id: "c1c", title: "انقلاب؛ نقطه‌ی عطف", ch: 1 },

  { id: "c2", title: "فصل دوم: جبهه", ch: 2 },
  { id: "c2a", title: "از گردان تا لشکر", ch: 2 },
  { id: "c2b", title: "عملیات‌هایی که نامش را ساخت", ch: 2 },
  { id: "c2c", title: "مرزبان شرق", ch: 2 },

  { id: "c3", title: "فصل سوم: نیروی قدس", ch: 3 },
  { id: "c3a", title: "نیروی قدس چیست؟", ch: 3 },
  { id: "c3b", title: "افغانستان؛ اعتماد پیش از اسلحه", ch: 3 },
  { id: "c3c", title: "لبنان و فلسطین", ch: 3 },
  { id: "c3d", title: "روش کار حاج قاسم", ch: 3 },

  { id: "c4", title: "فصل چهارم: روزهای داعش", ch: 4 },
  { id: "c4a", title: "داعش از کجا آمد؟", ch: 4 },
  { id: "c4b", title: "یک دیدار، یک فتوا", ch: 4 },
  { id: "c4c", title: "عراق؛ چهار شهر، چهار نبرد", ch: 4 },
  { id: "c4d", title: "سوریه؛ مدافعان حرم", ch: 4 },
  { id: "c4e", title: "وعده‌ی سه‌ماهه", ch: 4 },
  { id: "c4f", title: "نبرد در یک نگاه", ch: 4 },

  { id: "c5", title: "عتبات و اربعین", ch: 5 },
  { id: "c5b", title: "نشان‌ها و درجه‌ها", ch: 5 },
  { id: "c5c", title: "جهان چه گفت؟", ch: 5 },

  { id: "c6", title: "فصل ششم: ۱۳ دی", ch: 6 },
  { id: "c6a", title: "آخرین سفر", ch: 6 },
  { id: "c6b", title: "واکنش‌ها", ch: 6 },
  { id: "c6c", title: "پاسخ موشکی", ch: 6 },

  { id: "c7", title: "فصل هفتم: بدرقه و ماندگاری", ch: 7 },
  { id: "c7a", title: "مسیر بدرقه", ch: 7 },
  { id: "c7b", title: "وصیت‌نامه", ch: 7 },
  { id: "c7c", title: "میراث ماندگار", ch: 7 },

  { id: "c8", title: "نگاه‌های دیگر", ch: 8 },

  { id: "keys", title: "ده نکته‌ی کلیدی", ch: 0 },
  { id: "time1", title: "تقویم زندگی (۱)", ch: 0 },
  { id: "time2", title: "تقویم زندگی (۲)", ch: 0 },
  { id: "who", title: "چه کسی کیست؟", ch: 0 },
  { id: "gloss1", title: "واژه‌نامه (۱)", ch: 0 },
  { id: "gloss2", title: "واژه‌نامه (۲)", ch: 0 },
  { id: "epilogue", title: "سخن آخر", ch: 0 },
  { id: "back", title: "پشت جلد", ch: 0 },
];

export const TOTAL = PAGES.length;
export const pageNo = (id: string) => PAGES.findIndex((p) => p.id === id) + 1;
export const pageMeta = (id: string) => PAGES.find((p) => p.id === id)!;
export const chapterOf = (n: number) => CHAPTERS.find((c) => c.n === n);
