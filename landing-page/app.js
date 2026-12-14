(() => {
  'use strict';

  const i18n = {
    id: {
      'a11y.skip': 'Lewati ke konten utama',
      'nav.preview': 'Pratinjau',
      'nav.workflow': 'Alur kerja',
      'nav.offline': 'Data lokal',
      'nav.install': 'Pasang APK',
      'nav.github': 'Buka GitHub',
      'nav.menu': 'Menu',
      'nav.themeDark': 'Gelap',
      'nav.themeLight': 'Terang',
      'hero.title': 'Lacak setiap lamaran kerja tanpa repot spreadsheet.',
      'hero.subtitle':
        'GetHired adalah aplikasi mobile offline untuk mencatat perusahaan, posisi, sumber lowongan, rentang gaji, dan riwayat interview langsung di HP.',
      'hero.ctaPrimary': 'Jalankan di HP',
      'hero.ctaSecondary': 'Coba tabel interaktif',
      'board.searchLabel': 'Cari perusahaan atau posisi',
      'board.searchPlaceholder': 'Cari perusahaan atau posisi',
      'board.tabAll': 'Semua',
      'board.tabActive': 'Aktif',
      'board.tabClosed': 'Selesai',
      'board.sampleNote': 'Data contoh',
      'board.replied': 'dibalas',
      'board.emptyTitle': 'Tidak ada lamaran yang cocok',
      'board.emptyDesc':
        'Ubah kata kunci pencarian atau reset filter untuk melihat kembali daftar contoh.',
      'board.reset': 'Reset filter',
      'board.tapHint': 'Klik chip status mana saja di atas untuk mengubah tahapnya.',
      'board.exportCsv': 'Unduh CSV dari daftar ini',
      'table.company': 'Perusahaan',
      'table.position': 'Posisi',
      'table.status': 'Status saat ini',
      'table.date': 'Tanggal melamar',
      'table.location': 'Lokasi',
      'table.next': 'Aktivitas berikutnya',
      'workflow.title': 'Sesuaikan tahapan dengan alur rekrutmen yang kamu jalani.',
      'workflow.desc':
        'Setiap perusahaan punya proses berbeda. Selain 10 status bawaan, kamu bisa membuat status sendiri seperti Medical Check Up atau wawancara akhir, lengkap dengan warna label yang tetap terbaca di mode terang dan gelap.',
      'workflow.f1Title': 'Cegah lamaran ganda',
      'workflow.f1Desc':
        'Form memberi peringatan langsung saat kamu mengetik kombinasi perusahaan dan posisi yang sudah tercatat.',
      'workflow.f2Title': 'Riwayat status otomatis',
      'workflow.f2Desc':
        'Setiap perpindahan status tersimpan berurutan beserta tanggal dan catatan singkat hasil wawancara.',
      'workflow.f3Title': 'Bandingkan sumber lowongan',
      'workflow.f3Desc':
        'Catat apakah lowongan datang dari LinkedIn, Jobstreet, Glints, Kalibrr, referral, atau situs perusahaan.',
      'sandbox.customTitle': 'Uji status kustom',
      'sandbox.stageLabel': 'Nama tahapan',
      'sandbox.colorLabel': 'Pilih warna label',
      'sandbox.addTitle': 'Tambah baris ke tabel contoh',
      'sandbox.companyLabel': 'Perusahaan',
      'sandbox.companyPlaceholder': 'Nama perusahaan',
      'sandbox.positionLabel': 'Posisi',
      'sandbox.positionPlaceholder': 'Nama posisi',
      'sandbox.addBtn': 'Tambahkan ke pratinjau',
      'sandbox.errEmpty': 'Isi nama perusahaan dan posisi terlebih dahulu.',
      'sandbox.errDupe': 'Kombinasi perusahaan dan posisi ini sudah ada di tabel contoh.',
      'sandbox.added': 'Ditambahkan ke tabel contoh di atas.',
      'offline.title': 'Tersimpan di perangkatmu sendiri, tanpa akun wajib.',
      'offline.desc':
        'Rentang gaji, kontak HR, dan catatan penolakan tidak dikirim ke server mana pun. GetHired menulis langsung ke SQLite lokal di ponselmu.',
      'offline.r1Title': 'Bisa dipakai tanpa internet',
      'offline.r1Desc':
        'Buka daftar, cari perusahaan, dan ubah status di mana saja tanpa menunggu koneksi jaringan.',
      'offline.r2Title': 'Tetap kompatibel dengan Excel',
      'offline.r2Desc':
        'Ekspor seluruh data ke file CSV dengan UTF-8 BOM kapan pun kamu perlu cadangan di Google Drive atau laptop.',
      'offline.r3Title': 'Dua bahasa dan dua tema',
      'offline.r3Desc':
        'Pilih Bahasa Indonesia atau Inggris, serta mode terang (hijau) atau gelap (hitam dan biru tosca) langsung dari pengaturan.',
      'install.title': 'Jalankan dengan Expo Go atau build APK pribadi.',
      'install.desc':
        'Kode sumber GetHired tersedia terbuka di GitHub. Kamu bisa langsung menjalankannya di perangkat Android melalui Expo Go atau membuat file instalasi APK dengan EAS Build.',
      'install.ctaGithub': 'Lihat repository GitHub',
      'install.cmdTitle': 'Perintah instalasi',
      'install.copy': 'Salin perintah',
      'install.copied': 'Tersalin',
      'footer.note': 'React Native, Expo Router, dan SQLite lokal.',
      'modal.title': 'Ubah status lamaran',
      'modal.selected': 'Aktif',
    },
    en: {
      'a11y.skip': 'Skip to main content',
      'nav.preview': 'Preview',
      'nav.workflow': 'Workflow',
      'nav.offline': 'Local data',
      'nav.install': 'Install APK',
      'nav.github': 'Open GitHub',
      'nav.menu': 'Menu',
      'nav.themeDark': 'Dark',
      'nav.themeLight': 'Light',
      'hero.title': 'Track every job application without spreadsheet friction.',
      'hero.subtitle':
        'GetHired is an offline mobile app for logging companies, roles, job sources, salary ranges, and interview history right on your phone.',
      'hero.ctaPrimary': 'Run on your phone',
      'hero.ctaSecondary': 'Try the interactive table',
      'board.searchLabel': 'Search company or position',
      'board.searchPlaceholder': 'Search company or position',
      'board.tabAll': 'All',
      'board.tabActive': 'Active',
      'board.tabClosed': 'Closed',
      'board.sampleNote': 'Sample data',
      'board.replied': 'replied',
      'board.emptyTitle': 'No matching applications',
      'board.emptyDesc':
        'Adjust your search term or reset filters to see the sample rows again.',
      'board.reset': 'Reset filters',
      'board.tapHint': 'Select any status chip above to move it to another stage.',
      'board.exportCsv': 'Download CSV from this list',
      'table.company': 'Company',
      'table.position': 'Position',
      'table.status': 'Current status',
      'table.date': 'Applied date',
      'table.location': 'Location',
      'table.next': 'Next activity',
      'workflow.title': 'Match stages to the hiring pipeline you actually go through.',
      'workflow.desc':
        'Every company runs a different hiring process. Beyond 10 default stages, you can create custom statuses like Medical Checkup or Final Panel with badge colors tested for both light and dark modes.',
      'workflow.f1Title': 'Duplicate entry warning',
      'workflow.f1Desc':
        'The form flags right away when you enter a company and role combination already saved.',
      'workflow.f2Title': 'Automatic status history',
      'workflow.f2Desc':
        'Every status update is appended in order with its date and optional interview note.',
      'workflow.f3Title': 'Compare job sources',
      'workflow.f3Desc':
        'Track whether leads come from LinkedIn, Jobstreet, Glints, Kalibrr, referrals, or company portals.',
      'sandbox.customTitle': 'Test a custom status',
      'sandbox.stageLabel': 'Stage name',
      'sandbox.colorLabel': 'Badge color',
      'sandbox.addTitle': 'Add a row to the sample table',
      'sandbox.companyLabel': 'Company',
      'sandbox.companyPlaceholder': 'Company name',
      'sandbox.positionLabel': 'Position',
      'sandbox.positionPlaceholder': 'Role title',
      'sandbox.addBtn': 'Add to preview',
      'sandbox.errEmpty': 'Enter both a company name and position first.',
      'sandbox.errDupe': 'This company and position already exist in the sample table.',
      'sandbox.added': 'Added to the preview table above.',
      'offline.title': 'Stored on your own device, with no mandatory login.',
      'offline.desc':
        'Salary expectations, recruiter contacts, and rejection notes never leave your phone. GetHired writes directly to local SQLite storage.',
      'offline.r1Title': 'Works without internet',
      'offline.r1Desc':
        'Open your list, search companies, and update stages anywhere with no network loading.',
      'offline.r2Title': 'Compatible with Excel anytime',
      'offline.r2Desc':
        'Export every row to a UTF-8 BOM CSV file whenever you want a backup on Google Drive or desktop.',
      'offline.r3Title': 'Dual language and dual theme',
      'offline.r3Desc':
        'Switch between Indonesian and English, plus light mode (green) or dark mode (black and tosca) in settings.',
      'install.title': 'Run with Expo Go or build a personal Android APK.',
      'install.desc':
        'GetHired is open source on GitHub. Preview it directly on Android using Expo Go, or compile a standalone APK file with EAS Build.',
      'install.ctaGithub': 'View GitHub repository',
      'install.cmdTitle': 'Install commands',
      'install.copy': 'Copy commands',
      'install.copied': 'Copied',
      'footer.note': 'React Native, Expo Router, and local SQLite.',
      'modal.title': 'Update application status',
      'modal.selected': 'Current',
    },
  };

  const STATUSES = {
    INTERVIEW: { id: 'INTERVIEW', labelId: 'Interviewing', labelEn: 'Interviewing', color: 'amber', group: 'ACTIVE' },
    SCREENING: { id: 'SCREENING', labelId: 'Screening', labelEn: 'Screening', color: 'purple', group: 'ACTIVE' },
    OFFERING: { id: 'OFFERING', labelId: 'Offer', labelEn: 'Offer', color: 'emerald', group: 'ACTIVE' },
    APPLIED: { id: 'APPLIED', labelId: 'Applied', labelEn: 'Applied', color: 'cyan', group: 'ACTIVE' },
    WAITING: { id: 'WAITING', labelId: 'Waiting', labelEn: 'Waiting', color: 'slate', group: 'ACTIVE' },
    REJECTED: { id: 'REJECTED', labelId: 'Rejected', labelEn: 'Rejected', color: 'rose', group: 'COMPLETED' },
  };

  const rows = [
    { id: '1', company: 'Unilever', position: 'Marketing Manager', status: 'INTERVIEW', date: '4 Mar 2026', location: 'Jakarta', nextId: 'Interview panel · Kam', nextEn: 'Panel interview · Thu' },
    { id: '2', company: 'Accenture', position: 'Account Executive', status: 'SCREENING', date: '2 Mar 2026', location: 'Jakarta', nextId: 'Call recruiter · Rab', nextEn: 'Recruiter call · Wed' },
    { id: '3', company: 'Siloam Hospitals', position: 'Registered Nurse', status: 'OFFERING', date: '18 Feb 2026', location: 'Bandung', nextId: 'Balas sebelum Jum', nextEn: 'Respond by Fri' },
    { id: '4', company: 'Bank Mandiri', position: 'Relationship Manager', status: 'APPLIED', date: '28 Feb 2026', location: 'Jakarta', nextId: 'Follow up · Sen', nextEn: 'Follow up · Mon' },
    { id: '5', company: 'Ruangguru', position: 'Content Specialist', status: 'WAITING', date: '12 Feb 2026', location: 'Surabaya', nextId: 'Tidak ada', nextEn: 'None' },
    { id: '6', company: 'IKEA Indonesia', position: 'Sales Associate', status: 'REJECTED', date: '30 Jan 2026', location: 'Hybrid', nextId: 'Tidak ada', nextEn: 'None' },
  ];

  let currentLang = 'id';
  let currentTheme = 'light';
  let activeTab = 'ALL';
  let searchQuery = '';
  let editingRowId = null;
  let lastTriggerEl = null;

  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeText = document.getElementById('themeText');
  const langToggle = document.getElementById('langToggle');
  const langCurrent = document.getElementById('langCurrent');
  const langNext = document.getElementById('langNext');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const matrixCanvas = document.getElementById('heroMatrixCanvas');
  const boardSearch = document.getElementById('boardSearch');
  const tableBody = document.getElementById('tableBody');
  const mobileCardList = document.getElementById('mobileCardList');
  const boardEmpty = document.getElementById('boardEmpty');
  const resetBoardFilter = document.getElementById('resetBoardFilter');
  const countAll = document.getElementById('countAll');
  const countActive = document.getElementById('countActive');
  const countClosed = document.getElementById('countClosed');
  const responseRateVal = document.getElementById('responseRateVal');
  const statusModalBackdrop = document.getElementById('statusModalBackdrop');
  const modalCompany = document.getElementById('modalCompany');
  const modalStatusList = document.getElementById('modalStatusList');
  const closeModalBtn = document.getElementById('closeModalBtn');

  // Bayer 4x4 halftone matrix framing the hero showcase (green in light, tosca in dark).
  const BAYER_4X4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
  ];

  function drawDotMatrix() {
    if (!matrixCanvas) return;
    const rect = matrixCanvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    matrixCanvas.width = Math.floor(rect.width * dpr);
    matrixCanvas.height = Math.floor(rect.height * dpr);

    const ctx = matrixCanvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const matrixColor = getComputedStyle(htmlEl).getPropertyValue('--matrix').trim() || '#006552';
    ctx.fillStyle = matrixColor;
    ctx.globalAlpha = currentTheme === 'dark' ? 0.55 : 0.42;

    const step = 5;
    const dot = 2.6;
    const cols = Math.ceil(rect.width / step);
    const rowsCount = Math.ceil(rect.height / step);

    for (let r = 0; r < rowsCount; r++) {
      const ny = r / Math.max(rowsCount - 1, 1);
      for (let c = 0; c < cols; c++) {
        const nx = c / Math.max(cols - 1, 1);

        // Two asymmetric halftone pools: left flank and bottom-right corner like the reference.
        const leftPool = 1 - Math.sqrt(Math.pow(nx * 2.55, 2) + Math.pow((ny - 0.62) * 1.45, 2));
        const rightPool = 1 - Math.sqrt(Math.pow((1 - nx) * 2.35, 2) + Math.pow((1 - ny) * 2.2, 2));
        const wave = Math.sin(nx * 14 + ny * 9) * 0.06;
        const density = Math.max(0, Math.max(leftPool, rightPool) + wave);

        const threshold = (BAYER_4X4[r & 3][c & 3] + 0.5) / 16;
        if (density > threshold) {
          ctx.fillRect(c * step, r * step, dot, dot);
        }
      }
    }
  }

  function applyTheme(theme) {
    currentTheme = theme;
    htmlEl.setAttribute('data-theme', theme);
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    themeText.textContent =
      theme === 'dark' ? i18n[currentLang]['nav.themeLight'] : i18n[currentLang]['nav.themeDark'];
    try {
      localStorage.setItem('gethired_lp_theme', theme);
    } catch (_) {}
    drawDotMatrix();
  }

  function applyLanguage(lang) {
    currentLang = lang;
    htmlEl.setAttribute('lang', lang);
    langCurrent.textContent = lang.toUpperCase();
    langNext.textContent = lang === 'id' ? 'EN' : 'ID';

    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    themeText.textContent =
      currentTheme === 'dark' ? dict['nav.themeLight'] : dict['nav.themeDark'];

    renderBoard();
  }

  function getStatusLabel(statusKey) {
    const st = STATUSES[statusKey] || STATUSES.APPLIED;
    return currentLang === 'en' ? st.labelEn : st.labelId;
  }

  function renderBoard() {
    const total = rows.length;
    const active = rows.filter((r) => STATUSES[r.status].group === 'ACTIVE').length;
    const closed = total - active;
    const replied = rows.filter((r) => r.status !== 'APPLIED' && r.status !== 'WAITING').length;
    const rate = total > 0 ? Math.round((replied / total) * 100) : 0;

    countAll.textContent = String(total);
    countActive.textContent = String(active);
    countClosed.textContent = String(closed);
    responseRateVal.textContent = `${rate}%`;

    const query = searchQuery.trim().toLowerCase();
    const visibleRows = rows.filter((row) => {
      const group = STATUSES[row.status].group;
      if (activeTab === 'ACTIVE' && group !== 'ACTIVE') return false;
      if (activeTab === 'COMPLETED' && group !== 'COMPLETED') return false;
      if (query.length > 0) {
        return (
          row.company.toLowerCase().includes(query) ||
          row.position.toLowerCase().includes(query) ||
          row.location.toLowerCase().includes(query)
        );
      }
      return true;
    });

    boardEmpty.hidden = visibleRows.length > 0;

    tableBody.innerHTML = visibleRows
      .map((row) => {
        const st = STATUSES[row.status];
        const statusLabel = getStatusLabel(row.status);
        const nextText = currentLang === 'en' ? row.nextEn : row.nextId;
        return `
          <tr>
            <td class="cell-company">${escapeHtml(row.company)}</td>
            <td class="cell-position">${escapeHtml(row.position)}</td>
            <td>
              <button type="button" class="chip chip-${st.color}" data-row-id="${row.id}" aria-label="${escapeHtml(row.company)}: ${escapeHtml(statusLabel)}">
                ${escapeHtml(statusLabel)}
              </button>
            </td>
            <td class="cell-date mono">${escapeHtml(row.date)}</td>
            <td class="cell-location">${escapeHtml(row.location)}</td>
            <td class="cell-next">${escapeHtml(nextText)}</td>
          </tr>
        `;
      })
      .join('');

    mobileCardList.innerHTML = visibleRows
      .map((row) => {
        const st = STATUSES[row.status];
        const statusLabel = getStatusLabel(row.status);
        const nextText = currentLang === 'en' ? row.nextEn : row.nextId;
        return `
          <article class="mcard">
            <div class="mcard-top">
              <div>
                <div class="mcard-company">${escapeHtml(row.company)}</div>
                <div class="mcard-role">${escapeHtml(row.position)}</div>
              </div>
              <button type="button" class="chip chip-${st.color}" data-row-id="${row.id}" aria-label="${escapeHtml(row.company)}: ${escapeHtml(statusLabel)}">
                ${escapeHtml(statusLabel)}
              </button>
            </div>
            <div class="mcard-meta mono">
              <span>${escapeHtml(row.location)} · ${escapeHtml(row.date)}</span>
              <span>${escapeHtml(nextText)}</span>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function openStatusModal(rowId, triggerEl) {
    const row = rows.find((r) => r.id === rowId);
    if (!row) return;
    editingRowId = rowId;
    lastTriggerEl = triggerEl;
    modalCompany.textContent = `${row.company} (${row.position})`;

    modalStatusList.innerHTML = Object.values(STATUSES)
      .map((st) => {
        const isSelected = row.status === st.id;
        const label = currentLang === 'en' ? st.labelEn : st.labelId;
        return `
          <button
            type="button"
            class="modal-option ${isSelected ? 'selected' : ''}"
            data-pick-status="${st.id}"
            role="option"
            aria-selected="${isSelected}"
          >
            <span class="chip chip-${st.color}">${escapeHtml(label)}</span>
            ${isSelected ? `<span class="modal-check">${escapeHtml(i18n[currentLang]['modal.selected'])}</span>` : ''}
          </button>
        `;
      })
      .join('');

    statusModalBackdrop.hidden = false;
    closeModalBtn.focus();
  }

  function closeStatusModal() {
    statusModalBackdrop.hidden = true;
    editingRowId = null;
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  function onBoardChipClick(e) {
    const chipBtn = e.target.closest('button[data-row-id]');
    if (chipBtn) {
      openStatusModal(chipBtn.getAttribute('data-row-id'), chipBtn);
    }
  }

  tableBody.addEventListener('click', onBoardChipClick);
  mobileCardList.addEventListener('click', onBoardChipClick);

  modalStatusList.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-pick-status]');
    if (!opt || !editingRowId) return;
    const nextStatus = opt.getAttribute('data-pick-status');
    const target = rows.find((r) => r.id === editingRowId);
    if (target && STATUSES[nextStatus]) {
      target.status = nextStatus;
      renderBoard();
      closeStatusModal();
    }
  });

  closeModalBtn.addEventListener('click', closeStatusModal);
  statusModalBackdrop.addEventListener('click', (e) => {
    if (e.target === statusModalBackdrop) closeStatusModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!statusModalBackdrop.hidden) {
        closeStatusModal();
      }
      if (!mobileMenu.hidden) {
        mobileMenu.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.focus();
      }
    }
  });

  boardSearch.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderBoard();
  });

  document.querySelectorAll('.board-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.board-tab').forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeTab = tab.getAttribute('data-tab') || 'ALL';
      renderBoard();
    });
  });

  resetBoardFilter.addEventListener('click', () => {
    searchQuery = '';
    boardSearch.value = '';
    activeTab = 'ALL';
    document.querySelectorAll('.board-tab').forEach((item) => {
      const isAll = item.getAttribute('data-tab') === 'ALL';
      item.classList.toggle('active', isAll);
      item.setAttribute('aria-selected', String(isAll));
    });
    renderBoard();
  });

  // Live CSV download generated from the current rows in the preview board.
  const downloadSampleCsv = document.getElementById('downloadSampleCsv');
  downloadSampleCsv.addEventListener('click', () => {
    const header = ['Company', 'Position', 'Status', 'AppliedDate', 'Location', 'NextActivity'];
    const csvRows = rows.map((r) =>
      [
        r.company,
        r.position,
        getStatusLabel(r.status),
        r.date,
        r.location,
        currentLang === 'en' ? r.nextEn : r.nextId,
      ]
        .map((val) => `"${String(val).replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = '\uFEFF' + [header.join(','), ...csvRows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'GetHired_Sample_Applications.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  // Custom Status Sandbox
  const customStageInput = document.getElementById('customStageInput');
  const customChipPreview = document.getElementById('customChipPreview');
  const swatches = document.querySelectorAll('#swatchGroup .swatch');

  customStageInput.addEventListener('input', () => {
    customChipPreview.textContent = customStageInput.value.trim() || 'Custom';
  });

  swatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      swatches.forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-checked', 'false');
      });
      sw.classList.add('active');
      sw.setAttribute('aria-checked', 'true');
      const color = sw.getAttribute('data-color') || 'cyan';
      customChipPreview.className = `chip chip-${color}`;
    });
  });

  // Quick Add Row Sandbox with real duplicate check and inline feedback
  const quickAddForm = document.getElementById('quickAddForm');
  const addCompany = document.getElementById('addCompany');
  const addPosition = document.getElementById('addPosition');
  const addFormFeedback = document.getElementById('addFormFeedback');

  quickAddForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const company = addCompany.value.trim();
    const position = addPosition.value.trim();
    const dict = i18n[currentLang];

    addFormFeedback.className = 'form-feedback';

    if (!company || !position) {
      addFormFeedback.textContent = dict['sandbox.errEmpty'];
      addFormFeedback.classList.add('is-error');
      addFormFeedback.hidden = false;
      return;
    }

    const exists = rows.some(
      (r) =>
        r.company.toLowerCase() === company.toLowerCase() &&
        r.position.toLowerCase() === position.toLowerCase()
    );
    if (exists) {
      addFormFeedback.textContent = dict['sandbox.errDupe'];
      addFormFeedback.hidden = false;
      return;
    }

    const todayStr = new Date().toLocaleDateString(currentLang === 'en' ? 'en-GB' : 'id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    rows.unshift({
      id: String(Date.now()),
      company,
      position,
      status: 'APPLIED',
      date: todayStr,
      location: 'Remote',
      nextId: 'Menunggu balasan',
      nextEn: 'Awaiting reply',
    });

    addCompany.value = '';
    addPosition.value = '';
    addFormFeedback.textContent = dict['sandbox.added'];
    addFormFeedback.classList.add('is-success');
    addFormFeedback.hidden = false;
    renderBoard();
    drawDotMatrix();
  });

  // Copy install commands
  const copyCmdBtn = document.getElementById('copyCmdBtn');
  const installCommands = document.getElementById('installCommands');
  copyCmdBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(installCommands.textContent || '');
      copyCmdBtn.textContent = i18n[currentLang]['install.copied'];
      setTimeout(() => {
        copyCmdBtn.textContent = i18n[currentLang]['install.copy'];
      }, 1800);
    } catch (_) {}
  });

  // Mobile Menu toggle
  mobileMenuBtn.addEventListener('click', () => {
    const willOpen = mobileMenu.hidden;
    mobileMenu.hidden = !willOpen;
    mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Theme & Language toggles
  themeToggle.addEventListener('click', () => {
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
  });

  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'id' ? 'en' : 'id');
  });

  // Initialize saved theme or default light per DESIGN.md
  try {
    const savedTheme = localStorage.getItem('gethired_lp_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      currentTheme = savedTheme;
    }
  } catch (_) {}

  applyTheme(currentTheme);
  applyLanguage('id');

  window.addEventListener('resize', drawDotMatrix);
})();
