/* Interactive menu: category scrollspy, search, dish view. Renders in the
   chosen language (LANG from i18n.js) with the other as a small second line. */
(function () {
  var host = document.querySelector("[data-menu]");
  var catsEl = document.querySelector("[data-cats]");
  var search = document.querySelector("[data-search]");
  var empty = document.querySelector("[data-empty]");
  var chips = [].slice.call(document.querySelectorAll("[data-filter]"));
  var TAG_LABEL = { signature: t("tag.signature", "Signature"), veg: t("tag.veg", "Vegetarian") };
  var byId = {};
  var MINI_ICON = {
    glass: '<path d="M7 4h10l-1.4 15.2a1.5 1.5 0 0 1-1.5 1.3H9.9a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M7.7 11h8.6"/><path d="M10 14.5v.01M13 16v.01M12.5 13v.01"/>',
    can: '<path d="M7.5 5.5h9v13a1.5 1.5 0 0 1-1.5 1.5H9a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M8.5 3.5h7l1 2h-9z"/><path d="M7.5 9h9M7.5 16h9"/>',
    bottle: '<path d="M10 2.5h4v2.5l1.5 2.3a3 3 0 0 1 .5 1.7V19.5a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 8 19.5V9a3 3 0 0 1 .5-1.7L10 5z"/><path d="M8 12h8M8 16h8"/>',
    cup: '<path d="M4.5 10h12v4a6 6 0 0 1-12 0z"/><path d="M16.5 11h1.5a2.5 2.5 0 0 1 0 5h-1.9"/><path d="M8.5 3.5c-.8 1 .8 2 0 3M12.5 3.5c-.8 1 .8 2 0 3"/>'
  };

  function tags(list) {
    return list.map(function (t) { return '<span class="tag tag--' + t + '">' + TAG_LABEL[t] + "</span>"; }).join("");
  }

  catsEl.innerHTML = MENU.filter(function (c) { return !c.untitled; }).map(function (c, i) {
    return '<a class="cat' + (i === 0 ? " is-active" : "") + '" href="#cat-' + c.id + '" data-cat="' + c.id + '">' + pick(c.name, c.fa) + "</a>";
  }).join("");

  host.innerHTML = MENU.map(function (c) {
    // untitled sections (e.g. Sides) are just their items, no heading
    return '<section class="menu-sec' + (c.untitled ? " menu-sec--untitled" : "") + '" id="cat-' + c.id + '" data-sec="' + c.id + '">' +
      (c.untitled ? "" : '<div class="menu-sec__head"><h2>' + pick(c.name, c.fa) + " " + alt(c.name, c.fa) + "</h2></div>") +
      '<div class="items' + (c.mini ? " items--mini" : "") + '">' + c.items.map(function (d) {
        byId[d.id] = d;
        // drinks: small cards with an icon over the pattern mark instead of a photo
        if (c.mini) {
          return '<button class="item item--mini rv" id="' + d.id + '" data-item="' + d.id + '"' +
            ' data-tags="' + d.tags.join(" ") + '" data-text="' + [d.name, d.note, d.noteFa, d.desc, d.fa, d.faDesc].join(" ").toLowerCase().replace(/"/g, "") + '">' +
            '<span class="mini__art" aria-hidden="true"><svg class="mini__motif"><use href="#motif"/></svg>' +
            '<svg class="mini__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + (MINI_ICON[d.icon] || MINI_ICON.glass) + "</svg></span>" +
            '<span class="mini__name">' + pick(d.name, d.fa) + "</span>" +
            (d.note ? '<span class="mini__note">' + pick(d.note, d.noteFa) + "</span>" : "") +
            '<span class="mini__price">' + formatPrice(d.price) + "</span></button>";
        }
        var sig = d.tags.indexOf("signature") > -1;
        // photo first (with a Signature badge), then name and price, then the description
        return '<button class="item rv' + (d.img ? " has-img" : "") + '" id="' + d.id + '" data-item="' + d.id + '"' +
          ' data-tags="' + d.tags.join(" ") + '" data-text="' + [d.name, d.note, d.noteFa, d.desc, d.fa, d.faDesc].join(" ").toLowerCase().replace(/"/g, "") + '">' +
          (d.img ? '<span class="item__img"><img src="' + d.img + '" alt="" loading="lazy">' +
            (sig ? '<span class="item__badge"><svg aria-hidden="true"><use href="#motif"/></svg>' + TAG_LABEL.signature + "</span>" : "") + "</span>"
            // no photo yet: a pattern square with the logo mark
            : '<span class="item__img item__img--blank" aria-hidden="true"><svg><use href="#mark"/></svg></span>') +
          '<span class="item__row"><span class="item__name">' + pick(d.name, d.fa) +
          (d.note ? ' <span class="item__note">' + pick(d.note, d.noteFa) + "</span>" : "") + "</span>" +
          '<span class="item__price">' + formatPrice(d.price) + "</span></span>" +
          (d.desc ? '<span class="item__desc">' + pick(d.desc, d.faDesc) + "</span>" : "") +
          "</button>";
      }).join("") + "</div></section>";
  }).join("");

  /* ---------- filtering ---------- */
  var active = {};
  function apply() {
    var q = search.value.trim().toLowerCase();
    var want = Object.keys(active).filter(function (k) { return active[k]; });
    var total = 0;
    host.querySelectorAll("[data-sec]").forEach(function (sec) {
      var shown = 0;
      sec.querySelectorAll("[data-item]").forEach(function (el) {
        var t = el.dataset.tags.split(" ");
        var ok = (!q || el.dataset.text.indexOf(q) > -1) && want.every(function (w) { return t.indexOf(w) > -1; });
        el.hidden = !ok;
        if (ok) { shown++; el.classList.add("is-in"); }
      });
      sec.hidden = !shown;
      var pill = catsEl.querySelector('[data-cat="' + sec.dataset.sec + '"]');
      if (pill) pill.hidden = !shown;
      total += shown;
    });
    empty.hidden = total > 0;
  }
  search.addEventListener("input", apply);
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var on = c.getAttribute("aria-pressed") !== "true";
      c.setAttribute("aria-pressed", on);
      active[c.dataset.filter] = on;
      apply();
    });
  });

  /* ---------- scrollspy ---------- */
  var cats = [].slice.call(catsEl.querySelectorAll(".cat"));
  function setActive(id) {
    if (!catsEl.querySelector('[data-cat="' + id + '"]')) return;   // untitled section: keep the last pill
    cats.forEach(function (c) {
      var on = c.dataset.cat === id;
      if (on && !c.classList.contains("is-active")) {
        catsEl.scrollTo({ left: c.offsetLeft - catsEl.offsetLeft - 8, behavior: "smooth" });
      }
      c.classList.toggle("is-active", on);
    });
  }
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.dataset.sec); });
  }, { rootMargin: "-35% 0px -60% 0px" });
  host.querySelectorAll("[data-sec]").forEach(function (s) { spy.observe(s); });

  /* ---------- dish view ---------- */
  var view = document.querySelector("[data-dish]");
  var panel = view.querySelector("[data-dish-panel]");
  var bar = view.querySelector("[data-dish-bar]");
  var toast = document.querySelector("[data-toast]");
  var fa = LANG === "fa";
  var lastFocus = null, current = null;
  function q(sel) { return view.querySelector(sel); }
  var catOf = {};
  MENU.forEach(function (c) { c.items.forEach(function (d) { catOf[d.id] = c.id; }); });

  var svg = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var meat = '<path d="M5.2 9c1.8-4.2 8.8-5.9 12.5-2.9s2.8 9.3-1.8 11.8S4.6 19.6 3.9 15.6c-.4-2.4.4-4.6 1.3-6.6z"/><circle cx="14" cy="10.5" r="2.3"/>';
  var ICON = {
    rice: '<path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z"/><path d="M6.2 12a5.8 4.6 0 0 1 11.6 0"/><path d="M9.6 9.3v.01M12 8.3v.01M14.4 9.3v.01M10.8 11v.01M13.2 11v.01"/>',
    sesame: '<path d="M8 3.5c2.1 1.7 2.1 4.6 0 6.3-2.1-1.7-2.1-4.6 0-6.3z"/><path d="M16.5 8c2.1 1.7 2.1 4.6 0 6.3-2.1-1.7-2.1-4.6 0-6.3z"/><path d="M9.5 13.8c2.1 1.7 2.1 4.6 0 6.3-2.1-1.7-2.1-4.6 0-6.3z"/>',
    veal: meat, lamb: meat,
    beef: '<path d="M3.5 20.5 20.5 3.5"/><rect x="7.6" y="9.9" width="6.5" height="4.2" rx="2.1" transform="rotate(-45 10.85 12)"/><rect x="12.3" y="5.2" width="5.5" height="3.6" rx="1.8" transform="rotate(-45 15 7)"/>',
    chicken: '<path d="M15.5 3.5a5 5 0 1 1-3.2 8.9L8.6 16a2 2 0 1 1-2.9 2.3 2 2 0 1 1 2.3-2.9l3.7-3.7A5 5 0 0 1 15.5 3.5z"/>',
    beans: '<path d="M4 11.5h16v.5a8 8 0 0 1-16 0z"/><ellipse cx="9" cy="8.2" rx="2.2" ry="1.4"/><ellipse cx="14.8" cy="7.6" rx="2.2" ry="1.4"/>',
    chickpeas: '<circle cx="8.5" cy="9" r="3.2"/><circle cx="15.5" cy="10" r="3.2"/><circle cx="11.5" cy="16" r="3.2"/>',
    claypot: '<path d="M5.5 8h13"/><path d="M7 8c-2.4 2.4-2.2 8.2 1 11h8c3.2-2.8 3.4-8.6 1-11"/><path d="M10 8V5.5h4V8"/>',
    reshta: '<path d="M4 7c2-2 3 2 5 0s3 2 5 0 3 2 5 0"/><path d="M4 12c2-2 3 2 5 0s3 2 5 0 3 2 5 0"/><path d="M4 17c2-2 3 2 5 0s3 2 5 0 3 2 5 0"/>',
    bread: '<path d="M4.2 15.5c-1.2-5.2 3.8-10.5 10-10.5 4 0 7 3.2 5.8 7.2-1.1 3.8-6 7-11 6.4-2.6-.3-4.3-1.3-4.8-3.1z"/><path d="M9 12.5v.01M12.5 9.5v.01M14.2 13.2v.01M10.8 15.6v.01"/>',
    salad: '<path d="M5 19C5 11 10 5 19 5c0 9-6 14-14 14z"/><path d="M5 19l8-8"/>',
    tomato: '<circle cx="12" cy="13.5" r="7"/><path d="M12 6.5V4M9 5.8l3 1.2 3-1.2"/>',
    chili: '<path d="M18.5 6.5c-1.2 6.5-6.2 12.4-13.5 13 3.2-3 4.2-7 6.3-9.8 1.6-2.1 4-3.2 7.2-3.2z"/><path d="M18.5 6.5c0-1.2.6-2.3 1.8-2.8"/>',
    lemon: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="5.4"/><path d="M12 6.6v10.8M6.6 12h10.8M8.2 8.2l7.6 7.6M15.8 8.2l-7.6 7.6"/>',
    onion: '<path d="M12 3.5c-1 3-6.5 5.2-6.5 10.5a6.5 6.5 0 0 0 13 0C18.5 8.7 13 6.5 12 3.5z"/><path d="M12 9c-1.2 2-2.6 3.2-2.6 5.6S11 20.4 12 20.5"/>',
    sumac: '<path d="M8 11h8l-1 9H9z"/><path d="M8.8 11V8h6.4v3"/><path d="M10.5 5v.01M13.5 5v.01M12 3v.01"/>',
    fries: '<path d="M6 10h12l-1.6 10H7.6z"/><path d="M8 10 7 4M10.5 10 10 3M13.5 10 14 3M16 10l1-6"/>',
    yogurt: '<path d="M7 4h10l-1.4 15.2a1.5 1.5 0 0 1-1.5 1.3H9.9a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M7.6 10h8.8"/>'
  };
  var CAT_ICON = { sides: ICON.fries, drinks: ICON.yogurt };
  // what to suggest next to a dish from each section
  var PAIRS = {
    palaw: ["lamb-tikka", "doogh", "fries"],
    kebab: ["reshta-palaw", "doogh", "fries"],
    "kebab-rice": ["chicken-wings", "doogh", "tea"],
    sides: ["chicken-wings", "lamb-tikka", "doogh"],
    drinks: ["kunjid-palaw", "lamb-tikka", "chicken-wings"]
  };

  function art(d, cls) {
    return d.img
      ? '<img class="' + cls + '" src="' + d.img + '" alt="">'
      : '<span class="dish__pattern" aria-hidden="true"></span>' +
        (CAT_ICON[catOf[d.id]] ? '<span class="dish__icon">' + svg(CAT_ICON[catOf[d.id]]) + "</span>" : '<svg class="dish__mark" aria-hidden="true"><use href="#mark"/></svg>');
  }

  function fill(d) {
    current = d;
    var plate = (d.plate || []).map(function (k) { return INGREDIENTS[k] && Object.assign({ key: k }, INGREDIENTS[k]); }).filter(Boolean);
    var hero = q("[data-dish-hero]");
    hero.className = "dish__hero" + (d.img ? " has-img" : "");
    hero.innerHTML = art(d, "dish__photo");

    q("[data-dish-name]").textContent = pick(d.name, d.fa);
    q("[data-dish-bar-title]").textContent = pick(d.name, d.fa);
    var a = q("[data-dish-alt]");
    a.textContent = fa ? d.name : d.fa;
    a.lang = fa ? "en" : "fa"; a.dir = fa ? "ltr" : "rtl";
    q("[data-dish-price]").textContent = formatPrice(d.price);

    // description in the chosen language, the other one underneath
    var main = pick(d.desc, d.faDesc), other = fa ? d.desc : d.faDesc;
    var desc = q("[data-dish-desc]");
    desc.innerHTML = (main ? '<p data-dish-main>' + main + "</p>" : "") +
      (other ? '<p class="dish__desc-alt" lang="' + (fa ? "en" : "fa") + '" dir="' + (fa ? "ltr" : "rtl") + '">' + other + "</p>" : "");
    desc.hidden = !main && !other;
    // long descriptions fold to three lines behind "Read more"
    var mainP = desc.querySelector("[data-dish-main]"), more = q("[data-more]");
    more.hidden = true;
    if (mainP) {
      mainP.classList.add("is-clamped");
      requestAnimationFrame(function () { more.hidden = mainP.scrollHeight <= mainP.clientHeight + 2; if (more.hidden) mainP.classList.remove("is-clamped"); });
    }

    // quick facts, like the portion and halal
    var meta = [];
    if (d.note) meta.push('<li><span>' + t("dish.portion", "Portion") + "</span>" + pick(d.note, d.noteFa) + "</li>");
    meta.push('<li><span class="dish__halal" lang="fa" aria-hidden="true">حلال</span>' + t("perk.halal", "100% Halal") + "</li>");
    if (d.tags.indexOf("signature") > -1) meta.push('<li><span class="dish__star" aria-hidden="true">★</span>' + t("tag.signature", "Signature") + "</li>");
    if (d.tags.indexOf("veg") > -1) meta.push("<li>" + t("tag.veg", "Vegetarian") + "</li>");
    q("[data-dish-meta]").innerHTML = meta.join("");

    q("[data-dish-plate-sec]").hidden = !plate.length;
    q("[data-dish-plate]").innerHTML = plate.map(function (i) {
      return "<li>" + svg(ICON[i.key] || meat) + "<span>" + pick(i.name, i.fa) + "</span></li>";
    }).join("");

    var seen = {}, allergens = [];
    plate.forEach(function (i) { if (i.allergen && !seen[i.allergen[0]]) { seen[i.allergen[0]] = 1; allergens.push(pick(i.allergen[0], i.allergen[1])); } });
    q("[data-dish-allergen-sec]").hidden = !allergens.length;
    q("[data-dish-allergens]").innerHTML = allergens.map(function (x) { return "<li>" + x + "</li>"; }).join("");

    var pairs = (d.pairs || PAIRS[catOf[d.id]] || []).filter(function (id) { return id !== d.id && byId[id]; }).slice(0, 3);
    q("[data-dish-pairs-sec]").hidden = !pairs.length;
    q("[data-dish-pairs]").innerHTML = pairs.map(function (id) {
      var p = byId[id];
      return '<button class="dish__pair' + (p.img ? " has-img" : "") + '" data-pair="' + id + '">' +
        '<span class="dish__pair-art">' + art(p, "") + "</span>" +
        '<span class="dish__pair-body"><strong>' + pick(p.name, p.fa) + "</strong><span>" + formatPrice(p.price) + "</span></span></button>";
    }).join("");

    panel.scrollTop = 0;
    onScroll();
  }

  // the photo drifts as you scroll, and the top bar firms up once it's gone
  function onScroll() {
    var y = panel.scrollTop;
    var img = q(".dish__photo");
    if (img) img.style.transform = "translateY(" + (y * 0.35) + "px) scale(" + (1 + Math.max(0, -y) / 400) + ")";
    bar.classList.toggle("is-solid", y > q("[data-dish-hero]").offsetHeight - 90);
  }
  panel.addEventListener("scroll", onScroll, { passive: true });

  function open(id, push) {
    var d = byId[id];
    if (!d) return;
    lastFocus = document.activeElement;
    fill(d);
    view.classList.add("is-open");
    document.body.classList.add("dish-open");
    document.body.style.overflow = "hidden";
    if (window.lenis) window.lenis.stop();
    // a history entry, so the phone's back gesture closes the dish
    if (push) history.pushState({ dish: id }, "", "#" + id);
    q(".dish__btn").focus({ preventScroll: true });
  }
  function close(fromHistory) {
    if (!view.classList.contains("is-open")) return;
    view.classList.remove("is-open");
    document.body.classList.remove("dish-open");
    document.body.style.overflow = "";
    if (window.lenis) window.lenis.start();
    if (!fromHistory) {
      if (history.state && history.state.dish) history.back();
      else history.replaceState(null, "", location.pathname);
    }
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  window.addEventListener("popstate", function (e) {
    if (e.state && e.state.dish) open(e.state.dish, false);
    else close(true);
  });

  host.addEventListener("click", function (e) {
    var el = e.target.closest("[data-item]");
    if (el) open(el.dataset.item, true);
  });
  view.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) return close();
    var pair = e.target.closest("[data-pair]");
    if (pair) {
      // swap in place: one back gesture still returns to the menu
      history.replaceState({ dish: pair.dataset.pair }, "", "#" + pair.dataset.pair);
      panel.classList.add("is-swapping");
      setTimeout(function () { fill(byId[pair.dataset.pair]); panel.classList.remove("is-swapping"); }, 180);
      return;
    }
    if (e.target.closest("[data-more]")) {
      var m = q("[data-dish-main]");
      if (m) m.classList.remove("is-clamped");
      q("[data-more]").hidden = true;
      return;
    }
    if (e.target.closest("[data-share]")) {
      var url = location.href.split("#")[0] + "#" + current.id;
      var title = pick(current.name, current.fa) + " · Kunjid Palaw";
      if (navigator.share) navigator.share({ title: title, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { say(t("dish.copied", "Link copied")); });
    }
  });
  var toastTimer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 1800);
  }
  document.addEventListener("keydown", function (e) {
    if (!view.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      var f = [].slice.call(panel.querySelectorAll("button:not([hidden]), a[href]"));
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // deep link from the home page, e.g. menu.html#kunjid-palaw: back returns to the menu
  var hash = location.hash.slice(1);
  if (byId[hash]) {
    history.replaceState(null, "", location.pathname);
    window.addEventListener("load", function () {
      document.getElementById(hash).scrollIntoView({ block: "center" });
      setTimeout(function () { open(hash, true); }, 300);
    });
  }
})();
