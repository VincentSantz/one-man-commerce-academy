(function () {
  const data = window.ACADEMY_DATA;
  const formatRp = (num) => 'Rp ' + Math.round(num).toLocaleString('id-ID');

  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  }

  // 0. Scroll Progress Bar & Reveal Animations
  const scrollProgress = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = pct + '%';
  }, { passive: true });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // 0b. GoldenPrime B2B Tier Simulator
  const tierSelector = document.getElementById('tierSelector');
  const tierOutput = document.getElementById('tierOutput');
  let activeTierKg = 10;

  function renderTierSimulator() {
    if (!tierOutput) return;
    const pricePerKg = 85000;
    const hppPerKg = 52000;
    const cargoPerKg = 6000;
    const profitPerKg = pricePerKg - hppPerKg - cargoPerKg; // 27000

    const omzet = activeTierKg * pricePerKg;
    const profit = activeTierKg * profitPerKg;
    const hoursPerWeek = activeTierKg <= 10 ? '2–3 jam/minggu' : activeTierKg <= 100 ? '6–8 jam/minggu' : '10–12 jam/minggu (Maklon kirim langsung)';

    tierOutput.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:12px; text-align:center;">
        <div>
          <div style="font-size:0.75rem; color:#94a3b8;">Omzet Bulanan</div>
          <div style="font-size:1.15rem; font-weight:800; color:#fff;">${formatRp(omzet)}</div>
        </div>
        <div>
          <div style="font-size:0.75rem; color:#94a3b8;">Profit Bersih (31,7%)</div>
          <div style="font-size:1.15rem; font-weight:800; color:#34d399;">${formatRp(profit)}</div>
        </div>
        <div>
          <div style="font-size:0.75rem; color:#94a3b8;">Waktu Kerja 1 Orang</div>
          <div style="font-size:0.92rem; font-weight:700; color:#fbbf24; margin-top:3px;">${hoursPerWeek}</div>
        </div>
      </div>
    `;
  }

  if (tierSelector) {
    tierSelector.querySelectorAll('.tier-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        tierSelector.querySelectorAll('.tier-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeTierKg = Number(btn.dataset.kg);
        renderTierSimulator();
      });
    });
    renderTierSimulator();
  }

  // 1. Interactive System Architecture
  let activeNodeId = data.systemNodes[0].id;
  let systemMode = 'b2b';
  const flowTrack = document.getElementById('flowTrack');
  const nodeInspector = document.getElementById('nodeInspector');
  const systemModeToggle = document.getElementById('systemModeToggle');

  const B2B_NOTES = {
    sourcing: 'Untuk B2B (seperti GoldenPrime), pastikan pabrik maklon punya sertifikasi PIRT/Halal & mesin Retort agar tahan kirim kargo.',
    storefront: 'Di jalur B2B, "toko" utamamu adalah Katalog PDF 2-halaman + form PO WhatsApp/Invoice—tidak wajib ribet setup marketplace.',
    traffic: 'Traffic B2B bukan dari video viral, melainkan 10 outreach personal/hari ke kafe/katering + pengiriman Sample Box.',
    fulfillment: 'Pengiriman B2B memakai kargo (JNE Trucking / Dakota / Lalamove) langsung dari gudang maklon ke dapur klien.',
    automation: 'Gunakan Google Sheets untuk melacak tanggal repeat order klien dan tagihan invoice bulanan.'
  };

  if (systemModeToggle) {
    systemModeToggle.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        systemModeToggle.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        systemMode = btn.dataset.mode;
        renderSystem();
      });
    });
  }

  function renderSystem() {
    flowTrack.innerHTML = data.systemNodes
      .map(
        (n) => `
      <div class="flow-node ${n.id === activeNodeId ? 'active' : ''}" data-id="${n.id}" role="button" tabindex="0">
        <div class="node-step">${n.step}</div>
        <div class="node-icon">${n.icon}</div>
        <div class="node-title">${n.title}</div>
        <div class="node-sub">${n.sub}</div>
      </div>`
      )
      .join('');

    const node = data.systemNodes.find((n) => n.id === activeNodeId);
    const activeTip = systemMode === 'b2b' ? B2B_NOTES[node.id] : node.tip;
    const tipLabel = systemMode === 'b2b' ? '🏢 Fokus B2B (GoldenPrime):' : '🛒 Tips Pemula B2C:';

    nodeInspector.innerHTML = `
      <span class="pill" style="margin-bottom:8px;">${node.step} • Mode ${systemMode.toUpperCase()}</span>
      <h3>${node.icon} ${node.title}</h3>
      <p style="font-size:0.92rem; color:var(--text-muted); margin-top:6px;">${node.what}</p>
      <div class="inspector-meta">
        <div class="meta-box"><strong>Estimasi Biaya</strong>${node.cost}</div>
        <div class="meta-box"><strong>Waktu Kerja</strong>${node.time}</div>
      </div>
      <div style="font-size:0.82rem; font-weight:700;">Tools yang Dipakai:</div>
      <div class="tool-tags">
        ${node.tools.map((t) => `<span class="tool-tag">${t}</span>`).join('')}
      </div>
      <div style="margin-top:14px; padding:12px 14px; background:var(--amber-light); border-radius:10px; font-size:0.84rem; color:#92400e;">
        💡 <strong>${tipLabel}</strong> ${activeTip}
      </div>
    `;

    flowTrack.querySelectorAll('.flow-node').forEach((el) => {
      el.addEventListener('click', () => {
        activeNodeId = el.dataset.id;
        renderSystem();
      });
    });
  }

  // 2. Business Models + Quiz
  const modelsGrid = document.getElementById('modelsGrid');
  const quizBudget = document.getElementById('quizBudget');
  const quizSkill = document.getElementById('quizSkill');
  const quizTime = document.getElementById('quizTime');
  const quizResult = document.getElementById('quizResult');

  function getRecommendedModel() {
    const b = quizBudget.value;
    const s = quizSkill.value;
    if (b === 'low') {
      return s === 'design' ? 'pod' : 'dropship';
    }
    if (b === 'mid') {
      return 'whitelabel';
    }
    return s === 'brand' || quizTime.value === 'full' ? 'maklon' : 'whitelabel';
  }

  function renderModels() {
    const recId = getRecommendedModel();
    const recModel = data.businessModels.find((m) => m.id === recId);

    modelsGrid.innerHTML = data.businessModels
      .map(
        (m) => `
      <div class="model-card ${m.id === recId ? 'recommended' : ''}">
        <span class="model-badge">${m.id === recId ? '⭐ Cocok Untukmu' : m.badge}</span>
        <h3>${m.name}</h3>
        <p style="font-size:0.86rem; color:var(--text-muted);">${m.desc}</p>
        <div style="font-size:0.82rem; margin-top:auto;">
          <div><strong>Modal:</strong> ${m.modal}</div>
          <div><strong>Margin:</strong> ${m.margin}</div>
        </div>
        <div class="meter-row">
          <span>Risiko</span>
          <div class="meter-bar"><div class="meter-fill" style="width:${m.risk}%; background:var(--amber);"></div></div>
        </div>
        <div class="meter-row">
          <span>Potensi Profit</span>
          <div class="meter-bar"><div class="meter-fill" style="width:${m.profit}%; background:var(--emerald);"></div></div>
        </div>
        <div style="font-size:0.78rem; color:var(--text-muted); border-top:1px solid var(--border); padding-top:8px; margin-top:4px;">
          <strong>Plus:</strong> ${m.pros}<br>
          <strong>Minus:</strong> ${m.cons}
        </div>
      </div>`
      )
      .join('');

    quizResult.innerHTML = `
      <div>
        <div style="font-size:0.8rem; font-weight:700; color:var(--emerald); text-transform:uppercase;">Rekomendasi Terbaik Untukmu</div>
        <div style="font-size:1.1rem; font-weight:800;">${recModel.name} (${recModel.modal})</div>
        <div style="font-size:0.88rem; color:var(--text-muted);">${recModel.desc}</div>
      </div>
      <a href="#gdocs" class="btn btn-emerald btn-sm">Buat Plan ${recModel.name} →</a>
    `;
  }

  [quizBudget, quizSkill, quizTime].forEach((el) => el.addEventListener('change', renderModels));

  // 3. Case Studies
  let activeCaseId = data.caseStudies[0].id;
  const caseTabs = document.getElementById('caseTabs');
  const caseContent = document.getElementById('caseContent');

  function renderCases() {
    caseTabs.innerHTML = data.caseStudies
      .map(
        (c) => `<button class="tab-btn ${c.id === activeCaseId ? 'active' : ''}" data-id="${c.id}">${c.tabLabel}</button>`
      )
      .join('');

    const cs = data.caseStudies.find((c) => c.id === activeCaseId);
    caseContent.innerHTML = `
      <span class="pill amber" style="margin-bottom:8px;">Model: ${cs.model}</span>
      <h3>${cs.title}</h3>
      <p style="color:var(--text-muted); margin-bottom:16px;">${cs.story}</p>
      <div class="kpi-grid">
        ${cs.kpis.map((k) => `<div class="kpi-box"><div class="val">${k.val}</div><div class="lbl">${k.lbl}</div></div>`).join('')}
      </div>
      <div class="case-grid" style="margin-top:20px;">
        <div style="background:var(--surface-alt); padding:16px; border-radius:12px;">
          <h4 style="margin-bottom:8px;">💰 Bedah Hitungan per Unit</h4>
          <ul style="padding-left:18px; font-size:0.9rem; color:var(--text-muted);">
            ${cs.breakdown.map((b) => `<li style="margin-bottom:6px;">${b}</li>`).join('')}
          </ul>
        </div>
        <div style="background:var(--emerald-light); padding:16px; border-radius:12px;">
          <h4 style="margin-bottom:10px;">⏱️ Rutinitas 1 Orang (Solo)</h4>
          <ul class="timeline-list">
            ${cs.workflow.map((w, idx) => `<li class="timeline-item"><span class="timeline-badge">Step ${idx + 1}</span><span>${w}</span></li>`).join('')}
          </ul>
        </div>
      </div>
    `;

    caseTabs.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCaseId = btn.dataset.id;
        renderCases();
      });
    });
  }

  // 4. Unit Economics Calculator
  const inPrice = document.getElementById('inPrice');
  const inHpp = document.getElementById('inHpp');
  const inFee = document.getElementById('inFee');
  const inAds = document.getElementById('inAds');
  const inGoal = document.getElementById('inGoal');
  const calcOutput = document.getElementById('calcOutput');

  function renderCalculator() {
    const price = Number(inPrice.value);
    const hpp = Number(inHpp.value);
    const feePct = Number(inFee.value);
    const ads = Number(inAds.value);
    const goal = Number(inGoal.value);

    document.getElementById('lblPrice').textContent = formatRp(price);
    document.getElementById('lblHpp').textContent = formatRp(hpp);
    document.getElementById('lblFee').textContent = feePct + '%';
    document.getElementById('lblAds').textContent = formatRp(ads);
    document.getElementById('lblGoal').textContent = formatRp(goal);

    const feeRp = (price * feePct) / 100;
    const profit = price - hpp - feeRp - ads;
    const marginPct = Math.round((profit / price) * 100);

    const pHpp = Math.min(100, Math.max(0, (hpp / price) * 100));
    const pFee = Math.min(100 - pHpp, Math.max(0, (feeRp / price) * 100));
    const pAds = Math.min(100 - pHpp - pFee, Math.max(0, (ads / price) * 100));
    const pProfit = Math.max(0, 100 - pHpp - pFee - pAds);

    const ordersPerMonth = profit > 0 ? Math.ceil(goal / profit) : 0;
    const ordersPerDay = profit > 0 ? Math.ceil(ordersPerMonth / 30) : 0;

    calcOutput.innerHTML = `
      <h3>Distribusi Setiap Rp 100 dari Pembeli</h3>
      <div class="stacked-bar">
        <div class="bar-seg" style="width:${pHpp}%; background:#64748b;" title="HPP">${pHpp >= 12 ? Math.round(pHpp)+'%' : ''}</div>
        <div class="bar-seg" style="width:${pFee}%; background:#d97706;" title="Fee">${pFee >= 10 ? Math.round(pFee)+'%' : ''}</div>
        <div class="bar-seg" style="width:${pAds}%; background:#0284c7;" title="Iklan">${pAds >= 10 ? Math.round(pAds)+'%' : ''}</div>
        <div class="bar-seg" style="width:${pProfit}%; background:#059669;" title="Profit">${pProfit >= 12 ? Math.round(pProfit)+'%' : ''}</div>
      </div>

      <div class="legend-grid">
        <div class="legend-item"><span class="dot" style="background:#64748b;"></span> HPP: <strong>${formatRp(hpp)}</strong></div>
        <div class="legend-item"><span class="dot" style="background:#d97706;"></span> Fee (${feePct}%): <strong>${formatRp(feeRp)}</strong></div>
        <div class="legend-item"><span class="dot" style="background:#0284c7;"></span> Iklan: <strong>${formatRp(ads)}</strong></div>
        <div class="legend-item"><span class="dot" style="background:#059669;"></span> Profit Bersih: <strong style="color:${profit >= 0 ? 'var(--emerald)' : 'var(--rose)'}">${formatRp(profit)} (${marginPct}%)</strong></div>
      </div>

      <div style="margin-top:20px; padding:16px; border-radius:12px; background:${profit > 0 ? 'var(--emerald-light)' : 'var(--rose-light)'};">
        ${
          profit > 0
            ? `<div style="font-size:0.85rem; color:#065f46;">Untuk mencapai gaji <strong>${formatRp(goal)}/bulan</strong>, kamu butuh:</div>
               <div style="font-size:1.5rem; font-weight:800; color:#047857; margin-top:4px;">${ordersPerDay} Order / Hari <span style="font-size:0.9rem; font-weight:600;">(${ordersPerMonth} paket/bulan)</span></div>
               <div style="font-size:0.82rem; color:#065f46; margin-top:4px;">${marginPct < 20 ? '⚠️ Margin di bawah 20% agak tipis. Coba naikkan harga jual atau buat paket bundling!' : '✅ Margin sehat! Aman untuk scale-up dengan iklan atau affiliate.'}</div>`
            : `<div style="font-size:0.95rem; font-weight:700; color:var(--rose);">🚨 Rugi ${formatRp(Math.abs(profit))} per order! Naikkan harga jual atau turunkan HPP & biaya iklan.</div>`
        }
      </div>
    `;
  }

  [inPrice, inHpp, inFee, inAds, inGoal].forEach((el) => el.addEventListener('input', renderCalculator));

  const calcPresets = document.getElementById('calcPresets');
  if (calcPresets) {
    calcPresets.querySelectorAll('.preset-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        inPrice.value = btn.dataset.price;
        inHpp.value = btn.dataset.hpp;
        inFee.value = btn.dataset.fee;
        inAds.value = btn.dataset.ads;
        renderCalculator();
        showToast('Preset diterapkan ke kalkulator!');
      });
    });
  }

  // 4b. Singapore One-Man Company Insights
  const sg = data.singapore;
  const formatSgd = (num) => 'S$' + Math.round(num).toLocaleString('id-ID');
  let sgRevenueView = 'pct';
  let sgActiveBand = sg.revenueBands[sg.revenueBands.length - 1].id;
  let sgWho = 'foreign';
  let sgFitId = sg.fit[0].id;

  function renderSingaporeStatic() {
    document.getElementById('sgAsOf').textContent = '📅 ' + sg.asOf;
    document.getElementById('sgStats').innerHTML = sg.stats
      .map((s) => `<div class="sg-stat"><div class="val">${s.val}</div><div class="lbl">${s.lbl}</div><div class="note">${s.note}</div></div>`)
      .join('');

    document.getElementById('sgSectors').innerHTML = sg.sectors
      .map((s, i) => `<div class="sg-sector ${i === 0 ? 'top' : ''}">
          <div class="sg-sector-head"><strong>${i + 1}. ${s.name}</strong>${s.pct ? `<span class="pill sky" style="margin:0;">${s.pct}%</span>` : ''}</div>
          <span>${s.examples}</span>
        </div>`)
      .join('');
    document.getElementById('sgFacts').innerHTML = sg.founderFacts.map((f) => `<li>${f}</li>`).join('');

    const factors = document.getElementById('sgFactors');
    factors.innerHTML = sg.successFactors
      .map((f, i) => `<div class="sg-acc-item ${i === 0 ? 'open' : ''}">
          <button class="sg-acc-head" aria-expanded="${i === 0}"><span>${f.icon} <strong>${i + 1}. ${f.title}</strong></span><span class="sg-acc-icon">＋</span></button>
          <div class="sg-acc-body"><p>${f.body}</p><div class="sg-apply">💡 <strong>Untukmu:</strong> ${f.apply}</div></div>
        </div>`)
      .join('');
    factors.querySelectorAll('.sg-acc-head').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const open = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', open);
      });
    });

    const sgBadge = { yes: ['emerald', '✅ Berbasis Singapura'], partial: ['amber', '⚠️ Pernah di Singapura'], no: ['', 'ℹ️ Bukan Singapura'] };
    document.getElementById('sgExamples').innerHTML = sg.examples
      .map((e) => `<div class="card sg-example">
          <span class="pill ${sgBadge[e.sg][0]}" style="margin-bottom:8px;">${sgBadge[e.sg][1]}</span>
          <h4>${e.name} <span class="sg-muted">• ${e.company}</span></h4>
          <p class="sg-muted">${e.what}</p>
          <div class="sg-metric">${e.metric}</div>
          <p class="sg-quote">“${e.quote}”</p>
        </div>`)
      .join('');

    document.getElementById('sgActions').innerHTML = sg.actions.map((a) => `<li>${a}</li>`).join('');
    document.getElementById('sgSources').innerHTML = sg.sources
      .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`)
      .join('');

    document.querySelectorAll('#sgRevenueToggle .mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        sgRevenueView = btn.dataset.view;
        document.querySelectorAll('#sgRevenueToggle .mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderSgRevenue();
      });
    });
    document.querySelectorAll('#sgResidentToggle .mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        sgWho = btn.dataset.who;
        document.querySelectorAll('#sgResidentToggle .mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderSgEnablers();
      });
    });
    document.getElementById('sgTaxIn').addEventListener('input', renderSgTax);
  }

  function renderSgRevenue() {
    const max = Math.max(...sg.revenueBands.map((b) => b.pct));
    const bars = document.getElementById('sgBars');
    bars.innerHTML = sg.revenueBands
      .map((b) => {
        const value = sgRevenueView === 'pct' ? b.display : '~' + (Math.round((sg.totalCompanies * b.pct) / 100 / 100) * 100).toLocaleString('id-ID') + ' perusahaan';
        const width = Math.max((b.pct / max) * 100, 4);
        return `<button class="sg-bar-row ${b.id === sgActiveBand ? 'active' : ''}" data-id="${b.id}">
            <span class="sg-bar-label">${b.label}</span>
            <span class="sg-bar-track"><span class="sg-bar-fill" style="width:${width}%; background:${b.color};"></span></span>
            <span class="sg-bar-val">${value}</span>
          </button>`;
      })
      .join('');
    const band = sg.revenueBands.find((b) => b.id === sgActiveBand);
    document.getElementById('sgInsight').innerHTML = `<strong style="color:${band.color};">${band.label}:</strong> ${band.insight}`;
    bars.querySelectorAll('.sg-bar-row').forEach((row) => {
      row.addEventListener('click', () => {
        sgActiveBand = row.dataset.id;
        renderSgRevenue();
      });
    });
  }

  function renderSgEnablers() {
    const col = sgWho === 'foreign' ? 'Untuk warga asing' : 'Untuk warga lokal';
    document.getElementById('sgEnablers').innerHTML = `
      <thead><tr><th>Fasilitas</th><th>Biaya / Nilai</th><th>${col}</th></tr></thead>
      <tbody>${sg.enablers
        .map((e) => {
          const val = sgWho === 'foreign' ? e.foreign : e.local;
          const ok = /^(Bisa|Berlaku)/.test(val);
          return `<tr><td><strong>${e.item}</strong></td><td>${e.cost}</td><td><span class="sg-status ${ok ? 'ok' : 'warn'}">${ok ? '✅' : '⚠️'} ${val}</span></td></tr>`;
        })
        .join('')}</tbody>`;
  }

  function sgStartupTax(profit) {
    const first = Math.min(profit, 100000);
    const second = Math.min(Math.max(profit - 100000, 0), 100000);
    const exempt = first * 0.75 + second * 0.5;
    return Math.max(profit - exempt, 0) * 0.17;
  }

  function renderSgTax() {
    const profit = Number(document.getElementById('sgTaxIn').value);
    const tax = sgStartupTax(profit);
    const normal = profit * 0.17;
    document.getElementById('sgTaxLbl').textContent = formatSgd(profit);
    document.getElementById('sgTaxOut').innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-box"><div class="val">${formatSgd(tax)}</div><div class="lbl">Pajak dengan exemption</div></div>
        <div class="kpi-box"><div class="val">${((tax / profit) * 100).toFixed(2).replace('.', ',')}%</div><div class="lbl">Tarif efektif</div></div>
        <div class="kpi-box"><div class="val" style="color:var(--emerald);">${formatSgd(normal - tax)}</div><div class="lbl">Hemat vs tarif 17% penuh</div></div>
      </div>`;
  }

  function renderSgFit() {
    const tabs = document.getElementById('sgFitTabs');
    tabs.innerHTML = sg.fit
      .map((f) => `<button class="tab-btn ${f.id === sgFitId ? 'active' : ''}" data-id="${f.id}">${f.label}</button>`)
      .join('');
    const f = sg.fit.find((x) => x.id === sgFitId);
    const total = f.scores.reduce((a, b) => a + b, 0);
    const maxScore = f.scores.length * 2;
    const icon = ['❌', '🟡', '✅'];
    document.getElementById('sgFitContent').innerHTML = `
      <div class="sg-fit-score">
        <div class="sg-fit-meter"><span style="width:${(total / maxScore) * 100}%"></span></div>
        <strong>${total} / ${maxScore} cocok</strong>
      </div>
      <div class="sg-fit-list">
        ${sg.fitCriteria
          .map((c, i) => `<div class="sg-fit-row s${f.scores[i]}"><span>${icon[f.scores[i]]} <strong>${c}</strong></span><span class="sg-muted">${f.notes[i]}</span></div>`)
          .join('')}
      </div>
      <div class="sg-verdict">🧭 ${f.verdict}</div>
      <p class="sg-footnote">Penilaian ini adalah tafsiran dari pola riset, bukan data resmi.</p>`;
    tabs.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        sgFitId = btn.dataset.id;
        renderSgFit();
      });
    });
  }

  function renderSingapore() {
    if (!sg || !document.getElementById('singapura')) return;
    renderSingaporeStatic();
    renderSgRevenue();
    renderSgEnablers();
    renderSgTax();
    renderSgFit();
  }

  // 5. 30-Day Roadmap with localStorage
  const STORAGE_KEY = 'omc_roadmap_v1';
  let checkedState = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  const roadmapGrid = document.getElementById('roadmapGrid');
  const roadmapProgressText = document.getElementById('roadmapProgressText');

  function renderRoadmap() {
    let total = 0;
    let done = 0;

    roadmapGrid.innerHTML = data.roadmap
      .map((w, wi) => {
        let weekDone = 0;
        const itemsHtml = w.tasks
          .map((t, ti) => {
            const key = `w${wi}_t${ti}`;
            total++;
            const isChecked = !!checkedState[key];
            if (isChecked) {
              done++;
              weekDone++;
            }
            return `
              <li>
                <input type="checkbox" id="${key}" data-key="${key}" ${isChecked ? 'checked' : ''} />
                <label for="${key}" class="${isChecked ? 'done' : ''}">${t}</label>
              </li>`;
          })
          .join('');
        const weekComplete = weekDone === w.tasks.length;
        return `
          <div class="week-card w${wi + 1}">
            <div class="week-header">
              <span class="pill" style="margin:0;">${w.week}</span>
              <span style="font-size:0.78rem; font-weight:800; color:${weekComplete ? 'var(--emerald)' : 'var(--text-muted)'};">${weekDone}/${w.tasks.length} ${weekComplete ? '✅' : ''}</span>
            </div>
            <h3 style="margin-bottom:12px;">${w.title}</h3>
            <ul class="checklist">${itemsHtml}</ul>
          </div>`;
      })
      .join('');

    const pct = Math.round((done / total) * 100);
    roadmapProgressText.textContent = `Progres: ${done} / ${total} tugas selesai (${pct}%)`;
    const fillEl = document.getElementById('roadmapProgressFill');
    if (fillEl) fillEl.style.width = pct + '%';

    roadmapGrid.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        checkedState[cb.dataset.key] = cb.checked;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedState));
        renderRoadmap();
      });
    });
  }

  document.getElementById('resetRoadmapBtn').addEventListener('click', () => {
    checkedState = {};
    localStorage.removeItem(STORAGE_KEY);
    renderRoadmap();
    showToast('Checklist di-reset');
  });

  // 6. Google Docs Hub
  const gdocUrlInput = document.getElementById('gdocUrlInput');
  const gdocStatus = document.getElementById('gdocStatus');
  const gdocViewerArea = document.getElementById('gdocViewerArea');

  function extractGoogleDocInfo(url) {
    const match = url.match(/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)/);
    if (match) {
      return { id: match[1], previewUrl: `https://docs.google.com/document/d/${match[1]}/preview` };
    }
    const pubMatch = url.match(/docs\.google\.com\/document\/d\/e\/([a-zA-Z0-9_-]+)/);
    if (pubMatch) {
      return { id: pubMatch[1], previewUrl: `https://docs.google.com/document/d/e/${pubMatch[1]}/pub?embedded=true` };
    }
    return null;
  }

  document.getElementById('loadGdocBtn').addEventListener('click', () => {
    const raw = gdocUrlInput.value.trim();
    const info = extractGoogleDocInfo(raw);
    if (!info) {
      gdocStatus.innerHTML = '<span style="color:var(--rose);">❌ Link tidak dikenali. Pastikan formatnya seperti <code>https://docs.google.com/document/d/...</code></span>';
      return;
    }
    localStorage.setItem('omc_last_gdoc', raw);
    gdocStatus.innerHTML = `<span style="color:var(--emerald);">✅ Terhubung ke Google Doc ID: <code>${info.id.slice(0, 12)}...</code></span>`;
    gdocViewerArea.innerHTML = `<iframe class="doc-preview-frame" src="${info.previewUrl}" title="Google Docs Preview"></iframe>`;
  });

  document.getElementById('demoGdocBtn').addEventListener('click', () => {
    gdocStatus.innerHTML = '<span style="color:var(--emerald);">✅ Menampilkan Simulasi Google Doc Kurikulum Komunitas</span>';
    gdocViewerArea.innerHTML = `
      <div class="doc-parsed-box">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border); padding-bottom:8px; margin-bottom:10px;">
          <strong>📄 Kurikulum_OneManCommerce_Komunitas.gdoc</strong>
          <span class="pill emerald" style="margin:0; font-size:0.7rem;">Live Sync Demo</span>
        </div>
        <h4>Bab 1: Aturan Emas Memilih Produk Pertama</h4>
        <ul style="padding-left:18px; margin:8px 0;">
          <li>Harga jual ideal pemula: <strong>Rp 50.000 – Rp 200.000</strong> (impulsive buy).</li>
          <li>Berat paket di bawah <strong>1 kg</strong> agar ongkir tidak lebih mahal dari barangnya.</li>
          <li>Produk tidak mudah basi (minimal expired 12 bulan) & tidak mudah pecah.</li>
        </ul>
        <h4>Bab 2: Checklist Sebelum Iklan Berbayar</h4>
        <p>Pastikan toko sudah punya minimal 5 ulasan bintang 5 dari pembeli organik atau teman terdekat agar konversi iklan tidak boncos.</p>
      </div>
    `;
  });

  document.getElementById('clearGdocBtn').addEventListener('click', () => {
    gdocViewerArea.innerHTML = '';
    gdocStatus.textContent = 'Preview ditutup. Tempel link Google Docs atau klik Preview PDF Interaktif kapan saja.';
  });

  const viewPdfInlineBtn = document.getElementById('viewPdfInlineBtn');
  if (viewPdfInlineBtn) {
    viewPdfInlineBtn.addEventListener('click', () => {
      gdocStatus.innerHTML = '<span style="color:var(--primary);">📕 Menampilkan <strong>Playbook-GoldenPrime-B2B.pdf</strong> — Kolom & checklist di dalam PDF ini bisa langsung diisi/dicentang!</span>';
      gdocViewerArea.innerHTML = `<iframe class="doc-preview-frame" src="assets/Playbook-GoldenPrime-B2B.pdf#toolbar=1" title="Interactive Playbook PDF Preview"></iframe>`;
    });
  }

  const printCustomPdfBtn = document.getElementById('printCustomPdfBtn');
  if (printCustomPdfBtn) {
    printCustomPdfBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Auto-load saved or default GoldenPrime Google Doc on startup
  const savedDoc = localStorage.getItem('omc_last_gdoc');
  if (savedDoc) {
    gdocUrlInput.value = savedDoc;
  }
  const initialInfo = extractGoogleDocInfo(gdocUrlInput.value.trim());
  if (initialInfo) {
    gdocStatus.innerHTML = `<span style="color:var(--emerald);">✅ Terintegrasi dengan Google Doc: <strong>Playbook GoldenPrime B2B</strong></span> (Jika belum tampil, klik <em>Share → Anyone with the link</em> di Google Docs)`;
    gdocViewerArea.innerHTML = `<iframe class="doc-preview-frame" src="${initialInfo.previewUrl}" title="Google Docs Preview"></iframe>`;
  }

  // Template Customizer & Export
  const tplBrand = document.getElementById('tplBrand');
  const tplProduct = document.getElementById('tplProduct');
  const tplModel = document.getElementById('tplModel');
  const tplSelect = document.getElementById('tplSelect');
  const templatePreview = document.getElementById('templatePreview');
  const appsScriptCode = document.getElementById('appsScriptCode');

  function renderTemplate() {
    const brand = tplBrand.value.trim() || 'Brand Saya';
    const product = tplProduct.value.trim() || 'Produk Utama';
    const model = tplModel.value;
    const key = tplSelect.value;

    templatePreview.innerHTML = data.gdocsTemplates[key].render(brand, product, model);

    appsScriptCode.textContent = `function buatPlaybookOneManCommerce() {
  var doc = DocumentApp.create('Playbook ${brand} - One-Man Commerce');
  var body = doc.getBody();
  body.appendParagraph('BUSINESS PLAN: ${brand}').setHeading(DocumentApp.ParagraphHeading.HEADING1);
  body.appendParagraph('Produk: ${product} | Model: ${model}');
  body.appendParagraph('1. Masalah Pembeli: ...');
  body.appendParagraph('2. Target Audiens: ...');
  body.appendParagraph('3. Unit Economics: Harga Jual - HPP - Fee - Ads = Profit (Min 25%)');
  Logger.log('Berhasil dibuat! Buka di: ' + doc.getUrl());
}`;
  }

  [tplBrand, tplProduct, tplModel, tplSelect].forEach((el) => el.addEventListener('input', renderTemplate));

  document.getElementById('copyRichDocBtn').addEventListener('click', async () => {
    const htmlContent = templatePreview.innerHTML;
    const plainContent = templatePreview.innerText;
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        const blobHtml = new Blob([htmlContent], { type: 'text/html' });
        const blobText = new Blob([plainContent], { type: 'text/plain' });
        await navigator.clipboard.write([
          new ClipboardItem({ 'text/html': blobHtml, 'text/plain': blobText })
        ]);
      } else {
        await navigator.clipboard.writeText(plainContent);
      }
      showToast('✅ Format tersalin! Tinggal Ctrl+V di docs.new');
    } catch (err) {
      await navigator.clipboard.writeText(plainContent);
      showToast('✅ Teks tersalin! Tempel di Google Docs');
    }
  });

  document.getElementById('downloadDocBtn').addEventListener('click', () => {
    const brand = (tplBrand.value.trim() || 'Playbook').replace(/[^a-z0-9]/gi, '_');
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body>${templatePreview.innerHTML}</body></html>`;
    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Playbook_${brand}.doc`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('⬇️ File .doc diunduh! Upload ke Google Drive untuk edit di Google Docs.');
  });

  document.getElementById('copyAppsScriptBtn').addEventListener('click', async () => {
    await navigator.clipboard.writeText(appsScriptCode.textContent);
    showToast('✅ Apps Script tersalin! Tempel di script.google.com');
  });

  // Init all
  renderSystem();
  renderModels();
  renderCases();
  renderCalculator();
  renderSingapore();
  renderRoadmap();
  renderTemplate();
})();
