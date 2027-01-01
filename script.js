function toggleMenu() {
  document.getElementById("nav").classList.toggle("open");
}

function openSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  const el = document.getElementById(id);
  if (el) el.classList.add("active");
  document.getElementById("nav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (id === "jobs") renderJobs();
  else if (id === "factions") renderFactions();
  else if (id === "gps") renderGps();
  else if (id === "terms") renderTerms();
  else if (id === "rules") renderRules();
  else if (id === "bugs") renderBugs();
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
      <span class="faction-rank">Место в иерархии: ${f.rank}</span>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
      <div class="faction-status ${f.available ? "available" : "unavailable"}">
        ${f.available ? "Доступна для вступления" : "Пока недоступна"}
      </div>
      <button class="btn-info" onclick="openFactionInfo(${i})">
        <i class="fas fa-circle-info"></i> Информация об организации
      </button>
    </div>
  `).join("");
}

function openFactionInfo(index) {
  const f = FACTIONS_DATA[index];
  document.getElementById("modalTitle").textContent = f.title;
  document.getElementById("modalText").innerHTML = `
    <p><b>Иерархия должностей:</b><br>${f.hierarchy.join(" → ")}</p>
    <p style="margin-top:10px;">Подробное описание, обязанности и регламент организации будут добавлены в <b>феврале 2027 года</b>.</p>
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
    <h3><i class="fas fa-location-dot"></i> ${g.title}</h3>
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
    <h3><i class="fas fa-triangle-exclamation"></i> ${b.title}</h3>
    <p>${b.text}</p>
  `).join("");
}

/* ПОИСК */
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
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function initParticles() {
  particles = [];
  const count = Math.min(55, Math.floor(window.innerWidth / 24));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35,
      a: Math.random() * 0.4 + 0.15
    });
  }
}
initParticles();

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    ctx.fillStyle = `rgba(139, 92, 246, ${p.a})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();
