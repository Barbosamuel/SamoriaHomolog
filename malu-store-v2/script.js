{
  // ===== WhatsApp =====
  // Coloque aqui o número da Malu Store (55 + DDD + número, só dígitos), ex.: "5564999990000".
  // Com o número preenchido, todo botão abre o WhatsApp com a mensagem pronta
  // "Olá, vim pelo site da Malu Store! ...". Vazio, os botões usam o link da bio do Instagram.
  const WA_NUMERO = "5564999421583";
  const WA_PREFIXO = "Olá, vim pelo site da Malu Store!";
  if (/^\d{12,13}$/.test(WA_NUMERO)) {
    document.querySelectorAll("a[data-wa]").forEach((a) => {
      const texto = (WA_PREFIXO + " " + (a.getAttribute("data-wa") || "")).trim();
      a.href = "https://wa.me/" + WA_NUMERO + "?text=" + encodeURIComponent(texto);
    });
    const row = document.querySelector("[data-wa-row]");
    const num = document.querySelector("[data-wa-num]");
    if (row && num) {
      const d = WA_NUMERO.slice(2);
      num.textContent = "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(-4);
      row.hidden = false;
    }
  }

  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ===== Título entra palavra por palavra =====
  document.querySelectorAll("[data-split]").forEach((h) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement("span");
            w.className = "w";
            const inner = document.createElement("span");
            inner.textContent = part;
            inner.style.animationDelay = (0.15 + i++ * 0.09).toFixed(2) + "s";
            w.appendChild(inner);
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) {
          walk(n);
        }
      });
    };
    walk(h);
    h.classList.add("ready");
  });

  // ===== Neve dourada na faixa de presentes =====
  document.querySelectorAll("[data-snow]").forEach((box) => {
    if (reduce) return;
    const n = parseInt(box.getAttribute("data-snow"), 10) || 20;
    for (let k = 0; k < n; k++) {
      const f = document.createElement("i");
      const s = 2 + Math.random() * 4;
      f.style.cssText = "left:" + (Math.random() * 100).toFixed(1) + "%;width:" + s.toFixed(1) + "px;height:" + s.toFixed(1) +
        "px;animation-duration:" + (10 + Math.random() * 10).toFixed(1) + "s;animation-delay:-" + (Math.random() * 18).toFixed(1) +
        "s;--dx:" + (Math.random() * 40 - 20).toFixed(0) + "px;opacity:" + (0.4 + Math.random() * 0.5).toFixed(2);
      box.appendChild(f);
    }
  });

  // ===== Logo acompanha o mouse e a rolagem (paralaxe suave) =====
  const mark = document.querySelector(".hero-mark");
  const medal = document.querySelector(".medallion");
  if (mark && medal && !reduce) {
    let mx = 0, my = 0, sy = 0, raf = 0;
    const paint = () => {
      medal.style.transform = "translate3d(" + (mx * 10).toFixed(1) + "px," + (my * 10 + sy).toFixed(1) + "px,0) rotateX(" +
        (-my * 6).toFixed(2) + "deg) rotateY(" + (mx * 6).toFixed(2) + "deg)";
      raf = 0;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
    if (window.matchMedia("(hover: hover)").matches) {
      mark.addEventListener("pointermove", (e) => {
        const r = mark.getBoundingClientRect();
        mx = (e.clientX - r.left) / r.width - 0.5;
        my = (e.clientY - r.top) / r.height - 0.5;
        queue();
      });
      mark.addEventListener("pointerleave", () => { mx = 0; my = 0; queue(); });
    }
    window.addEventListener("scroll", () => { sy = Math.min(window.scrollY, 700) * 0.12; queue(); }, { passive: true });
  }

  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");
  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("open", open);
    });
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        menu.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      })
    );
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Revela os blocos com suavidade ao rolar
  const items = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // Borda do cabeçalho e barra de leitura
  const header = document.querySelector(".site-header");
  const bar = document.querySelector(".progress i");
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    }
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();
}

// ===== Versão 2: carrossel principal e trilhos =====
{
  const slider = document.querySelector(".slider");
  if (slider) {
    const slides = [...slider.querySelectorAll(".slide")];
    const dotsBox = slider.querySelector(".sl-dots");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0, timer = 0;
    const dots = slides.map((s, i) => {
      const b = document.createElement("button");
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", "Destaque " + (i + 1));
      b.appendChild(document.createElement("i"));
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
      });
      dots.forEach((d, i) => {
        d.setAttribute("aria-selected", String(i === cur));
        const bar = d.firstChild;
        bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
      });
      if (user) restart();
    };
    const restart = () => {
      clearInterval(timer);
      if (!reduce) timer = setInterval(() => { if (!slider.classList.contains("paused")) go(cur + 1); }, 6000);
    };
    slider.querySelector(".sl-prev").addEventListener("click", () => go(cur - 1, true));
    slider.querySelector(".sl-next").addEventListener("click", () => go(cur + 1, true));
    slider.addEventListener("mouseenter", () => slider.classList.add("paused"));
    slider.addEventListener("mouseleave", () => slider.classList.remove("paused"));
    document.addEventListener("visibilitychange", () => slider.classList.toggle("paused", document.hidden));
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

  const insp = document.querySelector(".insp-rail");
  if (insp) {
    const step = () => (insp.firstElementChild ? insp.firstElementChild.getBoundingClientRect().width + 18 : 300);
    document.querySelector(".rc-prev").addEventListener("click", () => insp.scrollBy({ left: -step(), behavior: "smooth" }));
    document.querySelector(".rc-next").addEventListener("click", () => insp.scrollBy({ left: step(), behavior: "smooth" }));
  }
  document.querySelectorAll(".rail").forEach((r) =>
    r.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") r.scrollBy({ left: 280, behavior: "smooth" });
      if (e.key === "ArrowLeft") r.scrollBy({ left: -280, behavior: "smooth" });
    })
  );
}
