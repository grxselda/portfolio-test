// RETECH prototype — shared interactions for every page.
// Each block only runs when its elements exist on the current page.

// --- Scale the 1440px design canvas to the window width ---
const page = document.getElementById("page");
function fitCanvas() {
  page.style.zoom = document.documentElement.clientWidth / 1440;
}
fitCanvas();
window.addEventListener("resize", fitCanvas);

// --- "Ready" hook: page animations start once the loader / curtain lifts ---
const readyQueue = [];
let isReady = false;
function onReady(fn) { isReady ? fn() : readyQueue.push(fn); }
function fireReady() { isReady = true; readyQueue.splice(0).forEach((fn) => fn()); }
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// --- Loader: grain, crosshair, logo fill and rolling "LOADING //000%" counter ---
function runLoader() {
  const ld = document.createElement("div");
  ld.className = "ld";
  const digit = () => `<span class="ld-digit" aria-hidden="true"><span class="strip">${[...Array(10).keys()].map((n) => `<span>${n}</span>`).join("")}</span></span>`;
  ld.innerHTML = `
    <div class="ld-grain"></div>
    <div class="ld-line ld-h"></div><div class="ld-line ld-v"></div>
    <div class="ld-plus" style="left:4%"></div><div class="ld-plus" style="left:96%"></div>
    <div class="ld-corner tl"></div><div class="ld-corner tr"></div>
    <div class="ld-corner bl"></div><div class="ld-corner br"></div>
    <div class="ld-ring"></div>
    <div class="ld-center"><div class="ld-logo">
      <img class="base" src="assets/logo.png" alt="" /><img class="fill" src="assets/logo.png" alt="RETECH" />
    </div></div>
    <div class="ld-text" role="status" aria-label="Loading">LOADING //${digit()}${digit()}${digit()}%</div>`;
  document.body.appendChild(ld);
  document.documentElement.classList.remove("pre");

  const strips = ld.querySelectorAll(".strip");
  const logo = ld.querySelector(".ld-logo");
  const setProgress = (p) => {
    const str = String(p).padStart(3, "0");
    strips.forEach((s, i) => (s.style.transform = `translateY(${-Number(str[i]) * 10}%)`));
    logo.style.setProperty("--clip", `${100 - p}%`);
  };
  setProgress(0);
  requestAnimationFrame(() => requestAnimationFrame(() => ld.classList.add("on")));

  (async () => {
    await wait(500);
    let p = 0;
    while (p < 100) {
      p = Math.min(100, p + Math.round(6 + Math.random() * 18));
      setProgress(p);
      await wait(160 + Math.random() * 160);
    }
    await wait(450);
    ld.classList.add("exit");
    await wait(350);
    fireReady();
    await wait(800);
    ld.remove();
  })();
}

// --- Page transition curtain between internal pages ---
const curtain = document.createElement("div");
curtain.className = "curtain";
curtain.innerHTML = '<img src="assets/logo.png" alt="" />';
document.body.appendChild(curtain);

function leaveTo(href) {
  sessionStorage.setItem("retech-nav", "1");
  curtain.classList.remove("leave");
  curtain.classList.add("cover");
  setTimeout(() => (location.href = href), 750);
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
  e.preventDefault();
  leaveTo(url.href);
});

if (sessionStorage.getItem("retech-nav")) {
  // arrived through a curtain: start covered, then lift it
  sessionStorage.removeItem("retech-nav");
  curtain.style.transition = "none";
  curtain.classList.add("cover");
  document.documentElement.classList.remove("pre");
  curtain.offsetWidth;
  curtain.style.transition = "";
  setTimeout(() => {
    curtain.classList.replace("cover", "leave");
    setTimeout(fireReady, 250);
  }, 150);
} else {
  runLoader();
}
// coming back via the browser's back button restores the covered page from cache
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    curtain.classList.remove("cover");
    curtain.classList.add("leave");
    document.documentElement.classList.remove("pre");
  }
});

// --- Highlight the current page in nav + footer ---
const here = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-link").forEach((a) => {
  if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
  // rolling hover text: two stacked copies that slide up
  const t = a.textContent.trim();
  a.innerHTML = `<span class="roll"><span>${t}</span><span>${t}</span></span>`;
  a.setAttribute("aria-label", t);
});

// --- Toast ---
const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// --- Split big titles into lines that slide up from a mask ---
document.querySelectorAll(".hero-title, .big-title, .booking-title, .about-card h2").forEach((el) => {
  el.innerHTML = el.innerHTML
    .split(/<br\s*\/?>/i)
    .map((line, i) => `<span class="line"><span style="transition-delay:${i * 0.12}s">${line.trim()}</span></span>`)
    .join("");
  el.classList.add("split");
});

// --- Scramble text for badges ---
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_";
function scramble(el) {
  const final = el.dataset.text || (el.dataset.text = el.textContent);
  let frame = 0;
  const total = 18;
  const tick = () => {
    el.textContent = [...final]
      .map((ch, i) => (ch === " " || i < (frame / total) * final.length ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
      .join("");
    if (++frame <= total) setTimeout(tick, 40);
    else el.textContent = final;
  };
  tick();
}

// Grid frames draw in top-to-bottom; hero pieces fade up
document.querySelectorAll(".title-frame, .half, .team-frame").forEach((el) => el.classList.add("draw"));
document.querySelectorAll(".hero .btn-white, .stats .btn-white").forEach((el) => el.classList.add("fade-up"));

// --- Reveal-on-scroll (titles, frames, badges, cards) ---
onReady(() => {
  const hero = document.querySelector(".hero");
  if (hero) {
    hero.classList.add("in");
    setTimeout(() => hero.querySelector(".fade-up")?.classList.add("in"), 500);
  }
  const revealObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        if (e.target.classList.contains("badge")) scramble(e.target);
        revealObserver.unobserve(e.target);
      }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal, .split, .badge, .fade-up").forEach((el) => revealObserver.observe(el));

  // clipped frames count as invisible to IntersectionObserver, so watch their section instead
  const drawObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll(":scope > .draw").forEach((d) => d.classList.add("in"));
        drawObserver.unobserve(e.target);
      }),
    { threshold: 0.1 }
  );
  new Set([...document.querySelectorAll(".draw")].map((d) => d.parentElement)).forEach((s) => drawObserver.observe(s));
});

// --- Homepage: stats count-up ---
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1200, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
onReady(() => document.querySelectorAll(".stat-num").forEach((c) => counterObserver.observe(c)));

// --- Homepage: review carousel (loops by rotating cells) ---
const track = document.getElementById("reviewTrack");
if (track) {
  const tpl = document.getElementById("reviewTpl");
  const CELL = 575; // 576px cell with 1px shared border
  for (let i = 0; i < 6; i++) track.appendChild(tpl.content.cloneNode(true));

  let busy = false;
  const slide = (dir) => {
    if (busy) return;
    busy = true;
    if (dir < 0) {
      track.style.transition = "none";
      track.prepend(track.lastElementChild);
      track.style.transform = `translateX(${-CELL}px)`;
      track.offsetWidth; // force reflow
    }
    track.style.transition = "";
    track.style.transform = dir > 0 ? `translateX(${-CELL}px)` : "translateX(0)";
    // timer instead of transitionend: it also fires when the tab is in the background
    setTimeout(() => {
      track.style.transition = "none";
      if (dir > 0) track.append(track.firstElementChild);
      track.style.transform = "translateX(0)";
      busy = false;
    }, 520);
  };
  document.getElementById("nextBtn").addEventListener("click", () => slide(1));
  document.getElementById("prevBtn").addEventListener("click", () => slide(-1));
}

// --- Services: "Lihat Selengkapnya" expands each card ---
document.querySelectorAll(".service-item [data-toggle]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const item = btn.closest(".service-item");
    const open = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    btn.querySelector("span").textContent = open ? "Tutup" : "Lihat Selengkapnya";
  })
);

// --- Booking / contact form (front-end only, nothing is sent) ---
document.querySelectorAll(".booking-form").forEach((form) => {
  const statusEl = form.querySelector(".form-status");
  const btn = form.querySelector(".send-btn");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((input) => {
      const valid = input.checkValidity() && input.value.trim() !== "";
      input.closest(".field").classList.toggle("error", !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      statusEl.style.color = "#ff8a8c";
      statusEl.textContent = "Lengkapi kolom bertanda * dulu ya.";
      return;
    }
    btn.disabled = true;
    btn.textContent = "Loading ...";
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = "Send Message";
      statusEl.style.color = "";
      statusEl.textContent = "Complete! Tim RETECH akan segera menghubungi Anda.";
      showToast("Pesan terkirim (simulasi prototype).");
      form.reset();
    }, 1200);
  });
  form.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("error"));
});

// Pre-select a service when arriving from a "Book" link, e.g. contact.html?layanan=...
const preset = new URLSearchParams(location.search).get("layanan");
if (preset) {
  const select = document.querySelector(".booking-form select");
  if (select) select.value = preset;
}
