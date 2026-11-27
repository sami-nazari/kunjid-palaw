/* ==========================================================================
   Menu data — the single source for the Menu page and the home page.
   From the restaurant's printed menu (English + Farsi).
   mini: true shows a section as small icon cards (icon: glass | can | bottle | cup)
   untitled: true lists a section's items with no heading or category pill
   tags: "signature" | "veg"  ·  featured: shows in the home page Signatures
   img: optional path to a dish photo (e.g. "assets/img/dishes/kunjid.jpg")
   plate: what's on the plate, keys of INGREDIENTS below (also drives allergens)
   pairs: optional ids for "Goes well with"; otherwise picked by section
   price: 0 shows as "Free"  ·  *Fa fields hold the Farsi text
   ========================================================================== */
var MENU = [
  {
    id: "palaw", name: "Palaw & Chainaki", fa: "پلو و چاینکی", blurb: "Our namesake rice, reshta palaw and the clay-pot lamb stew.", blurbFa: "پلوی کنجدی، رشته پلو و چاینکی گوشت گوسفند در دیگ گلی.",
    items: [
      { id: "kunjid-palaw", plate: ["rice","sesame","veal","beans","bread","salad"], name: "Kunjid Palaw", fa: "کنجد پلو", price: 25.99, tags: ["signature"], featured: true, img: "assets/img/dishes/kunjid-palaw.jpg",
        desc: "With fresh veal, red beans korma, bread & salad.",
        faDesc: "با گوشت گوساله: همراه با لوبیا، نان خشک و سلاد." },
      { id: "reshta-palaw", plate: ["rice","reshta","chicken","tomato","chili","lemon","bread"], name: "Reshta Palaw", fa: "رشته پلو", price: 18.99, tags: [],
        desc: "With grilled chicken skewer, charred tomato, chili, lemon & bread.",
        faDesc: "همراه با یک سیخ تکه مرغ، بادنجان رومی گریل شده و یک مرچ، لیمو و نان خشک." },
      { id: "lamb-chainaki", plate: ["lamb","chickpeas","claypot","bread","salad"], name: "Lamb Chainaki", fa: "چاینکی گوشت گوسفند", price: 22.99, tags: ["signature"], featured: true, img: "assets/img/dishes/lamb-chainaki.jpg",
        desc: "Traditional slow-cooked clay pot lamb stew with chickpeas & bread.",
        faDesc: "تهیه شده با گوشت گوسفند و نخود، همراه با نان خشک و سلاد." }
    ]
  },
  {
    id: "kebab", name: "Kebabs", fa: "کباب ها", blurb: "Off the grill, with grilled tomato and lemon.", blurbFa: "تازه از روی منقل، با رومی گریل شده و لیمو.",
    items: [
      { id: "lamb-tikka", plate: ["lamb","tomato","chili","onion","sumac"], name: "Lamb Tikka Kebab", fa: "کباب تکه گوسفند", note: "5 skewers", noteFa: "۵ سیخ", price: 24.99, tags: ["signature"], featured: true, img: "assets/img/dishes/lamb-tikka.jpg",
        desc: "Grilled lamb kebab, tomato, chili, onion & sumac.",
        faDesc: "همراه با بادنجان رومی گریل شده، مرچ و پیاز سلایس شده و سماق." },
      { id: "beef-shaami", plate: ["beef","tomato","lemon"], name: "Beef Shaami Kebab", fa: "کباب شامی", note: "1 skewer", noteFa: "۱ سیخ", price: 8.99, tags: [],
        desc: "With grilled tomato and lemon.",
        faDesc: "۱ سیخ کباب شامی با رومی گریل شده و لیمو." },
      { id: "chicken-breast", plate: ["chicken","tomato","lemon"], name: "Chicken Breast Kebab", fa: "کباب سینه مرغ", note: "1 skewer, 5 pieces", noteFa: "۱ سیخ، ۵ پیس", price: 8.99, tags: [],
        desc: "With grilled tomato and lemon.",
        faDesc: "۱ سیخ مرغ (۵ پیس) با رومی گریل شده و لیمو." },
      { id: "chicken-wings", plate: ["chicken","fries","tomato","lemon"], name: "Chicken Wings", fa: "بال مرغ", note: "2 skewers", noteFa: "۲ سیخ", price: 22.99, tags: [], featured: true,
        desc: "Flame-roasted chicken wings, tomato, fries & lemon.",
        faDesc: "دو سیخ بال مرغ، فرایس، همراه با بادنجان رومی گریل شده و لیمو." },
      { id: "chicken-tandoori", plate: ["chicken","fries","salad"], name: "Chicken Tandoori", fa: "چکن تندوری با چپس", note: "1 skewer, 4 drumsticks", noteFa: "۱ سیخ، ۴ ران مرغ", price: 18.99, tags: [],
        desc: "With fries & salad.",
        faDesc: "۱ سیخ ران مرغ (۴ ران مرغ) با چپس و سلاد." }
    ]
  },
  {
    id: "kebab-rice", name: "Kebab with Rice", fa: "کباب با برنج", blurb: "Kebab plates with white rice, salad and bread.", blurbFa: "پلیت کباب با برنج سفید، سلاد و نان.",
    items: [
      { id: "waziri-kebab", plate: ["chicken","beef","rice","salad","bread"], name: "Waziri Kebab", fa: "وزیری کباب", price: 21.99, tags: [], featured: true,
        desc: "1 skewer chicken & 1 skewer beef shaami with rice, salad & bread.",
        faDesc: "(۱ سیخ کباب تکه مرغ و یک سیخ بیف شامی) همراه با برنج سفید، سلاد و نان خشک." },
      { id: "shaami-plate", plate: ["beef","rice","salad","bread"], name: "Shaami Plate", fa: "شامی پلیت", price: 22.99, tags: [],
        desc: "2 skewers beef shaami kebab with rice, salad & bread.",
        faDesc: "دو سیخ شامی، برنج سفید، سلاد و نان خشک." }
    ]
  },
  {
    id: "sides", name: "Sides", fa: "پیش غذا", untitled: true,
    items: [
      { id: "fries", plate: ["fries"], name: "Fries", fa: "چپس ساده", price: 6.99, tags: ["veg"], desc: "" }
    ]
  },
  {
    id: "drinks", name: "Beverages", fa: "نوشیدنی ها", mini: true, blurb: "Tea is on the house.", blurbFa: "چای مهمان ما.",
    items: [
      { id: "doogh", icon: "glass", plate: ["yogurt"], name: "Doogh", fa: "دوغ", note: "Ayran", noteFa: "آیران", price: 3.99, tags: [], desc: "" },
      { id: "pop", icon: "can", name: "Pop", fa: "نوشابه", note: "Soda can", noteFa: "قوطی", price: 2.10, tags: [], desc: "" },
      { id: "water", icon: "bottle", name: "Water", fa: "بوتل آب", note: "Bottle", price: 2.10, tags: [], desc: "" },
      { id: "tea", icon: "cup", name: "Tea", fa: "چای", price: 0, tags: [], desc: "" }
    ]
  }
];

/* Ingredients for the dish view. `allergen` marks the common allergens a
   guest should know about. Confirm these with the kitchen. */
var INGREDIENTS = {
  rice:      { name: "Long-grain rice", fa: "برنج دانه‌بلند" },
  sesame:    { name: "Toasted sesame", fa: "کنجد برشته", allergen: ["Sesame", "کنجد"] },
  veal:      { name: "Fresh veal", fa: "گوشت گوساله" },
  lamb:      { name: "Lamb", fa: "گوشت گوسفند" },
  beef:      { name: "Beef shaami", fa: "شامی گوساله" },
  chicken:   { name: "Chicken", fa: "مرغ" },
  beans:     { name: "Red bean korma", fa: "قورمه لوبیا" },
  chickpeas: { name: "Chickpeas", fa: "نخود" },
  claypot:   { name: "Clay pot", fa: "دیگ گلی" },
  reshta:    { name: "Reshta noodles", fa: "رشته", allergen: ["Gluten", "گلوتن"] },
  bread:     { name: "Afghan bread", fa: "نان افغانی", allergen: ["Gluten", "گلوتن"] },
  salad:     { name: "Fresh salad", fa: "سلاد" },
  tomato:    { name: "Charred tomato", fa: "رومی گریل شده" },
  chili:     { name: "Green chili", fa: "مرچ سبز" },
  lemon:     { name: "Lemon", fa: "لیمو" },
  onion:     { name: "Sliced onion", fa: "پیاز" },
  sumac:     { name: "Sumac", fa: "سماق" },
  fries:     { name: "Fries", fa: "چپس" },
  yogurt:    { name: "Yogurt", fa: "ماست", allergen: ["Dairy", "لبنیات"] }
};

function formatPrice(p) { return p ? "$" + p.toFixed(2) : (typeof t === "function" ? t("price.free", "Free") : "Free"); }
