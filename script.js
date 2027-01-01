function toggleMenu() {
  document.getElementById("nav").classList.toggle("open");
}

function setTheme(theme) {
  document.body.className = "theme-" + theme;
}

function openSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  const el = document.getElementById(id);
  if (el) el.classList.add("active");
  document.getElementById("nav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (id === "home") setTheme("home");
  else if (id === "jobs") { setTheme("jobs"); renderJobs(); }
  else if (id === "factions") { setTheme("factions"); renderFactions(); }
  else if (id === "gps") { setTheme("factions"); renderGps(); }
  else if (id === "terms") { setTheme("terms"); renderTerms(); }
  else if (id === "rules") { setTheme("rules"); renderRules(); }
  else if (id === "bugs") { setTheme("bugs"); renderBugs(); }
}

/* РАБОТЫ */
function renderJobs() {
  const starterBox = document.getElementById("starterJobs");
  const mainBox = document.getElementById("mainJobs");

  const card = (job, type) => `
    <div class="job-card ${type}" onclick="openJob('${job.id}', '${type}')">
      <div class="job-icon"><i class="${job.icon}"></i></div>
      <h3>${job.title}</h3>
      ${job.req ? `<span class="job-req">${job.req}</span>` : ""}
      <p>${job.desc}</p>
      <span class="card-link">Этапы и зарплаты <i class="fas fa-arrow-right"></i></span>
    </div>
  `;

  starterBox.innerHTML = JOBS_DATA.starter.map(j => card(j, "starter")).join("");
  mainBox.innerHTML = JOBS_DATA.main.map(j => card(j, "main")).join("");
}

function openJob(id, type) {
  const job = JOBS_DATA[type].find(j => j.id === id);
  if (!job) return;

  setTheme(type === "starter" ? "starter" : "main");
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  const detail = document.getElementById("jobDetail");
  detail.classList.add("active");

  const photos = job.photos.map(p => `
    <img class="job-photo" src="images/jobs/${p}" alt="${job.title}" onerror="this.style.display='none'">
  `).join("");

  const stages = job.stages.map(st => `
    <div class="stage-card">
      <div class="stage-head">
        <span class="stage-name">${st.name}${st.car ? " • " + st.car : ""}</span>
        <span class="stage-pay">${st.pay.toLocaleString("ru-RU")} ₽ <small>VIP ${st.vip.toLocaleString("ru-RU")} ₽</small></span>
      </div>
      ${st.progress ? `<div class="stage-progress">До следующего этапа: ${st.progress} ₽</div>` : ""}
      ${st.locked ? `<div class="stage-locked">Недоступен до открытия</div>` : ""}
      <p>${st.text}</p>
    </div>
  `).join("");

  detail.innerHTML = `
    <button class="back-btn" onclick="openSection('jobs')"><i class="fas fa-arrow-left"></i> Все работы</button>
    <div class="job-header-info">
      <div class="job-big-icon"><i class="${job.icon}"></i></div>
      <div>
        <h1>${job.title}</h1>
        ${job.req ? `<span class="job-req">${job.req}</span>` : ""}
      </div>
    </div>
    <p class="sub">${job.desc}</p>
    <div class="job-photos">${photos}</div>
    <div class="stages">${stages}</div>
  `;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ФРАКЦИИ */
function renderFactions() {
  const box = document.getElementById("factionsGrid");
  box.innerHTML = FACTIONS_DATA.map((f, i) => `
    <div class="faction-card ${f.available ? "" : "unavailable"}">
      <div class="card-icon"><i class="${f.icon}"></i></div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
      <div class="status ${f.available ? "available" : "unavailable"}">
        ${f.available ? "Доступна" : "Недоступна"}
      </div>
      <button class="btn-info" onclick="openFactionInfo(${i})">
        <i class="fas fa-info-circle"></i> Информация об организации
      </button>
    </div>
  `).join("");
}

function openFactionInfo(index) {
  const f = FACTIONS_DATA[index];
  document.getElementById("modalTitle").textContent = f.title;
  document.getElementById("modalText").innerHTML = `
    <b>Иерархия:</b><br>${f.hierarchy.join(" → ")}<br><br>
    <i class="fas fa-clock"></i> Подробная информация об организации будет добавлена в <b>феврале 2027 года</b>.
  `;
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

/* GPS */
function renderGps() {
  const box = document.getElementById("gpsContent");
  box.innerHTML = GPS_DATA.map(g => `
    <h3><i class="fas fa-map-pin"></i> ${g.title}</h3>
    <p>${g.items.join(" • ")}</p>
  `).join("");
}

/* ТЕРМИНЫ */
function renderTerms() {
  const box = document.getElementById("termsContent");
  box.innerHTML = TERMS_DATA.map(t => `
    <div class="term-card" data-term="${t.short.toLowerCase()} ${t.full.toLowerCase()} ${t.desc.toLowerCase()}">
      <div class="term-short">${t.short}</div>
      <div class="term-full">${t.full}</div>
      <div class="term-desc">${t.desc}</div>
    </div>
  `).join("");
}

function filterTerms(query) {
  const q = query.trim().toLowerCase();
  document.querySelectorAll(".term-card").forEach(card => {
    const haystack = card.getAttribute("data-term");
    card.style.display = !q || haystack.includes(q) ? "block" : "none";
  });
}

/* ПРАВИЛА */
function renderRules() {
  const box = document.getElementById("rulesContent");
  box.innerHTML = RULES_DATA.map((group, i) => `
    <details class="rule-group" ${i === 0 ? "open" : ""}>
      <summary>${group.title}</summary>
      ${group.rules.map(r => `
        <div class="rule-item">
          <span class="rule-num">${r.num}</span>
          <span class="rule-text">${r.text}</span>
          ${r.punish ? `<div class="rule-punish">Наказание: ${r.punish}</div>` : ""}
        </div>
      `).join("")}
    </details>
  `).join("");
}

/* БАГИ */
function renderBugs() {
  const box = document.getElementById("bugsContent");
  box.innerHTML = BUGS_DATA.map(b => `
    <h3><i class="fas fa-exclamation-triangle"></i> ${b.title}</h3>
    <p>${b.text}</p>
  `).join("");
}

/* ГЛОБАЛЬНЫЙ ПОИСК */
function handleSearch(query) {
  const q = query.trim().toLowerCase();
  const resBox = document.getElementById("searchResults");

  if (!q) {
    resBox.classList.add("hidden");
    resBox.innerHTML = "";
    return;
  }

  const results = [];

  JOBS_DATA.starter.forEach(j => {
    if (j.title.toLowerCase().includes(q) || j.desc.toLowerCase().includes(q)) {
      results.push({ label: j.title, type: "Работа (начальная)", action: `openJob('${j.id}','starter')` });
    }
  });
  JOBS_DATA.main.forEach(j => {
    if (j.title.toLowerCase().includes(q) || j.desc.toLowerCase().includes(q)) {
      results.push({ label: j.title, type: "Работа (основная)", action: `openJob('${j.id}','main')` });
    }
  });
  TERMS_DATA.forEach(t => {
    if (t.short.toLowerCase().includes(q) || t.full.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q)) {
      results.push({ label: t.short + " — " + t.full, type: "Термин RP", action: `openSection('terms')` });
    }
  });
  FACTIONS_DATA.forEach(f => {
    if (f.title.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q)) {
      results.push({ label: f.title, type: "Фракция", action: `openSection('factions')` });
    }
  });
  RULES_DATA.forEach(group => {
    if (group.title.toLowerCase().includes(q)) {
      results.push({ label: group.title, type: "Правила", action: `openSection('rules')` });
    }
  });

  if (!results.length) {
    resBox.innerHTML = `<div class="search-item"><span>Ничего не найдено по запросу «${query}»</span></div>`;
  } else {
    resBox.innerHTML = results.slice(0, 12).map(r => `
      <div class="search-item" onclick="${r.action}">
        <span>${r.label}</span>
        <small>${r.type}</small>
      </div>
    `).join("");
  }
  resBox.classList.remove("hidden");
}

/* ЧАСТИЦЫ */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particlesArray = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = Math.random() * 0.5 - 0.25;
    this.speedY = Math.random() * 0.5 - 0.25;
    this.opacity = Math.random() * 0.5 + 0.2;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }
  draw() {
    ctx.fillStyle = `rgba(168, 85, 247, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  const count = Math.min(80, window.innerWidth / 20);
  for (let i = 0; i < count; i++) {
    particlesArray.push(new Particle());
  }
}
initParticles();

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* АНИМАЦИЯ ПОЯВЛЕНИЯ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".card, .job-card, .faction-card, .term-card, .stage-card").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  observer.observe(el);
});
