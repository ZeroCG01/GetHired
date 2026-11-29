(() => {
  'use strict';

  // ==========================================================
  // 1. TRANSLATION DICTIONARY (ID & EN)
  // ==========================================================
  const i18n = {
    id: {
      'nav.compare': 'Excel vs App',
      'nav.features': 'Spesifikasi',
      'nav.privacy': 'Prinsip Offline',
      'nav.install': 'Pasang',
      'nav.github': 'GitHub',
      'hero.eyebrow': 'REACT NATIVE · SQLITE LOKAL · ANDROID & iOS',
      'hero.titleLine1': 'Lacak lamaran kerja',
      'hero.titleLine2': 'tanpa',
      'hero.titleAccent': 'drama',
      'hero.titleLine3': 'spreadsheet.',
      'hero.subtitle':
        'Berhenti mencubit layar HP demi mengedit sel Excel yang sempit. GetHired mencatat perusahaan, sumber lowongan, rentang gaji, hingga riwayat interview dalam kurang dari 30 detik — 100% offline di memorimu sendiri.',
      'hero.ctaPrimary': 'Coba & Build APK',
      'hero.ctaSecondary': 'Lihat Source Code',
      'hero.spec1': 'Catat 1 lamaran baru',
      'hero.spec2': 'Offline SQLite lokal',
      'hero.spec3': 'Dwi-bahasa & 2 tema',
      'hero.demoHint': 'COBA TAP BADGE STATUS DI DALAM HP INI',
      'phone.all': 'Semua',
      'phone.active': 'Aktif',
      'phone.done': 'Selesai',
      'phone.changeStatus': 'Ubah Status',
      'phone.navJobs': 'Lamaran',
      'phone.navStats': 'Statistik',
      'phone.navSettings': 'Pengaturan',
      'ribbon.label': 'SATU TEMPAT UNTUK SEMUA PORTAL:',
      'compare.kicker': 'MASALAH NYATA',
      'compare.title1': 'Excel hebat di laptop,',
      'compare.titleAccent': 'menyiksa',
      'compare.title2': 'di layar 6 inci.',
      'compare.desc':
        'Geser pembanding di bawah untuk melihat bedanya membuka tabel lamaran_final_v3.xlsx saat di kereta versus membuka GetHired.',
      'compare.beforeLabel': 'LAMARAN_FINAL_V3.XLSX',
      'compare.afterLabel': 'GETHIRED · MOBILE-FIRST',
      'compare.showBefore': 'Lihat Kekacauan Excel',
      'compare.showSplit': 'Bandingkan 50/50',
      'compare.showAfter': 'Lihat GetHired',
      'dossier.kicker': 'DOKUMENTASI FITUR',
      'dossier.title1': 'Dirancang tajam,',
      'dossier.titleAccent': 'tanpa',
      'dossier.title2': 'fitur gimik.',
      'dossier.desc':
        'Setiap fitur di GetHired lahir dari kebiasaan nyata pencari kerja. Klik setiap modul di sebelah kiri untuk langsung mengujinya.',
      'dossier.m1Title': 'Input < 30 Detik + Anti-Dobel',
      'dossier.m1Desc':
        '5 field inti langsung terbuka. Deteksi otomatis jika perusahaan & posisi sudah pernah kamu lamar.',
      'dossier.m2Title': 'Status Kustom & 8 Preset Warna',
      'dossier.m2Desc':
        'Tambah tahap sendiri seperti MCU atau Background Check, lengkap dengan warna adaptif Dark/Light.',
      'dossier.m3Title': 'Timeline Riwayat Progres',
      'dossier.m3Desc':
        'Setiap perpindahan status otomatis terekam menjadi linimasa lengkap dengan tanggal & catatan.',
      'dossier.m4Title': 'Response Rate & Efektivitas Sumber',
      'dossier.m4Desc':
        'Ketahui platform mana yang benar-benar membalas lamaranmu — bukan sekadar menumpuk angka.',
      'dossier.m5Title': 'Export CSV Siap Excel',
      'dossier.m5Desc':
        'Data lokal bukan berarti terkunci. Ekspor ke CSV ber-BOM UTF-8 kapan saja ke Drive atau WhatsApp.',
      'demo0.hint': 'COBA KETIK "Unilever" & "Marketing Manager"',
      'demo0.company': 'Nama Perusahaan *',
      'demo0.role': 'Posisi *',
      'demo0.dupeMsg':
        'Perhatian: Kamu sudah pernah mencatat lamaran untuk perusahaan dan posisi ini!',
      'demo0.salary': 'Rentang Gaji (Auto-format)',
      'demo0.source': 'Sumber',
      'demo1.hint': 'RAKIT STATUS KUSTOMMU SENDIRI',
      'demo1.preview': 'PRATINJAU BADGE',
      'demo1.name': 'Nama Tahapan',
      'demo1.palette': '8 Palet Warna Adaptif (Dark & Light)',
      'demo2.n1': '"Offering letter diterima! Review benefit asuransi & penempatan Bandung."',
      'demo2.n2': '"Interview user dengan kepala perawat via Google Meet, 45 menit."',
      'demo2.n3': '"HR menghubungi via WhatsApp untuk verifikasi STR aktif."',
      'demo2.n4': '"Lamaran dikirim via Jobstreet."',
      'demo3.hint': 'METRIK REAL-TIME DARI SQLITE',
      'demo3.total': 'Total',
      'demo3.active': 'Aktif',
      'demo4.copy': 'Salin Contoh CSV',
      'demo4.copied': 'Tersalin!',
      'demo4.note': 'UTF-8 BOM · Langsung rapi di Excel',
      'manifesto.kicker': 'PRINSIP ARSITEKTUR',
      'manifesto.title1': 'Datamu milikmu.',
      'manifesto.titleAccent': 'Bukan komoditas cloud.',
      'manifesto.lead':
        'Ekspektasi gaji, riwayat penolakan, dan kontak HR adalah informasi sensitif. GetHired sengaja dibangun tanpa paksaan login dan tanpa server pihak ketiga.',
      'manifesto.p1':
        'Instan dibuka tanpa loading internet — di basement, KRL, maupun mode pesawat.',
      'manifesto.p2': 'Tanpa paywall bulanan, tanpa limit jumlah lamaran, tanpa iklan.',
      'manifesto.p3':
        'Kode terbuka di GitHub. Audit sendiri, modifikasi sendiri, atau build APK pribadimu.',
      'install.kicker': 'MULAI SEKARANG',
      'install.title1': 'Jalankan di HP-mu dalam',
      'install.titleAccent': 'dua menit.',
      'install.desc':
        'Dibangun dengan Expo SDK 58 & React Native. Kamu bisa langsung mencoba via Expo Go atau membangun file .apk mandiri menggunakan EAS Build.',
      'install.ctaGithub': 'Buka Repository GitHub',
      'install.copy': 'Salin',
      'install.copied': 'Tersalin!',
      'footer.tagline': 'Your job hunt, without the spreadsheet chaos.',
    },
    en: {
      'nav.compare': 'Excel vs App',
      'nav.features': 'Specifications',
      'nav.privacy': 'Offline Ethos',
      'nav.install': 'Install',
      'nav.github': 'GitHub',
      'hero.eyebrow': 'REACT NATIVE · LOCAL SQLITE · ANDROID & iOS',
      'hero.titleLine1': 'Track every job hunt',
      'hero.titleLine2': 'without the',
      'hero.titleAccent': 'messy',
      'hero.titleLine3': 'spreadsheet.',
      'hero.subtitle':
        'Stop pinch-zooming cramped Excel cells on your phone. GetHired logs companies, job portals, salary expectations, and interview timelines in under 30 seconds — 100% offline on your device.',
      'hero.ctaPrimary': 'Try & Build APK',
      'hero.ctaSecondary': 'View Source Code',
      'hero.spec1': 'Log 1 new application',
      'hero.spec2': 'Local offline SQLite',
      'hero.spec3': 'Dual-language & themes',
      'hero.demoHint': 'TRY TAPPING ANY STATUS BADGE INSIDE THIS PHONE',
      'phone.all': 'All',
      'phone.active': 'Active',
      'phone.done': 'Done',
      'phone.changeStatus': 'Change Status',
      'phone.navJobs': 'Applications',
      'phone.navStats': 'Stats',
      'phone.navSettings': 'Settings',
      'ribbon.label': 'ONE PIPELINE FOR EVERY JOB BOARD:',
      'compare.kicker': 'THE REAL FRICTION',
      'compare.title1': 'Excel shines on laptops,',
      'compare.titleAccent': 'hurts',
      'compare.title2': 'on a 6-inch screen.',
      'compare.desc':
        'Drag the divider below to compare editing lamaran_final_v3.xlsx on your commute versus opening GetHired.',
      'compare.beforeLabel': 'APPLICATIONS_FINAL_V3.XLSX',
      'compare.afterLabel': 'GETHIRED · MOBILE-FIRST',
      'compare.showBefore': 'View Excel Chaos',
      'compare.showSplit': 'Split 50/50',
      'compare.showAfter': 'View GetHired',
      'dossier.kicker': 'FEATURE SPECIFICATION',
      'dossier.title1': 'Sharp utility,',
      'dossier.titleAccent': 'zero',
      'dossier.title2': 'bloated fluff.',
      'dossier.desc':
        'Every module in GetHired solves a real job-search friction. Select any row on the left to test it live.',
      'dossier.m1Title': '< 30s Entry + Duplicate Guard',
      'dossier.m1Desc':
        '5 essential fields up front. Warns you instantly if you already applied to the same company & role.',
      'dossier.m2Title': 'Custom Stages & 8 Adaptive Colors',
      'dossier.m2Desc':
        'Add your own stages like Medical Checkup or Background Check with Dark/Light adaptive pill tokens.',
      'dossier.m3Title': 'Vertical Status Timeline',
      'dossier.m3Desc':
        'Every status tap is logged chronologically with timestamps and optional recruiter notes.',
      'dossier.m4Title': 'Response Rate & Portal Analytics',
      'dossier.m4Desc':
        'Discover which job board actually gets you callbacks instead of just hoarding rows.',
      'dossier.m5Title': 'Excel-Ready CSV Export',
      'dossier.m5Desc':
        'Offline-first never means locked in. Export UTF-8 BOM CSV anytime via your phone share sheet.',
      'demo0.hint': 'TRY TYPING "Unilever" & "Marketing Manager"',
      'demo0.company': 'Company Name *',
      'demo0.role': 'Job Position *',
      'demo0.dupeMsg':
        'Warning: You have already logged an application for this company and position!',
      'demo0.salary': 'Salary Range (Auto-format)',
      'demo0.source': 'Source',
      'demo1.hint': 'BUILD YOUR OWN CUSTOM STAGE',
      'demo1.preview': 'LIVE BADGE PREVIEW',
      'demo1.name': 'Stage Name',
      'demo1.palette': '8 Adaptive Color Tokens (Dark & Light)',
      'demo2.n1': '"Offer letter received! Reviewing insurance benefits & Bandung placement."',
      'demo2.n2': '"User interview with head nurse via Google Meet, 45 mins."',
      'demo2.n3': '"HR reached out on WhatsApp to verify active license."',
      'demo2.n4': '"Application submitted via Jobstreet."',
      'demo3.hint': 'REAL-TIME METRICS FROM SQLITE',
      'demo3.total': 'Total',
      'demo3.active': 'Active',
      'demo4.copy': 'Copy Sample CSV',
      'demo4.copied': 'Copied!',
      'demo4.note': 'UTF-8 BOM · Opens cleanly in Excel',
      'manifesto.kicker': 'ARCHITECTURE ETHOS',
      'manifesto.title1': 'Your career data.',
      'manifesto.titleAccent': 'Not cloud fuel.',
      'manifesto.lead':
        'Salary expectations, rejection history, and recruiter contacts are deeply personal. GetHired runs without mandatory accounts or third-party servers.',
      'manifesto.p1':
        'Opens instantaneously with zero network spinners — on the subway or in airplane mode.',
      'manifesto.p2': 'Zero monthly subscriptions, zero row caps, zero ads.',
      'manifesto.p3':
        'Open-source on GitHub. Audit the SQLite schema, tweak it, or build your own personal APK.',
      'install.kicker': 'GET STARTED',
      'install.title1': 'Run on your phone in',
      'install.titleAccent': 'two minutes.',
      'install.desc':
        'Built with Expo SDK 58 & React Native. Preview instantly via Expo Go or compile a standalone Android .apk using EAS Build.',
      'install.ctaGithub': 'Open GitHub Repository',
      'install.copy': 'Copy',
      'install.copied': 'Copied!',
      'footer.tagline': 'Your job hunt, without the spreadsheet chaos.',
    },
  };

  let currentLang = 'id';
  let currentTheme = 'dark';

  // ==========================================================
  // 2. THEME & LANGUAGE CONTROLLERS
  // ==========================================================
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const iconSun = document.getElementById('iconSun');
  const iconMoon = document.getElementById('iconMoon');
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  const langOther = document.getElementById('langOther');

  function applyTheme(theme) {
    currentTheme = theme;
    htmlEl.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      iconSun.hidden = true;
      iconMoon.hidden = false;
    } else {
      iconSun.hidden = false;
      iconMoon.hidden = true;
    }
    try {
      localStorage.setItem('gethired_lp_theme', theme);
    } catch (_) {}
  }

  function applyLanguage(lang) {
    currentLang = lang;
    htmlEl.setAttribute('lang', lang);
    langLabel.textContent = lang.toUpperCase();
    langOther.textContent = lang === 'id' ? 'EN' : 'ID';

    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    renderPhoneCards();
  }

  // Restore saved theme if present
  try {
    const saved = localStorage.getItem('gethired_lp_theme');
    if (saved === 'light' || saved === 'dark') {
      applyTheme(saved);
    }
  } catch (_) {}

  themeToggle.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'id' ? 'en' : 'id');
  });

  // ==========================================================
  // 3. LIVE INTERACTIVE PHONE SIMULATOR
  // ==========================================================
  const STATUS_DEFS = {
    APPLIED:   { id: 'APPLIED',   labelId: 'Sudah Melamar', labelEn: 'Applied',        color: 'blue',    group: 'ACTIVE' },
    SCREENING: { id: 'SCREENING', labelId: 'Screening',     labelEn: 'Screening',      color: 'purple',  group: 'ACTIVE' },
    INTERVIEW: { id: 'INTERVIEW', labelId: 'Interview',     labelEn: 'Interview',      color: 'amber',   group: 'ACTIVE' },
    TEST:      { id: 'TEST',      labelId: 'Tech Test',     labelEn: 'Tech Test',      color: 'indigo',  group: 'ACTIVE' },
    OFFERING:  { id: 'OFFERING',  labelId: 'Offering',      labelEn: 'Offering',       color: 'emerald', group: 'ACTIVE' },
    ACCEPTED:  { id: 'ACCEPTED',  labelId: 'Diterima',      labelEn: 'Accepted',       color: 'cyan',    group: 'COMPLETED' },
    REJECTED:  { id: 'REJECTED',  labelId: 'Ditolak',       labelEn: 'Rejected',       color: 'rose',    group: 'COMPLETED' },
    GHOSTED:   { id: 'GHOSTED',   labelId: 'Ghosted',       labelEn: 'Ghosted',        color: 'slate',   group: 'COMPLETED' },
  };

  const phoneApps = [
    { id: '1', company: 'Unilever',         role: 'Marketing Manager',   source: 'LinkedIn',  loc: 'Jakarta · Hybrid', salary: 'Rp 12jt – 15jt', status: 'SCREENING' },
    { id: '2', company: 'Siloam Hospitals', role: 'Registered Nurse',    source: 'Jobstreet', loc: 'Bandung · WFO',    salary: 'Rp 7jt – 9jt',   status: 'OFFERING' },
    { id: '3', company: 'Ruangguru',        role: 'Content Specialist',  source: 'Referral',  loc: 'Surabaya · Remote',salary: 'Rp 8jt – 10jt',  status: 'INTERVIEW' },
    { id: '4', company: 'Accenture',        role: 'Account Executive',   source: 'Glints',    loc: 'Jakarta · WFO',    salary: 'Rp 10jt – 14jt', status: 'TEST' },
    { id: '5', company: 'Bank Mandiri',     role: 'Relationship Manager',source: 'LinkedIn',  loc: 'Jakarta · WFO',    salary: 'Rp 9jt – 12jt',  status: 'APPLIED' },
    { id: '6', company: 'IKEA Indonesia',   role: 'Sales Associate',     source: 'Website',   loc: 'Tangerang · Hybrid',salary: 'Rp 5jt – 6.5jt', status: 'REJECTED' },
  ];

  let activePhoneTab = 'ALL';
  let editingAppId = null;

  const phoneCardList = document.getElementById('phoneCardList');
  const phoneSummary = document.getElementById('phoneSummary');
  const phoneRateVal = document.getElementById('phoneRateVal');
  const countAll = document.getElementById('countAll');
  const countActive = document.getElementById('countActive');
  const countDone = document.getElementById('countDone');
  const phoneSheetBackdrop = document.getElementById('phoneSheetBackdrop');
  const sheetCompanyName = document.getElementById('sheetCompanyName');
  const sheetOptions = document.getElementById('sheetOptions');
  const closeSheetBtn = document.getElementById('closeSheetBtn');

  function getStatusLabel(statusKey) {
    const def = STATUS_DEFS[statusKey] || STATUS_DEFS.APPLIED;
    return currentLang === 'en' ? def.labelEn : def.labelId;
  }

  function renderPhoneCards() {
    const total = phoneApps.length;
    const activeCount = phoneApps.filter((a) => STATUS_DEFS[a.status].group === 'ACTIVE').length;
    const doneCount = total - activeCount;
    const responded = phoneApps.filter((a) => a.status !== 'APPLIED').length;
    const responseRate = total > 0 ? Math.round((responded / total) * 100) : 0;

    countAll.textContent = total;
    countActive.textContent = activeCount;
    countDone.textContent = doneCount;
    phoneRateVal.textContent = `${responseRate}%`;
    phoneSummary.textContent =
      currentLang === 'en'
        ? `${total} Applications · ${activeCount} Active`
        : `${total} Lamaran · ${activeCount} Aktif`;

    const filtered = phoneApps.filter((a) => {
      if (activePhoneTab === 'ACTIVE') return STATUS_DEFS[a.status].group === 'ACTIVE';
      if (activePhoneTab === 'COMPLETED') return STATUS_DEFS[a.status].group === 'COMPLETED';
      return true;
    });

    phoneCardList.innerHTML = filtered
      .map((app) => {
        const st = STATUS_DEFS[app.status];
        const label = getStatusLabel(app.status);
        return `
          <article class="pcard">
            <div class="pcard-top">
              <div class="pcard-company">${app.company}</div>
              <button type="button" class="pill pill-${st.color}" data-edit-id="${app.id}" aria-label="Change status for ${app.company}">
                <i class="p-dot"></i>
                <span>${label} ▾</span>
              </button>
            </div>
            <div class="pcard-role">${app.role}</div>
            <div class="pcard-meta mono">
              <span>${app.source} · ${app.loc}</span>
              <span class="pcard-sal">${app.salary}</span>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function openStatusSheet(appId) {
    const app = phoneApps.find((a) => a.id === appId);
    if (!app) return;
    editingAppId = appId;
    sheetCompanyName.textContent = `${app.company} — ${app.role}`;

    sheetOptions.innerHTML = Object.values(STATUS_DEFS)
      .map((st) => {
        const isSelected = app.status === st.id;
        const label = currentLang === 'en' ? st.labelEn : st.labelId;
        return `
          <button type="button" class="sheet-opt ${isSelected ? 'selected' : ''}" data-pick-status="${st.id}">
            <span class="pill pill-${st.color}"><i class="p-dot"></i>${label}</span>
          </button>
        `;
      })
      .join('');

    phoneSheetBackdrop.hidden = false;
  }

  function closeStatusSheet() {
    phoneSheetBackdrop.hidden = true;
    editingAppId = null;
  }

  phoneCardList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-edit-id]');
    if (btn) {
      openStatusSheet(btn.getAttribute('data-edit-id'));
    }
  });

  sheetOptions.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-pick-status]');
    if (!opt || !editingAppId) return;
    const newStatus = opt.getAttribute('data-pick-status');
    const target = phoneApps.find((a) => a.id === editingAppId);
    if (target && STATUS_DEFS[newStatus]) {
      target.status = newStatus;
      renderPhoneCards();
      closeStatusSheet();
    }
  });

  closeSheetBtn.addEventListener('click', closeStatusSheet);
  phoneSheetBackdrop.addEventListener('click', (e) => {
    if (e.target === phoneSheetBackdrop) closeStatusSheet();
  });

  document.querySelectorAll('.app-tab').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      document.querySelectorAll('.app-tab').forEach((b) => b.classList.remove('active'));
      tabBtn.classList.add('active');
      activePhoneTab = tabBtn.getAttribute('data-tab');
      renderPhoneCards();
    });
  });

  renderPhoneCards();

  // ==========================================================
  // 4. INTERACTIVE BEFORE VS AFTER COMPARATOR SLIDER
  // ==========================================================
  const compStage = document.getElementById('comparatorStage');
  const compBeforeLayer = document.getElementById('compBeforeLayer');
  const compHandle = document.getElementById('compHandle');
  let compPercent = 50;
  let isDragging = false;

  function setComparatorPosition(pct) {
    compPercent = Math.max(8, Math.min(92, pct));
    compBeforeLayer.style.clipPath = `inset(0 ${100 - compPercent}% 0 0)`;
    compHandle.style.left = `${compPercent}%`;
    compHandle.setAttribute('aria-valuenow', String(Math.round(compPercent)));
  }

  function updateFromClientX(clientX) {
    const rect = compStage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setComparatorPosition(pct);
  }

  compHandle.addEventListener('pointerdown', (e) => {
    isDragging = true;
    compHandle.setPointerCapture(e.pointerId);
  });

  compStage.addEventListener('pointerdown', (e) => {
    isDragging = true;
    updateFromClientX(e.clientX);
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  compHandle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') setComparatorPosition(compPercent - 6);
    if (e.key === 'ArrowRight') setComparatorPosition(compPercent + 6);
  });

  document.querySelectorAll('.comp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setComparatorPosition(Number(btn.getAttribute('data-pos')));
    });
  });

  // ==========================================================
  // 5. ARCHITECTURAL FEATURE DOSSIER (01 - 05)
  // ==========================================================
  const STAGE_PATHS = [
    'module://01-fast-entry',
    'module://02-custom-status',
    'module://03-status-timeline',
    'module://04-sqlite-analytics',
    'module://05-csv-exporter',
  ];

  const dossierRows = document.querySelectorAll('.dossier-row');
  const stagePanels = document.querySelectorAll('.stage-panel');
  const stagePath = document.getElementById('stagePath');

  dossierRows.forEach((row) => {
    row.addEventListener('click', () => {
      const idx = Number(row.getAttribute('data-module'));
      dossierRows.forEach((r) => {
        r.classList.remove('active');
        r.setAttribute('aria-selected', 'false');
      });
      stagePanels.forEach((p) => p.classList.remove('active'));

      row.classList.add('active');
      row.setAttribute('aria-selected', 'true');
      const targetPanel = document.querySelector(`.stage-panel[data-panel="${idx}"]`);
      if (targetPanel) targetPanel.classList.add('active');
      stagePath.textContent = STAGE_PATHS[idx] || STAGE_PATHS[0];
    });
  });

  // Module 01: Live Duplicate Detector & Salary Formatter
  const demoCompany = document.getElementById('demoCompany');
  const demoRole = document.getElementById('demoRole');
  const demoDupeAlert = document.getElementById('demoDupeAlert');
  const demoSalary = document.getElementById('demoSalary');

  function checkDemoDuplicate() {
    const c = demoCompany.value.trim().toLowerCase();
    const r = demoRole.value.trim().toLowerCase();
    const isDupe = phoneApps.some(
      (a) => a.company.toLowerCase() === c && a.role.toLowerCase() === r
    );
    demoDupeAlert.hidden = !isDupe;
  }

  demoCompany.addEventListener('input', checkDemoDuplicate);
  demoRole.addEventListener('input', checkDemoDuplicate);

  demoSalary.addEventListener('input', () => {
    const digits = demoSalary.value.replace(/\D/g, '');
    demoSalary.value = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  });

  // Module 02: Custom Status Builder
  const customStatusInput = document.getElementById('customStatusInput');
  const customBadgePreview = document.getElementById('customBadgePreview');
  const customBadgeText = document.getElementById('customBadgeText');
  const swatches = document.querySelectorAll('#swatchRow .swatch');

  customStatusInput.addEventListener('input', () => {
    customBadgeText.textContent = customStatusInput.value.trim() || 'Custom Stage';
  });

  swatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      const col = sw.getAttribute('data-color');
      customBadgePreview.className = `pill pill-${col} pill-lg`;
    });
  });

  // Module 05: Copy CSV
  const copyCsvBtn = document.getElementById('copyCsvBtn');
  const csvPreview = document.getElementById('csvPreview');
  copyCsvBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(csvPreview.textContent);
      copyCsvBtn.textContent = i18n[currentLang]['demo4.copied'];
      setTimeout(() => {
        copyCsvBtn.textContent = i18n[currentLang]['demo4.copy'];
      }, 1800);
    } catch (_) {}
  });

  // Install Terminal Copy Button
  const copyCmdBtn = document.getElementById('copyCmdBtn');
  copyCmdBtn.addEventListener('click', async () => {
    const cmds = [
      'git clone https://github.com/ZeroCG01/GetHired.git',
      'cd GetHired && npm install',
      'npx expo start',
    ].join('\n');
    try {
      await navigator.clipboard.writeText(cmds);
      copyCmdBtn.textContent = i18n[currentLang]['install.copied'];
      setTimeout(() => {
        copyCmdBtn.textContent = i18n[currentLang]['install.copy'];
      }, 1800);
    } catch (_) {}
  });

  // ==========================================================
  // 6. SUBTLE SCROLL REVEAL
  // ==========================================================
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
