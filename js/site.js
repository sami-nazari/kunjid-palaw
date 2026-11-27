/* ==========================================================================
   Kunjid Palaw — shared behaviour
   Edit SITE below to update the phone, address, hours and socials everywhere.
   ========================================================================== */

var SITE = {
  phone: "+1 (000) 000-0000",           // TODO: client's real number
  address: ["8G - 1921 Eglinton Avenue East", "Scarborough, ON", "Outside the Flea Market (Eglinton & Warden)"], // from the TikTok bio
  hours: [["Mon – Thu", "11am – 10pm"], ["Fri – Sat", "11am – 11pm"], ["Sunday", "12pm – 9pm"]], // TODO
  hoursFa: [["دوشنبه – پنجشنبه", "۱۱ صبح – ۱۰ شب"], ["جمعه – شنبه", "۱۱ صبح – ۱۱ شب"], ["یکشنبه", "۱۲ ظهر – ۹ شب"]], // TODO: keep in step with hours
  maps: "https://www.google.com/maps/place/Kunjid+Palaw+Restaurant/@43.7269103,-79.2876783,17z/data=!4m7!3m6!1s0x89d4ce0ac1fe82c5:0x6864f05a0c957c02!8m2!3d43.7269103!4d-79.2876783!10e9!16s%2Fg%2F11bw4t52y8",
  tiktok: "https://www.tiktok.com/@kunjidpalaw",
  instagram: "" // optional
};

/* TikTok videos for the home page rail: the newest posts on @kunjidpalaw.
   To change them, copy a video's link from TikTok and paste the number at the
   end of it as `id`. The poster shows until the player has loaded. */
var REELS = [
  { id: "7702457968696036616", poster: "assets/img/dishes/kunjid-palaw.jpg" },
  { id: "7700284715760225543", poster: "assets/img/dishes/lamb-tikka.jpg" },
  { id: "7698057849947032840", poster: "assets/img/dishes/lamb-chainaki.jpg" },
  { id: "7697021957409213704", poster: "assets/img/interior-long.jpg" },
  { id: "7694369662947167506", poster: "assets/img/kebab-platter.jpg" },
  { id: "7692177838715276551", poster: "assets/img/interior-wide.jpg", pos: "22% 50%" }
];
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var page = document.body.dataset.page;
  var tel = "tel:" + SITE.phone.replace(/[^\d+]/g, "");

  function icon(id, cls) {
    return '<svg class="' + (cls || "") + '" aria-hidden="true"><use href="#' + id + '"/></svg>';
  }
  function line(d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  }
  var links = [["index.html", t("nav.home", "Home"), "home"], ["menu.html", t("nav.menu", "Menu"), "menu"], ["about.html", t("nav.about", "About"), "about"]];
  applyI18n();

  /* ---------- top bar: just the logo ---------- */
  var header = document.querySelector("[data-nav]");
  if (header) {
    header.className = "nav";
    header.innerHTML =
      '<a class="lockup" href="index.html" aria-label="Kunjid Palaw home">' +
        '<img class="lockup__en" src="assets/img/wordmark-en.svg" alt="">' +
        '<svg class="lockup__mark" aria-hidden="true"><use href="#mark"/></svg>' +
        '<img class="lockup__fa" src="assets/img/wordmark-fa.svg" alt=""></a>';
  }

  /* ---------- dock: Home, Menu, About at the bottom, where the thumb already is;
     the page you are on is the filled one ---------- */
  var dockItem = function (href, label, svg, key) {
    return '<a href="' + href + '"' + (page === key ? ' aria-current="page"' : "") + ">" + svg + "<span>" + label + "</span></a>";
  };
  var dock = document.createElement("nav");
  dock.className = "dock";
  dock.setAttribute("aria-label", "Main");
  dock.innerHTML =
    dockItem("index.html", t("nav.home", "Home"), line('<path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/>'), "home") +
    dockItem("menu.html", t("nav.menu", "Menu"), line('<path d="M7 3v8a2 2 0 0 0 2 2v8"/><path d="M11 3v8a2 2 0 0 1-2 2"/><path d="M9 3v6"/><path d="M17 21V3c-2 1.5-3 4-3 7v4h3"/>'), "menu") +
    dockItem("about.html", t("nav.about", "About"), line('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><path d="M12 7.6v.4"/>'), "about");
  document.body.appendChild(dock);

  /* ---------- footer ---------- */
  var footer = document.querySelector("[data-footer]");
  if (footer) {
    footer.className = "foot";
    footer.id = "contact";
    footer.innerHTML =
      '<div class="door" aria-hidden="true"></div>' +
      '<p class="foot__links">' + links.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + "</a>"; }).join("") +
      '<a href="' + SITE.tiktok + '" target="_blank" rel="noopener">' + t("nav.tiktok", "TikTok") + ' ↗</a></p>' +
      '<p class="foot__small">© ' + new Date().getFullYear() + ' Kunjid Palaw · <span class="fa" lang="fa">کنجد پلو</span></p>';
  }

  /* visit cards (About page): address, hours and the map link come from SITE */
  var addr = document.querySelector("[data-address]");
  if (addr) addr.innerHTML = SITE.address.join("<br>");
  var hours = document.querySelector("[data-hours]");
  if (hours) hours.innerHTML = (LANG === "fa" ? SITE.hoursFa : SITE.hours).map(function (h) {
    return "<div><dt>" + h[0] + "</dt><dd>" + h[1] + "</dd></div>";
  }).join("");
  document.querySelectorAll("[data-directions]").forEach(function (a) { a.href = SITE.maps; });

  /* any other call links on the page */
  document.querySelectorAll("[data-call]").forEach(function (a) { a.href = tel; });
  document.querySelectorAll("[data-phone-text]").forEach(function (el) { el.textContent = SITE.phone; });

  /* ---------- reels: TikTok's own player, muted and looping, in a swipe rail ----------
     Each player loads only while its card is on screen (and is dropped again
     once it's well out of view) so the page stays light on phones. Tapping a
     card opens the video on TikTok, with sound. */
  var track = document.querySelector("[data-reels]");
  if (track) {
    var playerUrl = function (id) {
      return "https://www.tiktok.com/player/v1/" + id + "?autoplay=1&muted=1&loop=1&controls=0&progress_bar=0" +
        "&play_button=0&volume_control=0&fullscreen_button=0&timestamp=0&music_info=0&description=0&rel=0&native_context_menu=0&closed_caption=0";
    };
    track.innerHTML = REELS.map(function (r) {
      return '<div class="reel" data-reel="' + r.id + '">' +
        '<img class="reel__poster" src="' + r.poster + '" alt="" loading="lazy" style="object-position:' + (r.pos || "center") + '">' +
        '<a class="reel__link" href="' + SITE.tiktok + "/video/" + r.id + '" target="_blank" rel="noopener">' +
          '<span class="reel__watch">' + t("reels.watch", "Watch on TikTok") + " ↗</span></a></div>";
    }).join("");

    var pio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var card = e.target, frame = card.querySelector("iframe");
        if (e.isIntersecting && !frame) {
          frame = document.createElement("iframe");
          frame.src = playerUrl(card.dataset.reel);
          frame.title = "Kunjid Palaw on TikTok";
          frame.allow = "autoplay; encrypted-media; picture-in-picture";
          frame.loading = "lazy";
          frame.addEventListener("load", function () { card.classList.add("is-playing"); });
          card.insertBefore(frame, card.querySelector(".reel__link"));
        } else if (!e.isIntersecting && frame) {
          frame.remove();
          card.classList.remove("is-playing");
        }
      });
    }, { rootMargin: "50% 50%" });
    track.querySelectorAll("[data-reel]").forEach(function (c) { pio.observe(c); });
  }

  var nav = document.querySelector(".nav");

  /* ---------- smooth scrolling (Lenis) ----------
     Eases wheel and trackpad scrolling; phones keep their own native touch
     scrolling. Skipped when the visitor prefers reduced motion or the
     library didn't load, so the page then scrolls normally. */
  var lenis = null;
  var snapPage = document.body.hasAttribute("data-snap");
  if (!reduce && window.Lenis && !snapPage) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    window.lenis = lenis;
    var lenisRaf = function (time) { lenis.raf(time); requestAnimationFrame(lenisRaf); };
    requestAnimationFrame(lenisRaf);

    // in-page links (#visit, the menu's category pills) glide instead of jumping,
    // stopping below the fixed bar using each target's scroll-margin-top
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href*='#']");
      if (!a || a.pathname !== location.pathname || !a.hash || a.hash === "#") return;
      var target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      var margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      lenis.scrollTo(target, { offset: -(margin || (nav ? nav.offsetHeight : 0)) });
      history.replaceState(null, "", a.hash);
    });
  }

  /* ---------- one section per screen ----------
     Pages marked data-snap use the browser's own scroll snapping (see .snap
     in the CSS) on every device: wheel, trackpad, touch and keys all move one
     section at a time, and scrolling back up always works. Lenis stays off
     on these pages because it fights the snapping. This only adds the dots. */
  if (snapPage) {
    document.documentElement.classList.add("snap");
    var secs = [].slice.call(document.querySelectorAll("[data-snap-sec]"));
    var dots = document.createElement("nav");
    dots.className = "snap-dots";
    dots.setAttribute("aria-label", "Sections");
    dots.innerHTML = secs.map(function (el, n) {
      var h = el.querySelector("h1, h2");
      var label = h ? h.textContent.replace(/\s+/g, " ").trim() : "Section " + (n + 1);
      return '<button data-dot="' + n + '" aria-label="' + label.replace(/"/g, "") + '"><span></span></button>';
    }).join("");
    document.body.appendChild(dots);
    dots.addEventListener("click", function (e) {
      var b = e.target.closest("[data-dot]");
      if (b) secs[+b.dataset.dot].scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
    var dotEls = [].slice.call(dots.children);
    var markDot = function () {
      var mid = window.innerHeight / 2, i = 0;
      secs.forEach(function (el, n) { if (el.getBoundingClientRect().top <= mid) i = n; });
      dotEls.forEach(function (d, n) { d.toggleAttribute("aria-current", n === i); });
      var last = secs[secs.length - 1].getBoundingClientRect();
      dots.classList.toggle("is-away", last.bottom < mid);
    };
    window.addEventListener("scroll", markDot, { passive: true });
    markDot();
  }

  /* ---------- reveal on scroll ---------- */
  var rio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("is-in"); rio.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".rv").forEach(function (el) { rio.observe(el); });

  /* ---------- scroll-linked vars ---------- */
  var scrollers = [].slice.call(document.querySelectorAll("[data-scroll]"));
  var doors = [].slice.call(document.querySelectorAll(".door"));
  var floaters = [].slice.call(document.querySelectorAll("[data-speed]"));
  var intro = reduce ? 1 : 0;
  var introStart = performance.now();
  var ticking = false;

  function clamp(v) { return Math.max(0, Math.min(1, v)); }

  function update() {
    ticking = false;
    var vh = window.innerHeight;
    var sy = window.scrollY;
    if (nav) nav.classList.toggle("is-scrolled", sy > 20);

    scrollers.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var p;
      if (el.dataset.scroll === "exit") {
        // already on screen at load: fades in once, then dissolves as you leave
        p = intro * (1 - clamp(-r.top / (r.height * 0.75)));
      } else {
        // 0 when the top edge enters, 1 once it's ~35% up the viewport
        p = clamp((vh - r.top) / (vh * 0.65));
      }
      el.style.setProperty("--p", reduce ? 1 : p.toFixed(3));
    });

    if (!reduce) {
      doors.forEach(function (d) { d.style.setProperty("--sy", (-d.getBoundingClientRect().top).toFixed(0)); });
      floaters.forEach(function (f) { f.style.setProperty("--y", (sy * +f.dataset.speed).toFixed(1)); });
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  // ease the hero pattern in on load
  function introStep(t) {
    intro = Math.min(1, (t - introStart) / 1600);
    intro = 1 - Math.pow(1 - intro, 3);
    update();
    if (intro < 1) requestAnimationFrame(introStep);
  }
  if (!reduce) requestAnimationFrame(introStep); else update();
})();
