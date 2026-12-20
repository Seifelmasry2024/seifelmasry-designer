/* ==========================================================
   ✏️  عدّل بياناتك من هنا فقط — كل حاجة في الصفحة بتتحدث تلقائيًا
   (سيب أي قيمة فاضية "" لو عايز تخفي الرابط الخاص بيها)
   ========================================================== */
const CONFIG = {
  name: "Seif Elmasry",
  role: "مصمم جرافيك",
  email: "seifelmasry2024@gmail.com",
  whatsapp: "+201067379910", // رقمك بصيغة دولية بدون + أو أصفار (مثال مصر: 2010xxxxxxxx)
  behance: "https://www.behance.net/seifelmasry",
  instagram: "https://www.instagram.com/seifelmasry",
};

(() => {
  "use strict";

  /* ---------- Apply CONFIG ---------- */
  document.querySelectorAll("[data-cfg]").forEach((el) => {
    const v = CONFIG[el.dataset.cfg];
    if (v) el.textContent = v;
  });

  document.title = `${CONFIG.name} | ${CONFIG.role} — معرض أعمال`;

  const initial = (CONFIG.name || "A").trim().charAt(0);
  document
    .querySelectorAll("[data-initial]")
    .forEach((el) => (el.textContent = initial));

  const linkMap = {
    whatsapp: CONFIG.whatsapp
      ? `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}`
      : "",
    email: CONFIG.email ? `mailto:${CONFIG.email}` : "",
    behance: CONFIG.behance,
    instagram: CONFIG.instagram,
  };
  document.querySelectorAll("[data-link]").forEach((a) => {
    const href = linkMap[a.dataset.link];
    if (href) {
      a.href = href;
      if (href.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
    } else {
      a.remove();
    }
  });

  document
    .querySelectorAll("[data-year]")
    .forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Filters ---------- */
  const grid = document.getElementById("works");
  const chips = document.querySelectorAll(".chip");
  const allWorks = [...grid.querySelectorAll(".work")];

  const applyFilter = (cat) => {
    allWorks.forEach((w, i) => {
      const show = cat === "all" || w.dataset.cat === cat;
      w.hidden = !show;
      if (show) {
        w.style.animation = "none";
        void w.offsetWidth; // restart animation
        w.style.animation = "";
        w.style.animationDelay = `${i * 40}ms`;
      }
    });
    chips.forEach((c) =>
      c.setAttribute("aria-pressed", String(c.dataset.filter === cat)),
    );
  };
  chips.forEach((chip) =>
    chip.addEventListener("click", () => applyFilter(chip.dataset.filter)),
  );

  /* ---------- Lightbox ---------- */
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector(".lb-img");
  const lbTitle = lb.querySelector(".lb-title");
  const lbDesc = lb.querySelector(".lb-desc");
  const lbNote = lb.querySelector(".lb-note");
  const lbDim = lb.querySelector(".lb-dim");
  const lbOpen = lb.querySelector(".lb-open");
  const lbCount = lb.querySelector(".lb-count");
  const btnClose = lb.querySelector(".lb-close");
  const btnPrev = lb.querySelector(".lb-prev");
  const btnNext = lb.querySelector(".lb-next");

  let list = [];
  let index = 0;
  let lastFocus = null;

  const visibleWorks = () => allWorks.filter((w) => !w.hidden);

  const render = () => {
    const w = list[index];
    const img = w.querySelector("img");
    lbImg.src = img.getAttribute("src");
    lbImg.alt = img.alt;
    lbTitle.textContent = w.dataset.title;
    lbDesc.textContent = w.dataset.desc;
    lbNote.textContent = w.dataset.note;
    lbDim.textContent = w.dataset.dim;
    lbOpen.href = img.getAttribute("src");
    lbCount.textContent = `${index + 1} / ${list.length}`;
    const single = list.length < 2;
    btnPrev.hidden = single;
    btnNext.hidden = single;
  };

  const openLb = (work) => {
    list = visibleWorks();
    index = Math.max(0, list.indexOf(work));
    lastFocus = document.activeElement;
    render();
    lb.hidden = false;
    document.body.classList.add("no-scroll");
    btnClose.focus();
  };

  const closeLb = () => {
    lb.hidden = true;
    lbImg.removeAttribute("src");
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  };

  const step = (dir) => {
    index = (index + dir + list.length) % list.length;
    render();
  };

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".work-btn");
    if (btn) openLb(btn.closest(".work"));
  });

  btnClose.addEventListener("click", closeLb);
  btnPrev.addEventListener("click", () => step(-1));
  btnNext.addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLb();
  });

  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    // الصفحة RTL: السهم الأيسر = التالي، الأيمن = السابق
    else if (e.key === "ArrowLeft") step(1);
    else if (e.key === "ArrowRight") step(-1);
    else if (e.key === "Tab") {
      const focusables = [
        ...lb.querySelectorAll("button:not([hidden]), a[href]"),
      ];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Swipe on touch screens
  let touchX = null;
  lb.addEventListener(
    "touchstart",
    (e) => (touchX = e.changedTouches[0].clientX),
    { passive: true },
  );
  lb.addEventListener(
    "touchend",
    (e) => {
      if (touchX === null || list.length < 2) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1);
      touchX = null;
    },
    { passive: true },
  );

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 },
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
