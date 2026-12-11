document.documentElement.classList.add("js");
document.getElementById("year").textContent = new Date().getFullYear();
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Tech logos (edit here) ---------- */
const si = (slug, hex) => `https://cdn.simpleicons.org/${slug}/${hex}`;
const lobe = (slug) => `https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/${slug}.svg`;
const dv = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${path}`;

// Names without an entry here show as text-only tiles.
const LOGOS = {
  "Python": si("python", "4B8BBE"),
  "JavaScript": si("javascript", "F7DF1E"),
  "TypeScript": si("typescript", "3178C6"),
  "C/C++": si("cplusplus", "659AD2"),
  "NumPy": si("numpy", "4D77CF"),
  "Pandas": si("pandas", "8B7BD8"),
  "Scikit-learn": si("scikitlearn", "F7931E"),
  "TensorFlow": si("tensorflow", "FF6F00"),
  "Keras": si("keras", "FF5555"),
  "PyTorch": si("pytorch", "EE4C2C"),
  "LangChain": si("langchain", "FFFFFF"),
  "LangGraph": lobe("langgraph"),
  "LangSmith": lobe("langsmith"),
  "Hugging Face": si("huggingface", "FFD21E"),
  "Transformers": si("huggingface", "FFD21E"),
  "BERT": si("huggingface", "FFD21E"),
  "Gemini API": si("googlegemini", "8E75B2"),
  "FastAPI": si("fastapi", "05998B"),
  "Streamlit": si("streamlit", "FF4B4B"),
  "Next.js": si("nextdotjs", "FFFFFF"),
  "React": si("react", "61DAFB"),
  "Tailwind CSS": si("tailwindcss", "06B6D4"),
  "MongoDB": si("mongodb", "47A248"),
  "PostgreSQL": si("postgresql", "4F8EC9"),
  "AWS": dv("amazonwebservices/amazonwebservices-plain-wordmark.svg"),
  "Git": si("git", "F05032"),
  "GitHub": si("github", "FFFFFF"),
  "Docker": si("docker", "2496ED"),
  "VS Code": dv("vscode/vscode-original.svg"),
  "Jupyter": si("jupyter", "F37626"),
  "Google Colab": si("googlecolab", "F9AB00")
};
const INVERT = new Set(["AWS", "LangGraph", "LangSmith"]); // black logos that need flipping on a dark background

// Three rows (8, 9, 8) make the diamond shape. Keep that pattern if you add logos.
const ROWS = [
  ["Python", "TypeScript", "JavaScript", "C/C++", "NumPy", "Pandas", "Scikit-learn", "TensorFlow"],
  ["PyTorch", "Hugging Face", "LangChain", "LangGraph", "LangSmith", "Streamlit", "FastAPI", "Next.js", "React"],
  ["Tailwind CSS", "MongoDB", "PostgreSQL", "AWS", "Git", "Docker", "VS Code", "Jupyter"]
];

function tile(name) {
  const li = document.createElement("li");
  const src = LOGOS[name];
  if (src) {
    const img = new Image();
    img.src = src; img.alt = ""; img.loading = "lazy";
    if (INVERT.has(name)) img.className = "inv";
    img.onerror = () => img.remove();
    li.append(img);
  }
  li.append(name);
  return li;
}
function tileList(names, small) {
  const ul = document.createElement("ul");
  ul.className = "tiles" + (small ? " small" : "");
  names.forEach((n) => ul.append(tile(n)));
  return ul;
}

ROWS.forEach((row) => {
  const ul = document.createElement("ul");
  ul.className = "logo-row";
  row.forEach((name) => {
    const li = document.createElement("li");
    li.dataset.name = name; li.tabIndex = 0;
    const img = new Image();
    img.src = LOGOS[name]; img.alt = name; img.loading = "lazy";
    if (INVERT.has(name)) img.className = "inv";
    img.onerror = () => { img.remove(); li.style.lineHeight = "1"; li.textContent = name; };
    li.append(img);
    ul.append(li);
  });
  document.getElementById("logo-grid").append(ul);
});
document.querySelectorAll("[data-stack]").forEach((el) => {
  el.append(tileList(el.dataset.stack.split(","), true));
});

/* ---------- Typing effect ---------- */
(function () {
  const el = document.getElementById("typed");
  const roles = ["Electronics Engineering student", "AI/ML Engineer", "Aspiring AI researcher"];
  if (reduceMotion) { el.textContent = roles.join(" | "); return; }
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; r = (r + 1) % roles.length; return setTimeout(tick, 350); }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  })();
})();

/* ---------- Network background in the hero ---------- */
(function () {
  const cv = document.getElementById("net");
  const ctx = cv.getContext("2d");
  let w, h, nodes = [];
  const LINK = 130;
  function size() {
    const box = cv.parentElement.getBoundingClientRect();
    w = cv.width = box.width; h = cv.height = box.height;
    nodes = Array.from({ length: Math.round((w * h) / 16000) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    nodes.forEach((n) => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    });
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(134,74,249,${(1 - d / LINK) * 0.28})`;
          ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(134,74,249,.65)";
      ctx.beginPath(); ctx.arc(nodes[i].x, nodes[i].y, 1.8, 0, 6.283); ctx.fill();
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  }
  size(); draw();
  window.addEventListener("resize", () => { size(); if (reduceMotion) draw(); });
})();

/* ---------- Nav highlight ---------- */
(function () {
  const links = document.querySelectorAll(".nav nav a");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
})();

/* ---------- Reveal on scroll ---------- */
(function () {
  const targets = document.querySelectorAll("section[id] h2, section[id] .body:not(.list), .logos, .project");
  targets.forEach((t) => t.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
  targets.forEach((t) => io.observe(t));
})();

/* ---------- Scroll progress bar ---------- */
(function () {
  const bar = document.getElementById("topbar-fill");
  let queued = false;
  function update() {
    queued = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();