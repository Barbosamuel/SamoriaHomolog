const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
  });
  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    })
  );
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Revelação suave dos elementos ao rolar a página
const reveals = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

// Cabeçalho com sombra e barra de progresso de leitura
const header = document.querySelector(".site-header");
const bar = document.querySelector(".progress i");
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  if (header) header.classList.toggle("scrolled", y > 8);
  if (bar) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
  }
  ticking = false;
}
window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  },
  { passive: true }
);
onScroll();

// ===== Natal: neve, luzinhas e contagem regressiva =====
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-snow]").forEach((box) => {
  if (reduceMotion) return;
  const n = parseInt(box.getAttribute("data-snow"), 10) || 30;
  for (let i = 0; i < n; i++) {
    const f = document.createElement("i");
    f.className = "flake";
    const size = 3 + Math.random() * 6;
    f.style.cssText =
      "left:" + (Math.random() * 100).toFixed(1) + "%;" +
      "width:" + size.toFixed(1) + "px;height:" + size.toFixed(1) + "px;" +
      "opacity:" + (0.5 + Math.random() * 0.5).toFixed(2) + ";" +
      "animation-duration:" + (9 + Math.random() * 12).toFixed(1) + "s;" +
      "animation-delay:-" + (Math.random() * 20).toFixed(1) + "s;" +
      "--dx:" + (Math.random() * 40 - 20).toFixed(0) + "px";
    box.appendChild(f);
  }
});

document.querySelectorAll("[data-lights]").forEach((box) => {
  const path = box.querySelector("path");
  if (!path) return;
  const n = parseInt(box.getAttribute("data-lights"), 10) || 20;
  const len = path.getTotalLength();
  const colors = ["#e8837c", "#e6c27a", "#6fae8a", "#f4b0aa"];
  for (let i = 0; i < n; i++) {
    const pt = path.getPointAtLength((len * (i + 0.5)) / n);
    const b = document.createElement("i");
    b.className = "bulb";
    b.style.left = ((pt.x / 1440) * 100).toFixed(2) + "%";
    b.style.top = pt.y.toFixed(1) + "px";
    b.style.setProperty("--c", colors[i % colors.length]);
    b.style.setProperty("--dl", "-" + ((i * 0.37) % 2.4).toFixed(2) + "s");
    box.appendChild(b);
  }
});

document.querySelectorAll("[data-countdown]").forEach((el) => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const xmas = new Date(now.getFullYear(), 11, 25);
  const days = Math.round((xmas - today) / 86400000);
  const out = el.querySelector("[data-days]");
  if (days > 1) {
    out.textContent = days;
    el.hidden = false;
  } else if (days === 1) {
    el.innerHTML = "🎄 É amanhã! Feliz Natal!";
    el.hidden = false;
  } else if (days === 0) {
    el.innerHTML = "🎄 Feliz Natal!";
    el.hidden = false;
  }
});

// ===== Versão 2 =====
{
  // WhatsApp: todo botão com data-wa abre com "Olá, vim pelo site do João e Maria!"
  const WA_NUMERO = "5564999421583";
  const WA_PREFIXO = "Olá, vim pelo site do João e Maria!";
  document.querySelectorAll("a[data-wa]").forEach((a) => {
    const t = (WA_PREFIXO + " " + (a.getAttribute("data-wa") || "")).trim();
    a.href = "https://wa.me/" + WA_NUMERO + "?text=" + encodeURIComponent(t);
  });

  // Títulos do carrossel: letra por letra (a última palavra ganha cor)
  document.querySelectorAll(".kletters").forEach((h) => {
    const words = h.textContent.trim().split(/\s+/);
    let i = 0;
    h.setAttribute("aria-label", h.textContent.trim());
    h.textContent = "";
    words.forEach((w, wi) => {
      const ws = document.createElement("span");
      ws.className = "kw" + (wi === words.length - 1 ? " hi" : "");
      ws.setAttribute("aria-hidden", "true");
      [...w].forEach((c) => {
        const s = document.createElement("span");
        s.className = "ch";
        s.textContent = c;
        s.style.setProperty("--i", i++);
        ws.appendChild(s);
      });
      h.appendChild(ws);
      if (wi < words.length - 1) h.appendChild(document.createTextNode(" "));
    });
  });

  const slider = document.querySelector(".kslider");
  if (slider) {
    const slides = [...slider.querySelectorAll(".kslide")];
    const dotsBox = slider.querySelector(".kdots");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0, timer = 0, paused = false;
    const dots = slides.map((s, i) => {
      const b = document.createElement("button");
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", "Destaque " + (i + 1));
      b.addEventListener("click", () => go(i, true));
      dotsBox.appendChild(b);
      return b;
    });
    const go = (n, user) => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => {
        const on = i === cur;
        s.classList.toggle("is-active", on);
        s.setAttribute("aria-hidden", String(!on));
        s.querySelectorAll("a,button").forEach((el) => (el.tabIndex = on ? 0 : -1));
        const img = s.querySelector("img");
        if (on && img && img.loading === "lazy") img.loading = "eager";
        const nxt = slides[(cur + 1) % slides.length].querySelector("img");
        if (nxt && nxt.loading === "lazy") nxt.loading = "eager";
      });
      dots.forEach((d, i) => d.setAttribute("aria-selected", String(i === cur)));
      if (user) restart();
    };
    const restart = () => {
      clearInterval(timer);
      if (!reduce) timer = setInterval(() => { if (!paused && !document.hidden) go(cur + 1); }, 6500);
    };
    slider.querySelector(".kprev").addEventListener("click", () => go(cur - 1, true));
    slider.querySelector(".knext").addEventListener("click", () => go(cur + 1, true));
    slider.addEventListener("mouseenter", () => (paused = true));
    slider.addEventListener("mouseleave", () => (paused = false));
    slider.tabIndex = 0;
    slider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") go(cur - 1, true);
      if (e.key === "ArrowRight") go(cur + 1, true);
    });
    let x0 = null;
    slider.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1), true);
      x0 = null;
    });
    go(0);
    restart();
  }
}
