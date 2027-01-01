(() => {
  const STORAGE_KEY = "inventaris_atk_demo_v2";

  const IMAGE_OPTIONS = [
    { path: "Gambar/kertas a4.png", label: "Kertas HVS A4 (kertas a4.png)" },
    { path: "Gambar/kertas f4.png", label: "Kertas Folio F4 (kertas f4.png)" },
    { path: "Gambar/pen.png", label: "Pulpen Gel Hitam (pen.png)" },
    { path: "Gambar/pensil.png", label: "Pensil Kayu 2B (pensil.png)" },
    { path: "Gambar/stabilo.png", label: "Highlighter Stabilo (stabilo.png)" },
    { path: "Gambar/boardmaker warna.png", label: "Spidol Whiteboard (boardmaker warna.png)" },
    { path: "Gambar/straples.png", label: "Stapler HD-10 (straples.png)" },
    { path: "Gambar/isi straples.png", label: "Isi Staples No. 10 (isi straples.png)" },
    { path: "Gambar/gunting.png", label: "Gunting Stainless (gunting.png)" },
    { path: "Gambar/lem.png", label: "Lem Kertas Stick (lem.png)" },
    { path: "Gambar/selotip.png", label: "Selotip Bening (selotip.png)" },
    { path: "Gambar/tipx.png", label: "Correction Tape (tipx.png)" },
    { path: "Gambar/map warna.png", label: "Map Snelhecter Warna (map warna.png)" },
    { path: "Gambar/map besar.png", label: "Ordner Arsip Besar (map besar.png)" },
    { path: "Gambar/penjepit.png", label: "Binder Clip Hitam (penjepit.png)" },
    { path: "Gambar/buku.png", label: "Buku Agenda Hardcover (buku.png)" },
    { path: "Gambar/penghapus.png", label: "Penghapus Karet Putih (penghapus.png)" },
    { path: "Gambar/penggaris.png", label: "Penggaris Baja 30cm (penggaris.png)" },
    { path: "Gambar/tempat pensil.png", label: "Tempat Pensil Meja (tempat pensil.png)" }
  ];

  const SEED_ITEMS = [
    { id: 1, sku: "ATK-001", nama: "Kertas HVS A4 80gsm (Rim)", kategori: "Kertas & Media", stok: 32, minStok: 10, harga: 54000, gambar: "Gambar/kertas a4.png" },
    { id: 2, sku: "ATK-002", nama: "Kertas F4 Folio 70gsm (Rim)", kategori: "Kertas & Media", stok: 7, minStok: 10, harga: 58000, gambar: "Gambar/kertas f4.png" },
    { id: 3, sku: "ATK-003", nama: "Pulpen Gel 0.5mm Hitam (Box)", kategori: "Alat Tulis", stok: 24, minStok: 8, harga: 36000, gambar: "Gambar/pen.png" },
    { id: 4, sku: "ATK-004", nama: "Pensil Kayu 2B (Lusin)", kategori: "Alat Tulis", stok: 18, minStok: 6, harga: 28000, gambar: "Gambar/pensil.png" },
    { id: 5, sku: "ATK-005", nama: "Highlighter Stabilo Warna (Set)", kategori: "Alat Tulis", stok: 4, minStok: 8, harga: 14500, gambar: "Gambar/stabilo.png" },
    { id: 6, sku: "ATK-006", nama: "Spidol Whiteboard Warna (Set)", kategori: "Alat Tulis", stok: 12, minStok: 5, harga: 42000, gambar: "Gambar/boardmaker warna.png" },
    { id: 7, sku: "ATK-007", nama: "Stapler HD-10 Besi", kategori: "Perekat & Klip", stok: 14, minStok: 5, harga: 22000, gambar: "Gambar/straples.png" },
    { id: 8, sku: "ATK-008", nama: "Isi Staples No. 10 (Box)", kategori: "Perekat & Klip", stok: 3, minStok: 10, harga: 18000, gambar: "Gambar/isi straples.png" },
    { id: 9, sku: "ATK-009", nama: "Gunting Kantor Stainless 8 Inch", kategori: "Peralatan Meja", stok: 11, minStok: 4, harga: 19500, gambar: "Gambar/gunting.png" },
    { id: 10, sku: "ATK-010", nama: "Lem Kertas Stick 25gr", kategori: "Perekat & Klip", stok: 20, minStok: 6, harga: 9000, gambar: "Gambar/lem.png" },
    { id: 11, sku: "ATK-011", nama: "Selotip Bening 24mm", kategori: "Perekat & Klip", stok: 16, minStok: 6, harga: 11000, gambar: "Gambar/selotip.png" },
    { id: 12, sku: "ATK-012", nama: "Correction Tape Roll 5mm", kategori: "Alat Tulis", stok: 6, minStok: 8, harga: 12500, gambar: "Gambar/tipx.png" },
    { id: 13, sku: "ATK-013", nama: "Map Snelhecter Warna (Pack)", kategori: "Arsip & Map", stok: 15, minStok: 5, harga: 35000, gambar: "Gambar/map warna.png" },
    { id: 14, sku: "ATK-014", nama: "Ordner Arsip Besar F4", kategori: "Arsip & Map", stok: 9, minStok: 4, harga: 32000, gambar: "Gambar/map besar.png" },
    { id: 15, sku: "ATK-015", nama: "Binder Clip Hitam 32mm (Box)", kategori: "Perekat & Klip", stok: 22, minStok: 6, harga: 15000, gambar: "Gambar/penjepit.png" },
    { id: 16, sku: "ATK-016", nama: "Buku Agenda Hardcover A5", kategori: "Kertas & Media", stok: 14, minStok: 5, harga: 38000, gambar: "Gambar/buku.png" },
    { id: 17, sku: "ATK-017", nama: "Penghapus Karet Putih (Box)", kategori: "Alat Tulis", stok: 0, minStok: 6, harga: 16000, gambar: "Gambar/penghapus.png" }
  ];

  const SEED_LOGS = [
    { id: 1, time: "09:15", sku: "ATK-001", nama: "Kertas HVS A4 80gsm (Rim)", delta: 10, after: 32 },
    { id: 2, time: "10:40", sku: "ATK-005", nama: "Highlighter Stabilo Warna (Set)", delta: -4, after: 4 },
    { id: 3, time: "11:20", sku: "ATK-008", nama: "Isi Staples No. 10 (Box)", delta: -5, after: 3 },
    { id: 4, time: "13:05", sku: "ATK-017", nama: "Penghapus Karet Putih (Box)", delta: -6, after: 0 }
  ];

  const SVG_MINUS = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><line x1="2" y1="6" x2="10" y2="6"/></svg>`;
  const SVG_PLUS = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><line x1="6" y1="2" x2="6" y2="10"/><line x1="2" y1="6" x2="10" y2="6"/></svg>`;

  function cloneSeed() {
    return {
      items: SEED_ITEMS.map((item) => ({ ...item })),
      logs: SEED_LOGS.map((log) => ({ ...log }))
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneSeed();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.items)) return cloneSeed();
      return {
        items: parsed.items,
        logs: Array.isArray(parsed.logs) ? parsed.logs : []
      };
    } catch {
      return cloneSeed();
    }
  }

  let state = loadState();
  let activeCategory = "all";
  let activeStockStatus = "all"; // all | ok | low | empty
  let reorderOnly = false;
  let viewMode = "gallery"; // gallery | ledger
  let pendingDeleteId = null;
  let uploadedImageDataUrl = null;
  let lastTriggerBeforeDelete = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("Penyimpanan lokal penuh. Data tetap aktif untuk sesi ini.");
    }
  }

  function formatRupiah(n) {
    return "Rp " + Math.round(n).toLocaleString("id-ID");
  }

  function formatCompactPrice(n) {
    if (n >= 1000000) {
      return "Rp " + (n / 1000000).toFixed(1).replace(".", ",") + "JT";
    }
    if (n >= 1000) {
      const k = n / 1000;
      const formatted = Number.isInteger(k) ? String(k) : k.toFixed(1).replace(".", ",");
      return "Rp " + formatted + "K";
    }
    return "Rp " + Math.round(n);
  }

  function resolveImageSrc(path) {
    if (!path) return encodeURI("Gambar/buku.png");
    if (path.startsWith("data:")) return path;
    return encodeURI(path);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getStockStatus(item) {
    if (item.stok <= 0) return "empty";
    if (item.stok <= item.minStok) return "low";
    return "ok";
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function populateImageOptions() {
    const sel = document.getElementById("inputGambar");
    sel.innerHTML = IMAGE_OPTIONS.map(
      (opt) => `<option value="${escapeHtml(opt.path)}">${escapeHtml(opt.label)}</option>`
    ).join("");
  }

  function nextSkuSuggestion() {
    const nums = state.items
      .map((i) => {
        const m = String(i.sku).match(/(\d+)$/);
        return m ? Number(m[1]) : 0;
      })
      .filter((n) => !Number.isNaN(n));
    const maxNum = nums.length ? Math.max(...nums) : state.items.length;
    return "ATK-" + String(maxNum + 1).padStart(3, "0");
  }

  function updateFormPreview() {
    const harga = Math.max(0, Number(document.getElementById("inputHarga").value) || 0);
    const stok = Math.max(0, Number(document.getElementById("inputStok").value) || 0);
    const selectedPath = document.getElementById("inputGambar").value || IMAGE_OPTIONS[0].path;
    const nama = document.getElementById("inputNama").value.trim() || "Produk ATK terpilih";
    const src = resolveImageSrc(uploadedImageDataUrl || selectedPath);

    const img = document.getElementById("previewPhoto");
    img.src = src;
    img.alt = `Pratinjau foto ${nama}`;
    document.getElementById("previewPriceTag").textContent = formatCompactPrice(harga);
    document.getElementById("draftLineValuation").textContent = formatRupiah(stok * harga);
  }

  function renderKPIsAndTape() {
    const totalSkus = state.items.length;
    const totalUnits = state.items.reduce((sum, i) => sum + i.stok, 0);
    const totalValuation = state.items.reduce((sum, i) => sum + i.stok * i.harga, 0);
    const catCount = new Set(state.items.map((i) => i.kategori)).size;

    const okItems = state.items.filter((i) => getStockStatus(i) === "ok");
    const lowItems = state.items.filter((i) => getStockStatus(i) === "low");
    const emptyItems = state.items.filter((i) => getStockStatus(i) === "empty");
    const reorderCount = lowItems.length + emptyItems.length;

    document.getElementById("kpiValuation").textContent = formatRupiah(totalValuation);
    document.getElementById("kpiSkus").textContent = totalSkus.toLocaleString("id-ID");
    document.getElementById("kpiCategoriesMeta").textContent = `${catCount} kategori aktif`;
    document.getElementById("kpiUnits").textContent = totalUnits.toLocaleString("id-ID");
    document.getElementById("kpiLowStock").textContent = reorderCount.toLocaleString("id-ID");
    document.getElementById("kpiLowStockMeta").textContent =
      reorderCount > 0
        ? `${lowItems.length} menipis, ${emptyItems.length} habis`
        : "Seluruh stok di atas ambang minimum";

    const alertDot = document.getElementById("kpiAlertDot");
    alertDot.className = reorderCount > 0 ? "status-dot status-dot-solar" : "status-dot status-dot-nominal";

    const statusTag = document.getElementById("heroStatusTag");
    if (reorderCount > 0) {
      statusTag.textContent = `${reorderCount} REORDER`;
      statusTag.classList.remove("is-nominal");
    } else {
      statusTag.textContent = "STOK NOMINAL";
      statusTag.classList.add("is-nominal");
    }

    document.getElementById("reorderBtnText").textContent = `Perlu Reorder (${reorderCount})`;
    document.getElementById("noirReorderCount").textContent = `${reorderCount} Perlu Restock`;
    document.getElementById("noirTotalUnits").textContent = `${totalUnits.toLocaleString("id-ID")} Unit`;
    document.getElementById("tribandTotalValuation").textContent = formatRupiah(totalValuation);

    // Swiss Proportional Stock Tape (Tersedia | Menipis | Habis)
    const denom = Math.max(1, totalSkus);
    const pctOk = Math.round((okItems.length / denom) * 100);
    const pctLow = Math.round((lowItems.length / denom) * 100);
    const pctEmpty = Math.max(0, 100 - pctOk - pctLow);

    const tapeEl = document.getElementById("stockTape");
    tapeEl.setAttribute(
      "aria-label",
      `Proporsi stok: ${okItems.length} tersedia (${pctOk}%), ${lowItems.length} menipis (${pctLow}%), ${emptyItems.length} habis (${pctEmpty}%)`
    );

    const segments = [];
    if (okItems.length > 0) {
      const okText = pctOk >= 30 ? `Tersedia ${pctOk}%` : pctOk >= 14 ? `${pctOk}%` : "";
      segments.push(
        `<div class="tape-segment tape-seg-ok sn-tabular" style="width:${(okItems.length / denom) * 100}%">${okText}</div>`
      );
    }
    if (lowItems.length > 0) {
      const lowText = pctLow >= 30 ? `Menipis ${pctLow}%` : pctLow >= 14 ? `${pctLow}%` : "";
      segments.push(
        `<div class="tape-segment tape-seg-low sn-tabular" style="width:${(lowItems.length / denom) * 100}%">${lowText}</div>`
      );
    }
    if (emptyItems.length > 0) {
      const emptyText = pctEmpty >= 28 ? `Habis ${pctEmpty}%` : pctEmpty >= 14 ? `${pctEmpty}%` : "";
      segments.push(
        `<div class="tape-segment tape-seg-empty sn-tabular" style="width:${(emptyItems.length / denom) * 100}%">${emptyText}</div>`
      );
    }
    tapeEl.innerHTML = segments.join("") || `<div class="tape-segment tape-seg-empty" style="width:100%">Belum ada SKU</div>`;

    const legendEl = document.getElementById("stockTapeLegend");
    legendEl.innerHTML = `
      <button type="button" class="tape-legend-btn sn-tabular" data-status-filter="all" aria-pressed="${activeStockStatus === "all"}">
        Semua SKU <span class="legend-pct">(${totalSkus})</span>
      </button>
      <button type="button" class="tape-legend-btn sn-tabular" data-status-filter="ok" aria-pressed="${activeStockStatus === "ok"}">
        <span class="swatch-sq swatch-ok" aria-hidden="true"></span>
        Tersedia: ${okItems.length} <span class="legend-pct">(${pctOk}%)</span>
      </button>
      <button type="button" class="tape-legend-btn sn-tabular" data-status-filter="low" aria-pressed="${activeStockStatus === "low"}">
        <span class="swatch-sq swatch-low" aria-hidden="true"></span>
        Menipis: ${lowItems.length} <span class="legend-pct">(${pctLow}%)</span>
      </button>
      <button type="button" class="tape-legend-btn sn-tabular" data-status-filter="empty" aria-pressed="${activeStockStatus === "empty"}">
        <span class="swatch-sq swatch-empty" aria-hidden="true"></span>
        Habis: ${emptyItems.length} <span class="legend-pct">(${pctEmpty}%)</span>
      </button>
    `;

    // Tri-Band Noir Restock Priority Queue (top 2 to keep full Tri-Band visible above desktop fold)
    const urgent = [...emptyItems, ...lowItems]
      .sort((a, b) => a.stok - b.stok)
      .slice(0, 2);

    const queueEl = document.getElementById("restockQueue");
    if (urgent.length === 0) {
      queueEl.innerHTML = `<li class="restock-nominal">Semua SKU berada di atas batas stok minimum.</li>`;
    } else {
      queueEl.innerHTML = urgent
        .map((item) => {
          const isEmpty = item.stok === 0;
          return `
            <li class="restock-item">
              <div class="restock-info">
                <div class="restock-name">${escapeHtml(item.nama)}</div>
                <div class="restock-meta sn-tabular">${escapeHtml(item.sku)} · Sisa ${item.stok} / Min ${item.minStok}${isEmpty ? " · Habis" : " · Menipis"}</div>
              </div>
              <button type="button" class="restock-btn sn-tabular" data-restock="${item.id}" aria-label="Tambah cepat 5 unit untuk ${escapeHtml(item.nama)}">+5 Unit</button>
            </li>
          `;
        })
        .join("");
    }
  }

  function renderCategoryDiscs() {
    const container = document.getElementById("categoryDiscs");
    const cats = [...new Set(state.items.map((i) => i.kategori))].sort();
    if (activeCategory !== "all" && !cats.includes(activeCategory)) {
      activeCategory = "all";
    }

    const buttons = [
      `<button type="button" class="disc-btn" data-cat="all" aria-pressed="${activeCategory === "all"}">Semua</button>`
    ].concat(
      cats.map(
        (cat) =>
          `<button type="button" class="disc-btn" data-cat="${escapeHtml(cat)}" aria-pressed="${activeCategory === cat}">${escapeHtml(cat)}</button>`
      )
    );
    container.innerHTML = buttons.join("");
  }

  function getFilteredItems() {
    const q = document.getElementById("searchInput").value.trim().toLowerCase();
    return state.items.filter((item) => {
      const st = getStockStatus(item);
      if (reorderOnly && st === "ok") return false;
      if (activeStockStatus !== "all" && st !== activeStockStatus) return false;
      if (activeCategory !== "all" && item.kategori !== activeCategory) return false;
      if (!q) return true;
      return (
        item.nama.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.kategori.toLowerCase().includes(q)
      );
    });
  }

  function renderStatusTagHtml(item) {
    const st = getStockStatus(item);
    if (st === "empty") {
      return `<span class="stock-state-tag state-empty">Habis</span>`;
    }
    if (st === "low") {
      return `<span class="stock-state-tag state-low"><span class="status-dot status-dot-nominal" aria-hidden="true"></span>Menipis</span>`;
    }
    return `<span class="stock-state-tag state-ok">Tersedia</span>`;
  }

  function renderInventoryViews() {
    const filtered = getFilteredItems();
    const galleryEl = document.getElementById("inventoryGallery");
    const ledgerWrap = document.getElementById("inventoryLedgerWrap");
    const tbody = document.getElementById("inventoryBody");
    const emptyBlock = document.getElementById("emptyStateBlock");
    const countBar = document.getElementById("resultCountBar");

    countBar.textContent = `Menampilkan ${filtered.length} dari ${state.items.length} SKU inventaris`;

    if (filtered.length === 0) {
      galleryEl.innerHTML = "";
      tbody.innerHTML = "";
      galleryEl.hidden = true;
      ledgerWrap.hidden = true;
      emptyBlock.hidden = false;
      return;
    }

    emptyBlock.hidden = true;
    const isGallery = viewMode === "gallery";
    galleryEl.hidden = !isGallery;
    ledgerWrap.hidden = isGallery;

    if (isGallery) {
      tbody.innerHTML = "";
      // 1. Sharp 0px ATK Photo Matrix
      galleryEl.innerHTML = filtered
        .map((item, index) => {
          const st = getStockStatus(item);
          const attentionClass = st !== "ok" ? " is-attention" : "";
          const valuation = item.stok * item.harga;
          const imgSrc = resolveImageSrc(item.gambar);
          const priorityAttr = index < 3 ? ` fetchpriority="high"` : "";

          return `
            <article class="atk-tile${attentionClass}">
              <div class="atk-photo-frame">
                <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.nama)}" class="atk-photo-img" width="240" height="180"${priorityAttr}>
                <div class="edge-price-tag sn-vertical-rl">${escapeHtml(formatCompactPrice(item.harga))}</div>
              </div>
              <div class="tile-meta-top">
                <span class="tile-sku sn-tabular">${escapeHtml(item.sku)}</span>
                ${renderStatusTagHtml(item)}
              </div>
              <h3 class="tile-title">${escapeHtml(item.nama)}</h3>
              <div class="tile-category">${escapeHtml(item.kategori)} · Min. ${item.minStok}</div>
              <div class="tile-valuation-row">
                <span class="tile-valuation-label">Valuasi</span>
                <span class="tile-valuation-val sn-tabular">${formatRupiah(valuation)}</span>
              </div>
              <div class="tile-controls">
                <div class="stock-stepper">
                  <button type="button" class="step-btn" data-step="-1" data-id="${item.id}" ${item.stok <= 0 ? "disabled" : ""} aria-label="Kurangi stok ${escapeHtml(item.nama)}">${SVG_MINUS}</button>
                  <span class="stock-qty sn-tabular">${item.stok}</span>
                  <button type="button" class="step-btn" data-step="1" data-id="${item.id}" aria-label="Tambah stok ${escapeHtml(item.nama)}">${SVG_PLUS}</button>
                </div>
                <div class="tile-action-group">
                  <button type="button" class="text-action-btn" data-edit="${item.id}">Edit</button>
                  <button type="button" class="text-action-btn text-action-danger" data-delete="${item.id}">Hapus</button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    } else {
      galleryEl.innerHTML = "";
      // 2. Open 1px Hairline Stock Ledger Table
      tbody.innerHTML = filtered
        .map((item) => {
          const st = getStockStatus(item);
          const rowClass = st !== "ok" ? ` class="row-attention"` : "";
          const valuation = item.stok * item.harga;
          const imgSrc = resolveImageSrc(item.gambar);

          return `
            <tr${rowClass}>
              <td>
                <div class="ledger-prod-cell">
                  <div class="ledger-thumb-wrap">
                    <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.nama)}" class="ledger-thumb" width="44" height="44">
                  </div>
                  <div>
                    <div class="ledger-prod-name">${escapeHtml(item.nama)}</div>
                    <div class="ledger-prod-sku sn-tabular">${escapeHtml(item.sku)}</div>
                  </div>
                </div>
              </td>
              <td>${escapeHtml(item.kategori)}</td>
              <td>
                <div class="ledger-stock-cell">
                  <div class="stock-stepper">
                    <button type="button" class="step-btn" data-step="-1" data-id="${item.id}" ${item.stok <= 0 ? "disabled" : ""} aria-label="Kurangi stok ${escapeHtml(item.nama)}">${SVG_MINUS}</button>
                    <span class="stock-qty sn-tabular">${item.stok}</span>
                    <button type="button" class="step-btn" data-step="1" data-id="${item.id}" aria-label="Tambah stok ${escapeHtml(item.nama)}">${SVG_PLUS}</button>
                  </div>
                  ${renderStatusTagHtml(item)}
                </div>
              </td>
              <td class="col-num sn-tabular">${item.minStok}</td>
              <td class="col-num sn-tabular">${formatRupiah(item.harga)}</td>
              <td class="col-num sn-tabular"><strong>${formatRupiah(valuation)}</strong></td>
              <td class="col-num">
                <div class="tile-action-group">
                  <button type="button" class="text-action-btn" data-edit="${item.id}">Edit</button>
                  <button type="button" class="text-action-btn text-action-danger" data-delete="${item.id}">Hapus</button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }
  }

  function renderValuationChart() {
    const totals = {};
    const counts = {};
    state.items.forEach((item) => {
      totals[item.kategori] = (totals[item.kategori] || 0) + item.stok * item.harga;
      counts[item.kategori] = (counts[item.kategori] || 0) + 1;
    });

    const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    const maxVal = Math.max(100000, ...entries.map((e) => e[1]));
    const W = 640;
    const rowH = 38;
    const padT = 8;
    const H = Math.max(120, padT + entries.length * rowH + 8);
    const labelW = 148;
    const valColW = 128;
    const barMaxW = W - labelW - valColW;

    const rowsSvg = entries
      .map(([cat, val], idx) => {
        const y = padT + idx * rowH;
        const barW = Math.max(6, (val / maxVal) * barMaxW);
        const isTop = idx === 0;
        const barFill = isTop ? "#1D1D1F" : "#1D1D1F";
        const barStroke = isTop ? "#1D1D1F" : "none";
        return `
          <text x="0" y="${y + 20}" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="${isTop ? "600" : "500"}" fill="#1D1D1F">${escapeHtml(cat)}</text>
          <rect x="${labelW}" y="${y + 6}" width="${barMaxW}" height="18" fill="#EFEFF2" />
          <rect x="${labelW}" y="${y + 6}" width="${barW.toFixed(1)}" height="18" fill="${barFill}" stroke="${barStroke}" stroke-width="${isTop ? "1" : "0"}" />
          <text x="${W}" y="${y + 20}" text-anchor="end" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" fill="#1D1D1F">${formatRupiah(val)}</text>
        `;
      })
      .join("");

    document.getElementById("valuationChart").innerHTML = entries.length
      ? `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik horizontal valuasi aset ATK per kategori dalam Rupiah">${rowsSvg}</svg>`
      : `<p class="section-caption">Belum ada data kategori untuk ditampilkan.</p>`;

    document.getElementById("valuationFallbackBody").innerHTML = entries
      .map(
        ([cat, val]) => `
          <tr>
            <td>${escapeHtml(cat)}</td>
            <td class="sn-tabular">${counts[cat]} SKU</td>
            <td class="sn-tabular">${formatRupiah(val)}</td>
          </tr>
        `
      )
      .join("");
  }

  function renderLedgerLogs() {
    const listEl = document.getElementById("ledgerList");
    if (state.logs.length === 0) {
      listEl.innerHTML = `<li class="mutation-empty">Belum ada mutasi stok pada sesi ini. Gunakan tombol tambah (+) atau kurang pada katalog untuk mencatat mutasi.</li>`;
      return;
    }

    listEl.innerHTML = state.logs
      .slice(0, 16)
      .map((log, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const isIn = log.delta > 0;
        const deltaStr = isIn ? `+${log.delta}` : `${log.delta}`;
        return `
          <li class="mutation-row">
            <span class="mutation-index sn-tabular">${num}</span>
            <div>
              <div class="mutation-title">${escapeHtml(log.nama)}</div>
              <div class="mutation-meta sn-tabular">${escapeHtml(log.sku)} · ${escapeHtml(log.time)} · Sisa ${log.after} unit</div>
            </div>
            <span class="mutation-delta sn-tabular ${isIn ? "delta-in" : "delta-out"}">${deltaStr}</span>
          </li>
        `;
      })
      .join("");
  }

  function renderAll() {
    renderKPIsAndTape();
    renderCategoryDiscs();
    renderInventoryViews();
    renderValuationChart();
    renderLedgerLogs();
    updateFormPreview();
  }

  function adjustStock(id, delta) {
    const item = state.items.find((i) => i.id === id);
    if (!item) return;
    const next = Math.max(0, item.stok + delta);
    if (next === item.stok) return;

    item.stok = next;
    const now = new Date();
    const timeStr = now.toTimeString().slice(0, 5);
    state.logs.unshift({
      id: Date.now(),
      time: timeStr,
      sku: item.sku,
      nama: item.nama,
      delta: next - (next - delta),
      after: next
    });

    saveState();
    renderAll();
    showToast(`${item.sku}: stok diperbarui menjadi ${next} unit.`);
  }

  function clearFormErrors() {
    const box = document.getElementById("formErrorSummary");
    box.hidden = true;
    document.getElementById("formErrorList").innerHTML = "";
  }

  function showFormErrors(errors) {
    const box = document.getElementById("formErrorSummary");
    const list = document.getElementById("formErrorList");
    list.innerHTML = errors.map((err) => `<li>${escapeHtml(err)}</li>`).join("");
    box.hidden = false;
    box.focus();
  }

  function resetEditorToAddMode() {
    clearFormErrors();
    uploadedImageDataUrl = null;
    document.getElementById("skuEditId").value = "";
    document.getElementById("editorHeading").textContent = "Tambah SKU Baru";
    document.getElementById("submitCtaLabel").textContent = "Simpan Produk ATK";
    document.getElementById("btnCancelEdit").hidden = true;
    document.getElementById("inputSku").value = nextSkuSuggestion();
    document.getElementById("inputKategori").value = "Kertas & Media";
    document.getElementById("inputNama").value = "";
    document.getElementById("inputStok").value = "15";
    document.getElementById("inputMinStok").value = "5";
    document.getElementById("inputHarga").value = "45000";
    document.getElementById("inputGambar").value = IMAGE_OPTIONS[0].path;
    document.getElementById("inputFileGambar").value = "";
    document.getElementById("uploadFileName").textContent = "Aset katalog";
    updateFormPreview();
  }

  function loadItemIntoEditor(item) {
    clearFormErrors();
    document.getElementById("skuEditId").value = String(item.id);
    document.getElementById("editorHeading").textContent = `Edit ${item.sku}`;
    document.getElementById("submitCtaLabel").textContent = "Perbarui Produk ATK";
    document.getElementById("btnCancelEdit").hidden = false;
    document.getElementById("inputSku").value = item.sku;
    document.getElementById("inputKategori").value = item.kategori;
    document.getElementById("inputNama").value = item.nama;
    document.getElementById("inputStok").value = String(item.stok);
    document.getElementById("inputMinStok").value = String(item.minStok);
    document.getElementById("inputHarga").value = String(item.harga);

    const hasPreset = IMAGE_OPTIONS.some((o) => o.path === item.gambar);
    if (hasPreset) {
      uploadedImageDataUrl = null;
      document.getElementById("inputGambar").value = item.gambar;
      document.getElementById("uploadFileName").textContent = "Aset katalog";
    } else if (item.gambar && item.gambar.startsWith("data:")) {
      uploadedImageDataUrl = item.gambar;
      document.getElementById("uploadFileName").textContent = "Foto unggahan lokal aktif";
    } else {
      uploadedImageDataUrl = null;
      document.getElementById("inputGambar").value = IMAGE_OPTIONS[0].path;
      document.getElementById("uploadFileName").textContent = "Aset katalog";
    }

    updateFormPreview();
    document.getElementById("editorHeading").scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("inputNama").focus();
  }

  function exportCsv() {
    const headers = ["SKU", "Nama Produk", "Kategori", "Stok", "Min Stok", "Status", "Harga Satuan (Rp)", "Valuasi Total (Rp)"];
    const rows = state.items.map((i) => {
      const st = getStockStatus(i);
      const stLabel = st === "empty" ? "Habis" : st === "low" ? "Menipis" : "Tersedia";
      return [i.sku, i.nama, i.kategori, i.stok, i.minStok, stLabel, i.harga, i.stok * i.harga];
    });
    const csv = [headers, ...rows]
      .map((cols) => cols.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "inventaris-atk-valuasi.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Laporan valuasi (${state.items.length} SKU) diunduh ke CSV.`);
  }

  function openDeleteModal(item, triggerEl) {
    pendingDeleteId = item.id;
    lastTriggerBeforeDelete = triggerEl || null;
    document.getElementById("deleteTargetName").textContent = `${item.nama} (${item.sku})`;
    const modal = document.getElementById("deleteModal");
    modal.hidden = false;
    document.getElementById("btnConfirmDelete").focus();
  }

  function closeDeleteModal() {
    pendingDeleteId = null;
    document.getElementById("deleteModal").hidden = true;
    if (lastTriggerBeforeDelete && typeof lastTriggerBeforeDelete.focus === "function") {
      lastTriggerBeforeDelete.focus();
    }
    lastTriggerBeforeDelete = null;
  }

  function handleInventoryActionClick(e) {
    const stepBtn = e.target.closest("[data-step]");
    if (stepBtn) {
      adjustStock(Number(stepBtn.dataset.id), Number(stepBtn.dataset.step));
      return;
    }

    const editBtn = e.target.closest("[data-edit]");
    if (editBtn) {
      const target = state.items.find((i) => i.id === Number(editBtn.dataset.edit));
      if (target) loadItemIntoEditor(target);
      return;
    }

    const delBtn = e.target.closest("[data-delete]");
    if (delBtn) {
      const target = state.items.find((i) => i.id === Number(delBtn.dataset.delete));
      if (target) openDeleteModal(target, delBtn);
    }
  }

  // Event Wiring
  document.getElementById("searchInput").addEventListener("input", renderInventoryViews);

  document.getElementById("categoryDiscs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderCategoryDiscs();
    renderInventoryViews();
  });

  document.getElementById("stockTapeLegend").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-status-filter]");
    if (!btn) return;
    activeStockStatus = btn.dataset.statusFilter;
    if (activeStockStatus !== "all") {
      reorderOnly = false;
      document.getElementById("btnReorderFilter").setAttribute("aria-pressed", "false");
    }
    renderKPIsAndTape();
    renderInventoryViews();
  });

  document.getElementById("btnReorderFilter").addEventListener("click", (e) => {
    reorderOnly = !reorderOnly;
    if (reorderOnly) activeStockStatus = "all";
    e.currentTarget.setAttribute("aria-pressed", String(reorderOnly));
    renderKPIsAndTape();
    renderInventoryViews();
  });

  document.getElementById("btnViewGallery").addEventListener("click", () => {
    viewMode = "gallery";
    document.getElementById("btnViewGallery").setAttribute("aria-pressed", "true");
    document.getElementById("btnViewLedger").setAttribute("aria-pressed", "false");
    renderInventoryViews();
  });

  document.getElementById("btnViewLedger").addEventListener("click", () => {
    viewMode = "ledger";
    document.getElementById("btnViewGallery").setAttribute("aria-pressed", "false");
    document.getElementById("btnViewLedger").setAttribute("aria-pressed", "true");
    renderInventoryViews();
  });

  document.getElementById("btnResetFilters").addEventListener("click", () => {
    activeCategory = "all";
    activeStockStatus = "all";
    reorderOnly = false;
    document.getElementById("searchInput").value = "";
    document.getElementById("btnReorderFilter").setAttribute("aria-pressed", "false");
    renderAll();
  });

  document.getElementById("inventoryGallery").addEventListener("click", handleInventoryActionClick);
  document.getElementById("inventoryBody").addEventListener("click", handleInventoryActionClick);

  document.getElementById("restockQueue").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-restock]");
    if (!btn) return;
    adjustStock(Number(btn.dataset.restock), 5);
  });

  // Editor Live Preview & Upload
  ["inputNama", "inputStok", "inputHarga", "inputGambar"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      if (id === "inputGambar") {
        uploadedImageDataUrl = null;
        document.getElementById("inputFileGambar").value = "";
        document.getElementById("uploadFileName").textContent = "Aset katalog";
      }
      updateFormPreview();
    });
  });

  document.getElementById("btnTriggerUpload").addEventListener("click", () => {
    document.getElementById("inputFileGambar").click();
  });

  document.getElementById("inputFileGambar").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showFormErrors(["Berkas foto harus berupa gambar JPG, PNG, atau WebP."]);
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showFormErrors(["Ukuran berkas foto maksimal 2 MB."]);
      return;
    }
    clearFormErrors();
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadedImageDataUrl = ev.target.result;
      document.getElementById("uploadFileName").textContent = file.name;
      updateFormPreview();
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("btnCancelEdit").addEventListener("click", () => {
    resetEditorToAddMode();
    showToast("Mode edit dibatalkan.");
  });

  document.getElementById("skuForm").addEventListener("submit", (e) => {
    e.preventDefault();
    clearFormErrors();

    const editId = document.getElementById("skuEditId").value;
    const sku = document.getElementById("inputSku").value.trim().toUpperCase();
    const kategori = document.getElementById("inputKategori").value;
    const nama = document.getElementById("inputNama").value.trim();
    const stokRaw = document.getElementById("inputStok").value;
    const minStokRaw = document.getElementById("inputMinStok").value;
    const hargaRaw = document.getElementById("inputHarga").value;

    const stok = Number(stokRaw);
    const minStok = Number(minStokRaw);
    const harga = Number(hargaRaw);

    const errors = [];
    if (!sku) errors.push("Kode SKU wajib diisi (contoh: ATK-018).");
    if (!nama) errors.push("Nama produk ATK wajib diisi.");
    if (stokRaw === "" || Number.isNaN(stok) || stok < 0) errors.push("Stok harus berupa angka 0 atau lebih.");
    if (minStokRaw === "" || Number.isNaN(minStok) || minStok < 1) errors.push("Min. stok minimal 1 unit.");
    if (hargaRaw === "" || Number.isNaN(harga) || harga < 500) errors.push("Harga satuan minimal Rp 500.");

    const duplicate = state.items.find(
      (i) => i.sku.toUpperCase() === sku && String(i.id) !== editId
    );
    if (duplicate) errors.push(`Kode SKU ${sku} sudah terdaftar untuk ${duplicate.nama}.`);

    if (errors.length > 0) {
      showFormErrors(errors);
      return;
    }

    const payload = {
      sku,
      kategori,
      nama,
      stok: Math.floor(stok),
      minStok: Math.floor(minStok),
      harga: Math.round(harga),
      gambar: uploadedImageDataUrl || document.getElementById("inputGambar").value
    };

    if (editId) {
      const idx = state.items.findIndex((i) => i.id === Number(editId));
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...payload };
      }
      showToast(`SKU ${payload.sku} berhasil diperbarui.`);
    } else {
      const nextId = state.items.reduce((m, i) => Math.max(m, i.id), 0) + 1;
      state.items.unshift({ id: nextId, ...payload });
      showToast(`SKU ${payload.sku} ditambahkan ke inventaris.`);
    }

    saveState();
    resetEditorToAddMode();
    renderAll();
  });

  // Delete Modal Events
  document.getElementById("btnCloseDelete").addEventListener("click", closeDeleteModal);
  document.getElementById("btnCancelDelete").addEventListener("click", closeDeleteModal);
  document.getElementById("deleteModal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeDeleteModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !document.getElementById("deleteModal").hidden) {
      closeDeleteModal();
    }
  });

  document.getElementById("btnConfirmDelete").addEventListener("click", () => {
    if (pendingDeleteId !== null) {
      const target = state.items.find((i) => i.id === pendingDeleteId);
      state.items = state.items.filter((i) => i.id !== pendingDeleteId);
      if (document.getElementById("skuEditId").value === String(pendingDeleteId)) {
        resetEditorToAddMode();
      }
      saveState();
      renderAll();
      showToast(target ? `${target.sku} dihapus dari inventaris.` : "SKU dihapus dari inventaris.");
    }
    closeDeleteModal();
  });

  // Utilities
  document.getElementById("btnClearLog").addEventListener("click", () => {
    state.logs = [];
    saveState();
    renderLedgerLogs();
    showToast("Log mutasi stok dibersihkan.");
  });

  document.getElementById("btnResetDemo").addEventListener("click", () => {
    state = cloneSeed();
    activeCategory = "all";
    activeStockStatus = "all";
    reorderOnly = false;
    document.getElementById("searchInput").value = "";
    document.getElementById("btnReorderFilter").setAttribute("aria-pressed", "false");
    saveState();
    resetEditorToAddMode();
    renderAll();
    showToast("Data inventaris dikembalikan ke data awal.");
  });

  document.getElementById("btnExportCsv").addEventListener("click", exportCsv);
  document.getElementById("btnPrintReport").addEventListener("click", () => window.print());

  // Initialize
  populateImageOptions();
  resetEditorToAddMode();
  renderAll();
})();
