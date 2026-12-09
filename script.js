/* ==========================================================
   Profiles — edit this list to add / remove links.
   Leave `url` empty ("") to hide a profile everywhere.
   ========================================================== */
const PROFILES = [
  { name: "GitHub",    handle: "KaranRay1",            url: "https://github.com/KaranRay1",           icon: '<i class="fa-brands fa-github"></i>',      color: "" },
  { name: "LinkedIn",  handle: "in/karan-ray",          url: "https://www.linkedin.com/in/karan-ray/", icon: '<i class="fa-brands fa-linkedin-in"></i>', color: "#0a66c2" },
  { name: "LeetCode",  handle: "KaranRay1",            url: "https://leetcode.com/u/KaranRay1/",      icon: '<span class="si si--leetcode"></span>',     color: "#ffa116" },
  { name: "X",         handle: "",                     url: "",                                       icon: '<i class="fa-brands fa-x-twitter"></i>',   color: "" }, // TODO: add X profile URL
  { name: "Trailhead", handle: "Ranger · 19 superbadges", url: "",                                    icon: '<i class="fa-brands fa-salesforce"></i>',  color: "#00a1e0" }, // TODO: add Trailhead profile URL
  { name: "Kaggle",    handle: "",                     url: "",                                       icon: '<span class="si si--kaggle"></span>',       color: "#20beff" }, // optional
  { name: "Email",     handle: "karanray260902@gmail.com", url: "mailto:karanray260902@gmail.com",    icon: '<i class="fa-solid fa-envelope"></i>',     color: "" },
  { name: "Resume",    handle: "Download PDF",          url: "assets/Karan_Ray_Resume.pdf",           icon: '<i class="fa-solid fa-file-lines"></i>',   color: "", cardsOnly: true },
];

const live = PROFILES.filter((p) => p.url);
const ext = (u) => (u.startsWith("mailto:") ? "" : ' target="_blank" rel="noopener"');

// small icon rows (hero + footer)
document.querySelectorAll('[data-socials="hero"], [data-socials="footer"]').forEach((ul) => {
  ul.innerHTML = live
    .filter((p) => !p.cardsOnly)
    .map((p) => `<li><a href="${p.url}"${ext(p.url)} aria-label="${p.name}" title="${p.name}">${p.icon}</a></li>`)
    .join("");
});

// profile cards
const cards = document.querySelector('[data-socials="cards"]');
if (cards) {
  cards.innerHTML = live
    .filter((p) => p.name !== "LeetCode")
    .map(
      (p) => `<a class="plink reveal" href="${p.url}"${ext(p.url)}>
        <span class="plink__icon" style="${p.color ? `color:${p.color}` : ""}">${p.icon}</span>
        <div><b>${p.name}</b><span>${p.handle || p.url.replace(/^https?:\/\/(www\.)?/, "")}</span></div>
        <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>`
    )
    .join("");
}

/* ---------- theme ---------- */
const root = document.documentElement;
document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

/* ---------- mobile menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", false);
    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  })
);

/* ---------- nav background + scroll spy ---------- */
const nav = document.getElementById("nav");
const sections = [...document.querySelectorAll("main section[id]")];
const links = [...navLinks.querySelectorAll("a")];
const onScroll = () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 10);
  let current = "";
  for (const s of sections) if (s.getBoundingClientRect().top <= 120) current = s.id;
  links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${current}`));
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- reveal + counters ---------- */
const countUp = (el) => {
  const target = +el.dataset.count;
  const suffix = el.dataset.suffix || "";
  const start = performance.now();
  const dur = 1400;
  const tick = (t) => {
    const k = Math.min(1, (t - start) / dur);
    el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + suffix;
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      e.target.querySelectorAll("[data-count]").forEach(countUp);
      e.target.querySelectorAll(".ring").forEach((r) => r.classList.add("is-in"));
      io.unobserve(e.target);
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- project filters ---------- */
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.toggle("is-active", b === btn));
    const f = btn.dataset.filter;
    projects.forEach((p) => {
      const show = f === "all" || p.dataset.cat.split(" ").includes(f);
      p.classList.toggle("is-hidden", !show);
    });
  })
);

/* ---------- toast + copy ---------- */
const toast = document.getElementById("toast");
const showToast = (msg) => {
  toast.textContent = msg;
  toast.classList.add("is-on");
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toast.classList.remove("is-on"), 2000);
};
document.querySelectorAll("[data-copy]").forEach((b) =>
  b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); showToast("Email copied"); }
    catch { showToast(b.dataset.copy); }
  })
);

/* ---------- contact form → email draft ---------- */
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = encodeURIComponent(`Portfolio enquiry from ${d.get("name")}`);
  const body = encodeURIComponent(`${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`);
  window.location.href = `mailto:karanray260902@gmail.com?subject=${subject}&body=${body}`;
  showToast("Opening your email app…");
});

document.getElementById("year").textContent = new Date().getFullYear();
