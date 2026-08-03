// ---------- year ----------
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- scroll progress + nav ----------
const progress = document.getElementById("scroll-progress");
const nav = document.getElementById("nav");
function onScroll() {
  const h = document.documentElement;
  const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
  progress.style.width = scrolled * 100 + "%";
  nav.classList.toggle("scrolled", h.scrollTop > 40);
}
document.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- reveal on scroll ----------
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- animated counters ----------
function animateCount(el) {
  const target = +el.dataset.target;
  const dur = 1400;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(eased * target);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animateCount(e.target);
        statObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll(".num").forEach((el) => statObserver.observe(el));

// ---------- card glow follows cursor ----------
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  });
});

// ---------- theme toggle (light is default) ----------
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
root.setAttribute("data-theme", localStorage.getItem("theme") || "light");
toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// ---------- constellation network background ----------
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");
const dpr = Math.min(devicePixelRatio || 1, 2);
let W, H, nodes = [];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function resize() {
  W = canvas.width = window.innerWidth * dpr;
  H = canvas.height = window.innerHeight * dpr;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  const count = Math.min(130, Math.floor((window.innerWidth * window.innerHeight) / 13000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.45 * dpr,
    vy: (Math.random() - 0.5) * 0.45 * dpr,
    r: (Math.random() * 1.5 + 0.9) * dpr,
  }));
}
window.addEventListener("resize", resize);
resize();

const mouse = { x: -9999, y: -9999 };
window.addEventListener("pointermove", (e) => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; });
window.addEventListener("pointerleave", () => { mouse.x = -9999; mouse.y = -9999; });

function netColor() {
  const cs = getComputedStyle(root);
  return {
    rgb: (cs.getPropertyValue("--star") || "79, 70, 229").trim(),
    accent: (cs.getPropertyValue("--c2") || "#0ea5e9").trim(),
  };
}
function draw() {
  ctx.clearRect(0, 0, W, H);
  const { rgb, accent } = netColor();
  const linkD = 185 * dpr;
  const mouseD = 240 * dpr;
  if (!reduceMotion) {
    for (const p of nodes) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }
  }
  // links between nodes (prominent)
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < linkD) {
        const t = 1 - d / linkD;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(${rgb}, ${0.5 * t})`;
        ctx.lineWidth = (0.9 + t * 1.2) * dpr;
        ctx.stroke();
      }
    }
    // accent links to the cursor
    const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
    if (dm < mouseD) {
      const t = 1 - dm / mouseD;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.strokeStyle = accent + Math.round(0.65 * t * 255).toString(16).padStart(2, "0");
      ctx.lineWidth = 1.4 * dpr;
      ctx.stroke();
    }
  }
  // nodes on top
  for (const p of nodes) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${rgb}, 0.6)`;
    ctx.fill();
  }
  requestAnimationFrame(draw);
}
draw();

// ---------- desktop pet: a sunglasses cat that chases the cursor ----------
(function () {
  // skip on touch-only / small screens (no cursor to chase)
  if (window.matchMedia("(hover: none)").matches || window.innerWidth < 780) return;

  const catSVG = `
  <svg class="catsvg" viewBox="0 0 52 54" width="52" height="54" aria-hidden="true">
    <path class="pet-tail" d="M38 40 q11 -1 10 -12 q-1 -6 -6 -6 q-3 0 -3 3 q0 3 3 3 q2 0 2 3 q0 6 -8 8 z" fill="#8b90a0"/>
    <ellipse cx="26" cy="40" rx="12" ry="10" fill="#9aa1ad"/>
    <ellipse cx="20" cy="49" rx="4" ry="3" fill="#aeb4c0"/>
    <ellipse cx="32" cy="49" rx="4" ry="3" fill="#aeb4c0"/>
    <polygon points="14,16 18,3 26,13" fill="#8b90a0"/>
    <polygon points="38,16 34,3 26,13" fill="#8b90a0"/>
    <polygon points="16,14 19,6 23,13" fill="#e79ab0"/>
    <polygon points="36,14 33,6 29,13" fill="#e79ab0"/>
    <circle cx="26" cy="24" r="13" fill="#9aa1ad"/>
    <g fill="#1b1e2b">
      <circle cx="20" cy="24" r="4.6"/>
      <circle cx="32" cy="24" r="4.6"/>
      <rect x="24" y="23" width="4" height="2" rx="1"/>
      <rect x="13.5" y="22.5" width="3" height="2" rx="1"/>
      <rect x="35.5" y="22.5" width="3" height="2" rx="1"/>
    </g>
    <circle cx="18.5" cy="22.3" r="1.2" fill="#fff" opacity="0.75"/>
    <circle cx="30.5" cy="22.3" r="1.2" fill="#fff" opacity="0.75"/>
    <path d="M24.5 29 L27.5 29 L26 31 Z" fill="#e6849a"/>
    <path d="M26 31 q-2 2 -4 1 M26 31 q2 2 4 1" stroke="#6b7080" stroke-width="1" fill="none" stroke-linecap="round"/>
    <g stroke="#c3c8d2" stroke-width="0.9" stroke-linecap="round">
      <line x1="14" y1="28" x2="6" y2="26"/><line x1="14" y1="30" x2="6" y2="31"/>
      <line x1="38" y1="28" x2="46" y2="26"/><line x1="38" y1="30" x2="46" y2="31"/>
    </g>
  </svg>`;

  const pet = document.createElement("div");
  pet.id = "pet";
  pet.innerHTML =
    '<span class="zzz">z</span><div class="pet-flip"><div class="pet-bob">' +
    catSVG +
    "</div></div>";
  document.body.appendChild(pet);
  const flip = pet.querySelector(".pet-flip");

  let px = window.innerWidth - 120,
    py = window.innerHeight - 120;
  let tx = px,
    ty = py;
  let facing = -1,
    lastMove = performance.now();

  window.addEventListener("pointermove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
  });

  function loop(now) {
    const dx = tx - px,
      dy = ty - py;
    const dist = Math.hypot(dx, dy);
    // chase, but keep a small gap so it follows rather than covers the cursor
    if (dist > 38) {
      const step = Math.min(dist * 0.24, 26);
      px += (dx / dist) * step;
      py += (dy / dist) * step;
      lastMove = now;
      if (Math.abs(dx) > 2) facing = dx < 0 ? -1 : 1;
    }
    const idle = now - lastMove;
    pet.classList.toggle("run", dist > 60);
    pet.classList.toggle("sleep", idle > 4500);
    pet.style.transform = `translate(${px}px, ${py}px)`;
    flip.style.setProperty("--f", facing);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();

// ---------- typewriter tagline ----------
(function () {
  const el = document.querySelector(".tagline");
  if (!el || reduceMotion) return; // keep the static text if reduced motion

  // [text, isEmphasis, colorClass]
  const segs = [
    ["Building models that ", 0, ""],
    ["see", 1, "kw-see"],
    [", ", 0, ""],
    ["reason", 1, "kw-reason"],
    [", and ", 0, ""],
    ["act", 1, "kw-act"],
    [" — toward unified multimodal intelligence.", 0, ""],
  ];
  const chars = [];
  segs.forEach(([t, em, cls]) => { for (const c of t) chars.push([c, em, cls]); });

  el.classList.add("visible");
  el.innerHTML = "";
  const caret = document.createElement("span");
  caret.className = "type-caret";
  el.appendChild(caret);

  let i = 0, cur = null, curKey = null;
  function tick() {
    if (i >= chars.length) { caret.classList.add("done"); return; }
    const [c, em, cls] = chars[i++];
    const key = em ? "em:" + cls : "plain";
    if (key !== curKey) {
      cur = document.createElement(em ? "em" : "span");
      if (em && cls) cur.className = cls;
      el.insertBefore(cur, caret);
      curKey = key;
    }
    cur.textContent += c;
    // linger a beat on punctuation for a natural cadence
    const delay = c === "," || c === "—" ? 300 : c === " " ? 55 : 42;
    setTimeout(() => requestAnimationFrame(tick), delay);
  }
  setTimeout(tick, 650);
})();
