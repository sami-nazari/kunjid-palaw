/* ==========================================================================
   English / Farsi
   The pages are written in English. Elements with data-i18n="key" swap to
   FA[key] when Farsi is chosen; scripts use t(), pick() and alt() for the
   text they build. The choice is remembered in this browser, and switching
   reloads the page so everything renders once, in one language.
   Load right after sprite.js so the direction is set before the page paints.
   ========================================================================== */
// The language switch is off the page for now, so everyone gets English and
// any earlier Farsi choice is cleared. To bring Farsi back, add a control that
// calls setLang("fa") and read "kp-lang" from localStorage here again.
var LANG = "en";
try { localStorage.removeItem("kp-lang"); } catch (e) {}
document.documentElement.lang = LANG;
document.documentElement.dir = LANG === "fa" ? "rtl" : "ltr";

var FA = {
  // dock, footer, language switch
  "nav.home": "خانه", "nav.menu": "منو", "nav.about": "درباره ما",
  "nav.tiktok": "تیک‌تاک",
  // home
  "hero.l1": "غذاهای اصیل", "hero.l2": "افغانی",
  "hero.sub": "پلوی کنجدی، کباب تازه از روی آتش و دستورهایی که از مزار شریف تا سفرهٔ شما آمده‌اند.",
  "hero.menu": "دیدن منو", "hero.reserve": "رزرو میز",
  "sig.title": "غذاهایی که <br>ارزش آمدن دارند",
  "reels.title": "از نزدیک <br>ببینید", "reels.follow": "دنبال کنید ↗", "reels.watch": "تماشا در تیک‌تاک",
  "place.title": "جایی که حس و بوی خانه را دارد.", "place.link": "درباره ما ←",
  "menu.title": "از دیگ پلو <br>تا منقل کباب", "menu.all": "منوی کامل ←",
  "perk.halal": "۱۰۰٪ حلال", "perk.dine": "صرف در رستوران و بیرون‌بر",
  "visit.title": "بفرمایید", "visit.hours": "ساعات کاری", "visit.address": "آدرس", "visit.phone": "تلفن",
  "visit.directions": "مسیریابی", "visit.call": "تماس بگیرید", "visit.tap": "برای تماس بزنید",
  // menu page
  "mp.title": "<em>منو</em>",
  "mp.search": "جستجوی غذا…", "mp.searchLabel": "جستجو در منو",
  "mp.empty": "<b>چیزی پیدا نشد.</b>کلمهٔ دیگری را امتحان کنید.",
  "mp.order": "تماس برای سفارش", "mp.close": "بستن", "tag.signature": "ویژه", "tag.veg": "گیاهی", "price.free": "رایگان",
  "dish.share": "اشتراک‌گذاری", "dish.more": "بیشتر بخوانید", "dish.plate": "در این بشقاب", "dish.allergens": "حساسیت‌زاها<sup>*</sup>",
  "dish.allergenNote": "*بر اساس منو. لطفاً هنگام سفارش حساسیت غذایی خود را بگویید.", "dish.pairs": "همراه خوب", "dish.price": "قیمت", "dish.portion": "مقدار", "dish.copied": "لینک کپی شد",
  // about page
  "about.title": "درباره ما", "about.storyTitle": "نام ما از کنجد پلو است.",
  "about.story": "کنجد پلو غذایی است که با انتظارش بزرگ شدیم: برنج دانه‌بلند که هر دانه‌اش جدا دم می‌کشد، با کنجد برشته، در وسط سفره. نام رستوران را از آن گرفتیم، چون همین حس را می‌خواهیم با خود ببرید."
};

function t(key, en) { return LANG === "fa" && FA[key] != null ? FA[key] : en; }
function pick(en, fa) { return LANG === "fa" && fa ? fa : en; }
/* The other language as a small secondary label, e.g. the Farsi name under an English one */
function alt(en, fa, cls) {
  return LANG === "fa"
    ? '<span class="alt ' + (cls || "") + '" lang="en" dir="ltr">' + en + "</span>"
    : '<span class="alt fa ' + (cls || "") + '" lang="fa" dir="rtl">' + fa + "</span>";
}

function applyI18n() {
  if (LANG !== "fa") return;
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var v = FA[el.dataset.i18n];
    if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
    var v = FA[el.dataset.i18nPh];
    if (v != null) el.placeholder = v;
  });
  document.querySelectorAll("[data-i18n-label]").forEach(function (el) {
    var v = FA[el.dataset.i18nLabel];
    if (v != null) el.setAttribute("aria-label", v);
  });
}

function setLang(l) {
  if (l === LANG) return;
  try { localStorage.setItem("kp-lang", l); } catch (e) {}
  location.reload();
}
