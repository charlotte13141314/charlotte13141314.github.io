/**
 * 熊睿 · 个人荣誉与学术档案交互逻辑
 * 纯原生 JS，零外部依赖，兼容 file:// 本地双击与静态托管部署。
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("PORTFOLIO_DATA 未加载，请确认 data.js 位于同一目录。");
    return;
  }

  const state = {
    category: "all",
    level: "all",
    search: "",
    yearFilter: null,
    sort: "date-desc",
    view: "gallery",
    filtered: [...DATA.awards],
    lbIndex: -1,
    lbZoom: 1,
  };

  const els = {
    themeToggle: document.getElementById("themeToggle"),
    printBtn: document.getElementById("printBtn"),
    menuToggle: document.getElementById("menuToggle"),
    mobileNav: document.getElementById("mobileNav"),
    profileBadge: document.getElementById("profileBadge"),
    profileName: document.getElementById("profileName"),
    profileEn: document.getElementById("profileEn"),
    profileTagline: document.getElementById("profileTagline"),
    profileBio: document.getElementById("profileBio"),
    brandName: document.getElementById("brandName"),
    brandMonogram: document.getElementById("brandMonogram"),
    footerName: document.getElementById("footerName"),
    quickTags: document.getElementById("quickTags"),
    kpiGrid: document.getElementById("kpiGrid"),
    catDistribution: document.getElementById("catDistribution"),
    yearSpark: document.getElementById("yearSpark"),
    highlightsIntro: document.getElementById("highlightsIntro"),
    highlightsGrid: document.getElementById("highlightsGrid"),
    cspCard: document.getElementById("cspCard"),
    categoryTabs: document.getElementById("categoryTabs"),
    levelPills: document.getElementById("levelPills"),
    searchInput: document.getElementById("searchInput"),
    sortSelect: document.getElementById("sortSelect"),
    viewGallery: document.getElementById("viewGallery"),
    viewTable: document.getElementById("viewTable"),
    resultCount: document.getElementById("resultCount"),
    vaultDesc: document.getElementById("vaultDesc"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    awardsGrid: document.getElementById("awardsGrid"),
    awardsTableWrap: document.getElementById("awardsTableWrap"),
    awardsTableBody: document.getElementById("awardsTableBody"),
    emptyState: document.getElementById("emptyState"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    timelineStages: document.getElementById("timelineStages"),
    eduList: document.getElementById("eduList"),
    skillsGrid: document.getElementById("skillsGrid"),
    profileLocation: document.getElementById("profileLocation"),
    contactLinks: document.getElementById("contactLinks"),
    lightbox: document.getElementById("lightbox"),
    lbBackdrop: document.getElementById("lbBackdrop"),
    lbClose: document.getElementById("lbClose"),
    lbPrev: document.getElementById("lbPrev"),
    lbNext: document.getElementById("lbNext"),
    lbCounter: document.getElementById("lbCounter"),
    lbViewport: document.getElementById("lbViewport"),
    lbImage: document.getElementById("lbImage"),
    lbBadges: document.getElementById("lbBadges"),
    lbTitle: document.getElementById("lbTitle"),
    lbAward: document.getElementById("lbAward"),
    lbSummary: document.getElementById("lbSummary"),
    lbDetails: document.getElementById("lbDetails"),
    lbPrivacyNote: document.getElementById("lbPrivacyNote"),
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function catLabel(catId) {
    const found = DATA.categories.find((c) => c.id === catId);
    return found ? found.label : catId;
  }

  function stageLabel(stageId) {
    return DATA.stageMeta[stageId] ? DATA.stageMeta[stageId].label : stageId;
  }

  function levelBadgeClass(level) {
    if (level === "national") return "level-national";
    if (level === "provincial") return "level-provincial";
    if (level === "cert") return "level-cert";
    return "";
  }

  function parseDateKey(d) {
    const parts = String(d || "").split("-").map(Number);
    const y = parts[0] || 0;
    const m = parts[1] || 0;
    const day = parts[2] || 0;
    return y * 10000 + m * 100 + day;
  }

  /* 1. 个人信息与统计渲染 */
  function renderProfileAndTelemetry() {
    const p = DATA.profile;
    els.profileBadge.textContent = p.badge;
    els.profileName.textContent = p.name;
    els.profileEn.textContent = p.enName;
    els.profileTagline.textContent = p.tagline;
    els.profileBio.textContent = p.bio;
    els.brandName.textContent = p.name;
    els.brandMonogram.textContent = p.monogram;
    els.footerName.textContent = `${p.name} · 个人荣誉与学术档案`;
    els.highlightsIntro.textContent = p.highlightsIntro;
    els.profileLocation.textContent = p.location;

    els.quickTags.innerHTML = p.quickTags
      .map((t) => `<span class="hero-tag">${esc(t)}</span>`)
      .join("");

    // 动态计算 KPI
    const totalCount = DATA.awards.length;
    const redactedCount = DATA.awards.filter((a) => a.redacted).length;
    if (els.vaultDesc) {
      els.vaultDesc.textContent = `完整收录 ${totalCount} 项竞赛证书、能力认证与校级荣誉。点击任意卡片可高清缩放查阅原件；${redactedCount} 份含身份证号的证书已做不可逆隐私脱敏。`;
    }
    if (els.emptyResetBtn) {
      els.emptyResetBtn.textContent = `显示全部 ${totalCount} 项`;
    }
    const nationalCount = DATA.awards.filter((a) => a.level === "national").length;
    const latestCsp = DATA.cspProgression[DATA.cspProgression.length - 1];
    const years = DATA.awards.map((a) => a.year);
    const minY = Math.min(...years);
    const maxY = Math.max(...years);

    const kpis = [
      { value: `${totalCount}`, unit: "项", label: "归档荣誉与权威认证", accent: false },
      { value: `${latestCsp.total}`, unit: "分", label: `CCF CSP · 累计 Top ${latestCsp.overallTop}`, accent: true },
      { value: `${nationalCount}`, unit: "项", label: "国家级 / 国际级竞赛奖", accent: false },
      { value: `${minY}–${maxY}`, unit: "", label: "跨越本硕与中学的持续进阶", accent: false },
    ];
    els.kpiGrid.innerHTML = kpis
      .map(
        (k) => `
        <div class="kpi-item">
          <div class="kpi-value ${k.accent ? "accent" : ""}">${esc(k.value)}${k.unit ? `<span class="unit">${esc(k.unit)}</span>` : ""}</div>
          <div class="kpi-label">${esc(k.label)}</div>
        </div>`
      )
      .join("");

    // 类别分布条（点击联动筛选）
    const colors = {
      algo: "",
      math: "gold",
      cert: "teal",
      ai: "",
      campus: "slate",
    };
    const catCounts = DATA.categories
      .filter((c) => c.id !== "all")
      .map((c) => ({
        ...c,
        count: DATA.awards.filter((a) => a.category === c.id).length,
      }))
      .sort((a, b) => b.count - a.count);
    const maxCat = Math.max(...catCounts.map((c) => c.count), 1);

    els.catDistribution.innerHTML = catCounts
      .map(
        (c) => `
        <button type="button" class="cat-bar-row" data-jump-cat="${esc(c.id)}" title="筛选：${esc(c.label)}">
          <span class="cat-bar-label">${esc(c.label)}</span>
          <span class="cat-bar-track">
            <span class="cat-bar-fill ${colors[c.id] || ""}" style="width:${(c.count / maxCat) * 100}%"></span>
          </span>
          <span class="cat-bar-count">${c.count}</span>
        </button>`
      )
      .join("");

    els.catDistribution.querySelectorAll("[data-jump-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-jump-cat");
        state.level = "all";
        state.yearFilter = null;
        state.search = "";
        els.searchInput.value = "";
        syncControlsUI();
        applyFilters();
        document.getElementById("awards").scrollIntoView({ behavior: "smooth" });
      });
    });

    // 年度获奖态势柱状图（点击按年份筛选）
    const yearMap = new Map();
    DATA.awards.forEach((a) => {
      yearMap.set(a.year, (yearMap.get(a.year) || 0) + 1);
    });
    const sortedYears = Array.from(yearMap.keys()).sort((a, b) => a - b);
    const maxYearCount = Math.max(...Array.from(yearMap.values()), 1);

    els.yearSpark.style.gridTemplateColumns = `repeat(${sortedYears.length}, 1fr)`;
    els.yearSpark.innerHTML = sortedYears
      .map((y) => {
        const cnt = yearMap.get(y);
        const h = Math.max(12, Math.round((cnt / maxYearCount) * 100));
        return `
          <button type="button" class="year-col" data-jump-year="${y}" title="查看 ${y} 年 ${cnt} 项荣誉">
            <span class="year-count">${cnt}</span>
            <span class="year-bar-wrap">
              <span class="year-bar" style="height:${h}%"></span>
            </span>
            <span class="year-label">${y}</span>
          </button>`;
      })
      .join("");

    els.yearSpark.querySelectorAll("[data-jump-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const yr = btn.getAttribute("data-jump-year");
        state.category = "all";
        state.level = "all";
        state.yearFilter = Number(yr);
        state.search = "";
        els.searchInput.value = "";
        syncControlsUI();
        applyFilters();
        document.getElementById("awards").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* 2. 核心成就精选 + CCF CSP 进阶卡片 */
  function renderHighlights() {
    const featured = DATA.awards
      .filter((a) => a.highlight)
      .sort((a, b) => b.rankWeight - a.rankWeight);

    els.highlightsGrid.innerHTML = featured
      .map(
        (a) => `
        <button type="button" class="hl-card reveal" data-award-id="${esc(a.id)}">
          <div class="hl-media">
            <span class="hl-tag">${esc(a.highlightTag || a.levelLabel)}</span>
            <img src="${esc(a.thumb)}" alt="${esc(a.title)}证书缩略图" loading="lazy" />
            ${a.redacted ? '<span class="privacy-chip">已脱敏</span>' : ""}
          </div>
          <div class="hl-body">
            <div class="hl-top-meta">
              <span>${esc(a.displayDate)}</span>
              <span>${esc(stageLabel(a.stage))}</span>
            </div>
            <h3 class="hl-title">${esc(a.shortTitle)}</h3>
            <span class="hl-award">${esc(a.award)}</span>
            <p class="hl-summary">${esc(a.summary)}</p>
          </div>
        </button>`
      )
      .join("");

    els.highlightsGrid.querySelectorAll("[data-award-id]").forEach((btn) => {
      btn.addEventListener("click", () => openLightboxById(btn.getAttribute("data-award-id")));
    });

    // CCF CSP 进阶对比
    const [r1, r2] = DATA.cspProgression;
    const diff = r2.total - r1.total;
    els.cspCard.innerHTML = `
      <div class="csp-head">
        <div>
          <span class="mono-kicker">CCF CSP PROGRESSION</span>
          <h3>CCF 计算机软件能力认证进阶记录</h3>
          <p>连续两次 C/C++ 现场机考均位于全国前 5%，最新成绩进入累计 27.3 万名考生前 2.92%。</p>
        </div>
        <span class="csp-delta">${r1.total} → ${r2.total} 分（+${diff}）</span>
      </div>
      <div class="csp-runs">
        ${DATA.cspProgression
          .map((run, idx) => {
            const isLatest = idx === DATA.cspProgression.length - 1;
            return `
            <button type="button" class="csp-run ${isLatest ? "latest" : ""}" data-award-id="${esc(run.awardId)}">
              <div class="csp-run-top">
                <span class="csp-run-label">${esc(run.label)} · ${esc(run.lang)}</span>
                <span class="csp-run-date">${esc(run.date)}</span>
              </div>
              <div class="csp-score-row">
                <span class="csp-total">${run.total}<small>/ ${run.maxScore}</small></span>
                <span class="csp-rank">累计前 <strong>${esc(run.overallTop)}</strong>（${esc(run.overallCount)} 人）</span>
              </div>
              <div class="csp-tasks" aria-label="各题得分">
                ${run.tasks
                  .map((score, tIdx) => {
                    const cls = score === 100 ? "full" : score > 0 ? "mid" : "";
                    return `
                    <div class="task-col">
                      <div class="task-bar-bg">
                        <div class="task-bar-fill ${cls}" style="height:${Math.max(0, score)}%"></div>
                      </div>
                      <div class="task-meta">
                        <span>T${tIdx + 1}</span>
                        <strong>${score}</strong>
                      </div>
                    </div>`;
                  })
                  .join("")}
              </div>
              <div class="csp-foot">
                <span>本次前 ${esc(run.currentTop)}（${esc(run.currentCount)} 人）· 均分 ${run.avgCurrent}</span>
                <span class="csp-open-hint">查看成绩单 →</span>
              </div>
            </button>`;
          })
          .join("")}
      </div>`;

    els.cspCard.querySelectorAll("[data-award-id]").forEach((btn) => {
      btn.addEventListener("click", () => openLightboxById(btn.getAttribute("data-award-id")));
    });
  }

  /* 3. 控制栏渲染与筛选逻辑 */
  function renderControls() {
    els.categoryTabs.innerHTML = DATA.categories
      .map((c) => {
        const count =
          c.id === "all"
            ? DATA.awards.length
            : DATA.awards.filter((a) => a.category === c.id).length;
        return `
        <button type="button" class="cat-tab ${state.category === c.id ? "active" : ""}" role="tab" aria-selected="${state.category === c.id}" data-cat="${esc(c.id)}">
          <span>${esc(c.label)}</span>
          <span class="tab-count">${count}</span>
        </button>`;
      })
      .join("");

    els.categoryTabs.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-cat");
        syncControlsUI();
        applyFilters();
      });
    });

    els.levelPills.innerHTML = DATA.levels
      .map(
        (l) => `
        <button type="button" class="level-pill ${state.level === l.id ? "active" : ""}" data-level="${esc(l.id)}">
          ${esc(l.label)}
        </button>`
      )
      .join("");

    els.levelPills.querySelectorAll("[data-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.level = btn.getAttribute("data-level");
        syncControlsUI();
        applyFilters();
      });
    });
  }

  function syncControlsUI() {
    els.categoryTabs.querySelectorAll("[data-cat]").forEach((btn) => {
      const active = btn.getAttribute("data-cat") === state.category;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    els.levelPills.querySelectorAll("[data-level]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-level") === state.level);
    });
    els.viewGallery.classList.toggle("active", state.view === "gallery");
    els.viewGallery.setAttribute("aria-pressed", String(state.view === "gallery"));
    els.viewTable.classList.toggle("active", state.view === "table");
    els.viewTable.setAttribute("aria-pressed", String(state.view === "table"));
  }

  function applyFilters() {
    const q = state.search.trim().toLowerCase();
    const list = DATA.awards.filter((a) => {
      if (state.category !== "all" && a.category !== state.category) return false;
      if (state.level !== "all" && a.level !== state.level) return false;
      if (state.yearFilter !== null && a.year !== state.yearFilter) return false;
      if (q) {
        const hay = [
          a.title,
          a.shortTitle,
          a.award,
          a.issuer,
          a.displayDate,
          String(a.year),
          a.levelLabel,
          catLabel(a.category),
          stageLabel(a.stage),
          a.certNo,
          a.summary,
          a.meta,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (state.sort === "weight-desc") {
        if (b.rankWeight !== a.rankWeight) return b.rankWeight - a.rankWeight;
        return parseDateKey(b.date) - parseDateKey(a.date);
      }
      if (state.sort === "date-asc") {
        return parseDateKey(a.date) - parseDateKey(b.date);
      }
      return parseDateKey(b.date) - parseDateKey(a.date);
    });

    state.filtered = list;

    const yearSuffix = state.yearFilter ? ` · ${state.yearFilter} 年` : "";
    els.resultCount.textContent = `当前展示 ${list.length} / ${DATA.awards.length} 项${yearSuffix}`;
    const hasFilter =
      state.category !== "all" ||
      state.level !== "all" ||
      state.yearFilter !== null ||
      q.length > 0;
    els.resetFiltersBtn.hidden = !hasFilter;

    renderAwardsViews();
  }

  function renderAwardsViews() {
    const list = state.filtered;
    const isEmpty = list.length === 0;
    els.emptyState.hidden = !isEmpty;

    // 无论当前处于哪个视图，都同步渲染表格，保证 @media print 始终打印完整当前筛选清单
    els.awardsTableBody.innerHTML = list
      .map(
        (a) => `
        <tr>
          <td class="mono">${esc(a.displayDate)}</td>
          <td>
            <div class="table-title-main">${esc(a.title)}</div>
            <div class="table-title-sub">${esc(catLabel(a.category))} · ${esc(stageLabel(a.stage))}${a.redacted ? " · 展示副本已脱敏" : ""}</div>
          </td>
          <td><strong style="color:var(--crimson)">${esc(a.award)}</strong></td>
          <td><span class="table-level-chip">${esc(a.levelLabel)}</span></td>
          <td>${esc(a.issuer)}</td>
          <td class="no-print">
            <button type="button" class="table-preview-btn" data-award-id="${esc(a.id)}">查看原件</button>
          </td>
        </tr>`
      )
      .join("");

    els.awardsTableBody.querySelectorAll("[data-award-id]").forEach((btn) => {
      btn.addEventListener("click", () => openLightboxById(btn.getAttribute("data-award-id")));
    });

    if (isEmpty) {
      els.awardsGrid.innerHTML = "";
      els.awardsGrid.hidden = true;
      els.awardsTableWrap.hidden = true;
      return;
    }

    els.awardsGrid.hidden = state.view !== "gallery";
    els.awardsTableWrap.hidden = state.view !== "table";

    els.awardsGrid.innerHTML = list
      .map(
        (a) => `
        <button type="button" class="award-card" data-award-id="${esc(a.id)}">
          <div class="award-frame">
            <span class="award-level-badge ${levelBadgeClass(a.level)}">${esc(a.levelLabel)}</span>
            <img src="${esc(a.thumb)}" alt="${esc(a.title)}证书" loading="lazy" />
            ${
              a.redacted
                ? `<span class="privacy-chip" title="证件号已做不可逆隐私脱敏">
                     <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                     已脱敏
                   </span>`
                : ""
            }
          </div>
          <div class="award-body">
            <div class="award-meta-top">
              <span>${esc(a.displayDate)}</span>
              <span>${esc(catLabel(a.category))}</span>
            </div>
            <h3 class="award-title">${esc(a.title)}</h3>
            <span class="award-tier">${esc(a.award)}</span>
            <p class="award-issuer">${esc(a.issuer)}</p>
          </div>
        </button>`
      )
      .join("");

    els.awardsGrid.querySelectorAll("[data-award-id]").forEach((btn) => {
      btn.addEventListener("click", () => openLightboxById(btn.getAttribute("data-award-id")));
    });
  }

  function resetAllFilters() {
    state.category = "all";
    state.level = "all";
    state.yearFilter = null;
    state.search = "";
    els.searchInput.value = "";
    syncControlsUI();
    applyFilters();
  }

  /* 4. 成长轨迹时间轴 */
  function renderTimeline() {
    const stageOrder = ["master", "undergrad", "highschool"];
    els.timelineStages.innerHTML = stageOrder
      .map((stageId) => {
        const items = DATA.awards
          .filter((a) => a.stage === stageId)
          .sort((a, b) => parseDateKey(b.date) - parseDateKey(a.date));
        if (!items.length) return "";

        const byYear = new Map();
        items.forEach((a) => {
          if (!byYear.has(a.year)) byYear.set(a.year, []);
          byYear.get(a.year).push(a);
        });
        const years = Array.from(byYear.keys()).sort((a, b) => b - a);
        const meta = DATA.stageMeta[stageId];

        return `
        <div class="stage-block reveal">
          <div class="stage-header">
            <h3 class="stage-title">${esc(meta.label)}</h3>
            <span class="stage-period">${esc(meta.period)} · 共 ${items.length} 项</span>
          </div>
          <div class="year-groups">
            ${years
              .map(
                (y) => `
              <div class="year-row">
                <div class="year-node">${y}</div>
                <div class="year-chips">
                  ${byYear
                    .get(y)
                    .map(
                      (a) => `
                    <button type="button" class="tl-chip" data-award-id="${esc(a.id)}">
                      <span class="tl-chip-date">${esc(a.displayDate.slice(5))}</span>
                      <span class="tl-chip-name">${esc(a.shortTitle)}</span>
                      <span class="tl-chip-award">${esc(a.award)}</span>
                    </button>`
                    )
                    .join("")}
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>`;
      })
      .join("");

    els.timelineStages.querySelectorAll("[data-award-id]").forEach((btn) => {
      btn.addEventListener("click", () => openLightboxById(btn.getAttribute("data-award-id")));
    });
  }

  /* 5. 教育背景与核心能力 */
  function renderEducationAndSkills() {
    els.eduList.innerHTML = DATA.education
      .map(
        (e) => `
        <article class="edu-item ${esc(e.stage)}">
          <div class="edu-top">
            <span class="edu-school">${esc(e.school)} · ${esc(e.college)}</span>
            <span class="edu-period">${esc(e.period)}</span>
          </div>
          <div class="edu-degree">${esc(e.degree)}</div>
          <p class="edu-desc">${esc(e.desc)}</p>
        </article>`
      )
      .join("");

    const contact = DATA.profile.contact || {};
    const links = [];
    if (contact.email) {
      links.push(`<a class="contact-pill" href="mailto:${esc(contact.email)}">邮箱：${esc(contact.email)}</a>`);
    }
    if (contact.github) {
      links.push(`<a class="contact-pill" href="${esc(contact.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`);
    }
    if (contact.homepage) {
      links.push(`<a class="contact-pill" href="${esc(contact.homepage)}" target="_blank" rel="noopener noreferrer">个人主页 ↗</a>`);
    }
    els.contactLinks.innerHTML = links.join("");

    els.skillsGrid.innerHTML = DATA.skills
      .map(
        (s) => `
        <article class="skill-card">
          <div class="skill-top">
            <h4 class="skill-title">${esc(s.title)}</h4>
            <span class="skill-metric">${esc(s.metric)}</span>
          </div>
          <p class="skill-desc">${esc(s.desc)}</p>
        </article>`
      )
      .join("");
  }

  /* 6. 高清证书灯箱 */
  function activeLightboxPool() {
    return state.filtered.length ? state.filtered : DATA.awards;
  }

  function openLightboxById(awardId) {
    let pool = activeLightboxPool();
    let idx = pool.findIndex((a) => a.id === awardId);
    if (idx === -1) {
      // 若当前筛选隐藏了该条目（如从核心成就/时间轴打开），回退到全量列表
      pool = DATA.awards;
      idx = pool.findIndex((a) => a.id === awardId);
      state.lbPool = pool;
    } else {
      state.lbPool = pool;
    }
    if (idx === -1) return;
    state.lbIndex = idx;
    state.lbZoom = 1;
    els.lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    updateLightbox();
    els.lbClose.focus();
  }

  function closeLightbox() {
    els.lightbox.hidden = true;
    document.body.style.overflow = "";
    state.lbIndex = -1;
    setZoom(1);
  }

  function stepLightbox(delta) {
    const pool = state.lbPool || DATA.awards;
    if (!pool.length) return;
    state.lbIndex = (state.lbIndex + delta + pool.length) % pool.length;
    setZoom(1);
    updateLightbox();
  }

  function setZoom(z) {
    state.lbZoom = z;
    const isZoomed = z > 1;
    els.lbViewport.classList.toggle("zoomed", isZoomed);
    if (isZoomed) {
      els.lbImage.style.width = `${Math.round(z * 100)}%`;
    } else {
      els.lbImage.style.width = "";
    }
    document.querySelectorAll(".lb-tool-btn").forEach((btn) => {
      const bz = Number(btn.getAttribute("data-zoom"));
      const active = bz === z;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function updateLightbox() {
    const pool = state.lbPool || DATA.awards;
    const a = pool[state.lbIndex];
    if (!a) return;

    els.lbCounter.textContent = `${state.lbIndex + 1} / ${pool.length}`;
    els.lbImage.src = a.full;
    els.lbImage.alt = `${a.title} 证书原件`;

    els.lbBadges.innerHTML = `
      <span class="lb-badge ${a.level === "national" ? "national" : ""}">${esc(a.levelLabel)}</span>
      <span class="lb-badge">${esc(catLabel(a.category))}</span>
      <span class="lb-badge">${esc(stageLabel(a.stage))}</span>`;

    els.lbTitle.textContent = a.title;
    els.lbAward.textContent = a.award;
    els.lbSummary.textContent = a.summary;

    const rows = [
      ["颁发 / 认证日期", a.displayDate],
      ["颁发机构", a.issuer],
    ];
    if (a.certNo) rows.push(["证书 / 注册编号", a.certNo]);
    if (a.meta) rows.push(["补充信息", a.meta]);

    els.lbDetails.innerHTML = rows
      .map(
        ([k, v]) => `
        <div class="lb-detail-row">
          <dt>${esc(k)}</dt>
          <dd>${esc(v)}</dd>
        </div>`
      )
      .join("");

    els.lbPrivacyNote.hidden = !a.redacted;
  }

  /* 7. 主题、导航、滚动监听与渐入动效 */
  function bindEvents() {
    els.themeToggle.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "light";
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("xr_theme", next);
      } catch (e) {}
    });

    els.printBtn.addEventListener("click", () => window.print());

    els.menuToggle.addEventListener("click", () => {
      const open = els.mobileNav.hidden;
      els.mobileNav.hidden = !open;
      els.menuToggle.setAttribute("aria-expanded", String(open));
    });

    els.mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        els.mobileNav.hidden = true;
        els.menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    els.searchInput.addEventListener("input", () => {
      state.search = els.searchInput.value;
      applyFilters();
    });

    els.sortSelect.addEventListener("change", () => {
      state.sort = els.sortSelect.value;
      applyFilters();
    });

    els.viewGallery.addEventListener("click", () => {
      state.view = "gallery";
      syncControlsUI();
      renderAwardsViews();
    });

    els.viewTable.addEventListener("click", () => {
      state.view = "table";
      syncControlsUI();
      renderAwardsViews();
    });

    els.resetFiltersBtn.addEventListener("click", resetAllFilters);
    els.emptyResetBtn.addEventListener("click", resetAllFilters);

    // 灯箱交互
    els.lbClose.addEventListener("click", closeLightbox);
    els.lbBackdrop.addEventListener("click", closeLightbox);
    els.lbPrev.addEventListener("click", () => stepLightbox(-1));
    els.lbNext.addEventListener("click", () => stepLightbox(1));

    document.querySelectorAll(".lb-tool-btn").forEach((btn) => {
      btn.addEventListener("click", () => setZoom(Number(btn.getAttribute("data-zoom"))));
    });

    els.lbViewport.addEventListener("click", (e) => {
      if (e.target === els.lbImage) {
        setZoom(state.lbZoom === 1 ? 1.5 : 1);
      }
    });

    window.addEventListener("keydown", (e) => {
      if (els.lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  function setupScrollEffects() {
    // 渐入动效
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in-view");
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("in-view"));
    }

    // 导航高亮 Scroll Spy
    const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              const id = `#${en.target.id}`;
              navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === id));
            }
          });
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((s) => spy.observe(s));
    }
  }

  /* 初始化 */
  renderProfileAndTelemetry();
  renderHighlights();
  renderControls();
  applyFilters();
  renderTimeline();
  renderEducationAndSkills();
  bindEvents();
  setupScrollEffects();
})();
