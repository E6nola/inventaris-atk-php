(() => {
  const STORAGE_KEY = "inventaris_atk_demo_v1";

  const IMAGE_OPTIONS = [
    "Gambar/kertas a4.png",
    "Gambar/kertas f4.png",
    "Gambar/pen.png",
    "Gambar/pensil.png",
    "Gambar/stabilo.png",
    "Gambar/boardmaker warna.png",
    "Gambar/straples.png",
    "Gambar/isi straples.png",
    "Gambar/gunting.png",
    "Gambar/lem.png",
    "Gambar/selotip.png",
    "Gambar/tipx.png",
    "Gambar/map warna.png",
    "Gambar/map besar.png",
    "Gambar/penjepit.png",
    "Gambar/buku.png",
    "Gambar/penghapus.png",
    "Gambar/penggaris.png",
    "Gambar/tempat pensil.png"
  ];

  const SEED_ITEMS = [
    { id: 1, sku: "ATK-001", nama: "Kertas HVS A4 80gsm (Rim)", kategori: "Kertas & Media", stok: 32, minStok: 10, harga: 54000, gambar: "Gambar/kertas a4.png" },
    { id: 2, sku: "ATK-002", nama: "Kertas F4 Folio 70gsm (Rim)", kategori: "Kertas & Media", stok: 7, minStok: 10, harga: 58000, gambar: "Gambar/kertas f4.png" },
    { id: 3, sku: "ATK-003", nama: "Pulpen Gel 0.5mm Hitam (Box)", kategori: "Alat Tulis", stok: 24, minStok: 8, harga: 36000, gambar: "Gambar/pen.png" },
    { id: 4, sku: "ATK-004", nama: "Pensil Kayu 2B (Lusin)", kategori: "Alat Tulis", stok: 18, minStok: 6, harga: 28000, gambar: "Gambar/pensil.png" },
    { id: 5, sku: "ATK-005", nama: "Highlighter Stabilo Neon", kategori: "Alat Tulis", stok: 4, minStok: 8, harga: 14500, gambar: "Gambar/stabilo.png" },
    { id: 6, sku: "ATK-006", nama: "Spidol Whiteboard Warna (Set)", kategori: "Alat Tulis", stok: 12, minStok: 5, harga: 42000, gambar: "Gambar/boardmaker warna.png" },
    { id: 7, sku: "ATK-007", nama: "Stapler HD-10 Besi", kategori: "Perekat & Klip", stok: 14, minStok: 5, harga: 22000, gambar: "Gambar/straples.png" },
    { id: 8, sku: "ATK-008", nama: "Isi Staples No. 10 (Box)", kategori: "Perekat & Klip", stok: 3, minStok: 10, harga: 18000, gambar: "Gambar/isi straples.png" },
    { id: 9, sku: "ATK-009", nama: "Gunting Kantor Stainless 8 Inch", kategori: "Peralatan Meja", stok: 11, minStok: 4, harga: 19500, gambar: "Gambar/gunting.png" },
    { id: 10, sku: "ATK-010", nama: "Lem Kertas Stick 25gr", kategori: "Perekat & Klip", stok: 20, minStok: 6, harga: 9000, gambar: "Gambar/lem.png" },
    { id: 11, sku: "ATK-011", nama: "Selotip Bening 24mm", kategori: "Perekat & Klip", stok: 16, minStok: 6, harga: 11000, gambar: "Gambar/selotip.png" },
    { id: 12, sku: "ATK-012", nama: "Correction Tape / Tip-X Roll", kategori: "Alat Tulis", stok: 6, minStok: 8, harga: 12500, gambar: "Gambar/tipx.png" },
    { id: 13, sku: "ATK-013", nama: "Map Snelhecter Warna (Pack)", kategori: "Arsip & Map", stok: 15, minStok: 5, harga: 35000, gambar: "Gambar/map warna.png" },
    { id: 14, sku: "ATK-014", nama: "Ordner Arsip Besar F4", kategori: "Arsip & Map", stok: 9, minStok: 4, harga: 32000, gambar: "Gambar/map besar.png" },
    { id: 15, sku: "ATK-015", nama: "Binder Clip Hitam 32mm (Box)", kategori: "Perekat & Klip", stok: 22, minStok: 6, harga: 15000, gambar: "Gambar/penjepit.png" },
    { id: 16, sku: "ATK-016", nama: "Buku Agenda Hardcover A5", kategori: "Kertas & Media", stok: 14, minStok: 5, harga: 38000, gambar: "Gambar/buku.png" }
  ];

  const SEED_LOGS = [
    { id: 1, time: "09:15", sku: "ATK-001", nama: "Kertas HVS A4 80gsm (Rim)", delta: 10, after: 32 },
    { id: 2, time: "10:40", sku: "ATK-005", nama: "Highlighter Stabilo Neon", delta: -4, after: 4 },
    { id: 3, time: "11:20", sku: "ATK-008", nama: "Isi Staples No. 10 (Box)", delta: -5, after: 3 }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { items: structuredClone(SEED_ITEMS), logs: structuredClone(SEED_LOGS) };
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.items)) return { items: structuredClone(SEED_ITEMS), logs: structuredClone(SEED_LOGS) };
      return parsed;
    } catch {
      return { items: structuredClone(SEED_ITEMS), logs: structuredClone(SEED_LOGS) };
    }
  }

  let state = loadState();
  let reorderOnly = false;
  let pendingDeleteId = null;

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function formatRupiah(n) {
    return "Rp " + Math.round(n).toLocaleString("id-ID");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.hidden = true;
    }, 2500);
  }

  function populateImageOptions() {
    const sel = document.getElementById("inputGambar");
    sel.innerHTML = IMAGE_OPTIONS.map((path) => {
      const label = path.replace("Gambar/", "");
      return `<option value="${escapeHtml(path)}">${escapeHtml(label)}</option>`;
    }).join("");
  }

  function populateCategoryFilter() {
    const sel = document.getElementById("categoryFilter");
    const current = sel.value;
    const cats = [...new Set(state.items.map((i) => i.kategori))].sort();
    sel.innerHTML = `<option value="all">Semua Kategori</option>` + cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    if (cats.includes(current)) sel.value = current;
  }

  function renderKPIs() {
    const totalSkus = state.items.length;
    const totalUnits = state.items.reduce((s, i) => s + i.stok, 0);
    const lowItems = state.items.filter((i) => i.stok <= i.minStok);
    const totalValuation = state.items.reduce((s, i) => s + i.stok * i.harga, 0);
    const catCount = new Set(state.items.map((i) => i.kategori)).size;

    document.getElementById("kpiSkus").textContent = totalSkus;
    document.getElementById("kpiCategoriesMeta").textContent = `${catCount} kategori aktif`;
    document.getElementById("kpiUnits").textContent = totalUnits.toLocaleString("id-ID");
    document.getElementById("kpiLowStock").textContent = lowItems.length;
    document.getElementById("kpiValuation").textContent = formatRupiah(totalValuation);
    document.getElementById("kpiAlertCard").classList.toggle("has-alert", lowItems.length > 0);
    document.getElementById("btnReorderFilter").textContent = `Perlu Reorder (${lowItems.length})`;
  }

  function renderValuationChart() {
    const totals = {};
    state.items.forEach((item) => {
      totals[item.kategori] = (totals[item.kategori] || 0) + item.stok * item.harga;
    });

    const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    const maxVal = Math.max(100000, ...entries.map((e) => e[1]));
    const W = 560;
    const rowH = 34;
    const padT = 10;
    const H = Math.max(120, padT + entries.length * rowH + 12);
    const labelW = 130;
    const barMaxW = W - labelW - 115;

    const rowsSvg = entries
      .map(([cat, val], idx) => {
        const y = padT + idx * rowH;
        const barW = Math.max(4, (val / maxVal) * barMaxW);
        return `
          <text x="0" y="${y + 17}" font-size="11.5" font-weight="600" fill="#334155">${escapeHtml(cat)}</text>
          <rect x="${labelW}" y="${y + 4}" width="${barMaxW}" height="18" rx="4" fill="#f1f5f9" />
          <rect x="${labelW}" y="${y + 4}" width="${barW.toFixed(1)}" height="18" rx="4" fill="#0f766e" />
          <text x="${labelW + barMaxW + 10}" y="${y + 17}" font-size="11" font-family="monospace" fill="#0f172a">${formatRupiah(val)}</text>
        `;
      })
      .join("");

    document.getElementById("valuationChart").innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik valuasi aset per kategori">${rowsSvg}</svg>
    `;
  }

  function renderLedger() {
    const listEl = document.getElementById("ledgerList");
    if (state.logs.length === 0) {
      listEl.innerHTML = `<div style="color:#64748b;font-size:12px;padding:12px 0;">Belum ada mutasi stok tercatat. Klik + atau - pada tabel untuk mencatat mutasi.</div>`;
      return;
    }

    listEl.innerHTML = state.logs
      .slice(0, 20)
      .map((log) => {
        const isIn = log.delta > 0;
        const deltaStr = isIn ? `+${log.delta}` : `${log.delta}`;
        return `
          <div class="ledger-item">
            <div>
              <div class="ledger-title">${escapeHtml(log.nama)}</div>
              <div class="ledger-time">${escapeHtml(log.sku)} · ${escapeHtml(log.time)} · Sisa ${log.after}</div>
            </div>
            <span class="ledger-delta ${isIn ? "delta-in" : "delta-out"}">${deltaStr}</span>
          </div>
        `;
      })
      .join("");
  }

  function renderTable() {
    const q = document.getElementById("searchInput").value.trim().toLowerCase();
    const cat = document.getElementById("categoryFilter").value;

    const filtered = state.items.filter((item) => {
      if (reorderOnly && item.stok > item.minStok) return false;
      if (cat !== "all" && item.kategori !== cat) return false;
      if (!q) return true;
      return (
        item.nama.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.kategori.toLowerCase().includes(q)
      );
    });

    const tbody = document.getElementById("inventoryBody");
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#64748b;padding:28px;">Tidak ada item inventaris yang cocok dengan filter saat ini.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map((item) => {
        const valuation = item.stok * item.harga;
        let statusHtml = `<span class="stock-badge badge-ok">Aman</span>`;
        if (item.stok === 0) {
          statusHtml = `<span class="stock-badge badge-empty">Habis</span>`;
        } else if (item.stok <= item.minStok) {
          statusHtml = `<span class="stock-badge badge-low">Reorder</span>`;
        }

        const imgSrc = encodeURI(item.gambar || "Gambar/buku.png");

        return `
          <tr>
            <td>
              <div class="prod-cell">
                <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.nama)}" class="prod-thumb">
                <div>
                  <div><strong>${escapeHtml(item.nama)}</strong></div>
                  <div class="sku-code">${escapeHtml(item.sku)}</div>
                </div>
              </div>
            </td>
            <td>${escapeHtml(item.kategori)}</td>
            <td>
              <div class="stock-stepper">
                <button type="button" class="step-btn" data-step="-1" data-id="${item.id}" ${item.stok <= 0 ? "disabled" : ""} aria-label="Kurangi stok ${escapeHtml(item.nama)}">-</button>
                <span class="stock-qty">${item.stok}</span>
                <button type="button" class="step-btn" data-step="1" data-id="${item.id}" aria-label="Tambah stok ${escapeHtml(item.nama)}">+</button>
                ${statusHtml}
              </div>
            </td>
            <td class="mono">${item.minStok}</td>
            <td class="mono">${formatRupiah(item.harga)}</td>
            <td class="mono"><strong>${formatRupiah(valuation)}</strong></td>
            <td class="text-right">
              <div class="row-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-edit="${item.id}">Edit</button>
                <button type="button" class="btn btn-danger-soft btn-sm" data-delete="${item.id}">Hapus</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderAll() {
    populateCategoryFilter();
    renderKPIs();
    renderValuationChart();
    renderLedger();
    renderTable();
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
      delta,
      after: next
    });

    saveState();
    renderAll();
  }

  function openSkuModal(item = null) {
    document.getElementById("skuModalTitle").textContent = item ? "Edit SKU Inventaris" : "Tambah SKU Baru";
    document.getElementById("skuEditId").value = item ? String(item.id) : "";
    document.getElementById("inputSku").value = item ? item.sku : `ATK-${String(state.items.length + 1).padStart(3, "0")}`;
    document.getElementById("inputKategori").value = item ? item.kategori : "Kertas & Media";
    document.getElementById("inputNama").value = item ? item.nama : "";
    document.getElementById("inputStok").value = item ? item.stok : 10;
    document.getElementById("inputMinStok").value = item ? item.minStok : 5;
    document.getElementById("inputHarga").value = item ? item.harga : 25000;
    document.getElementById("inputGambar").value = item && IMAGE_OPTIONS.includes(item.gambar) ? item.gambar : IMAGE_OPTIONS[0];
    document.getElementById("skuModal").hidden = false;
  }

  function closeSkuModal() {
    document.getElementById("skuModal").hidden = true;
  }

  function exportCsv() {
    const headers = ["SKU", "Nama Produk", "Kategori", "Stok", "Min Stok", "Harga Satuan (Rp)", "Valuasi Total (Rp)"];
    const rows = state.items.map((i) => [i.sku, i.nama, i.kategori, i.stok, i.minStok, i.harga, i.stok * i.harga]);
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

  // Events
  document.getElementById("searchInput").addEventListener("input", renderTable);
  document.getElementById("categoryFilter").addEventListener("change", renderTable);

  document.getElementById("btnReorderFilter").addEventListener("click", (e) => {
    reorderOnly = !reorderOnly;
    e.currentTarget.classList.toggle("active", reorderOnly);
    e.currentTarget.setAttribute("aria-pressed", String(reorderOnly));
    renderTable();
  });

  document.getElementById("inventoryBody").addEventListener("click", (e) => {
    const stepBtn = e.target.closest("[data-step]");
    if (stepBtn) {
      adjustStock(Number(stepBtn.dataset.id), Number(stepBtn.dataset.step));
      return;
    }

    const editBtn = e.target.closest("[data-edit]");
    if (editBtn) {
      const target = state.items.find((i) => i.id === Number(editBtn.dataset.edit));
      if (target) openSkuModal(target);
      return;
    }

    const delBtn = e.target.closest("[data-delete]");
    if (delBtn) {
      const target = state.items.find((i) => i.id === Number(delBtn.dataset.delete));
      if (!target) return;
      pendingDeleteId = target.id;
      document.getElementById("deleteTargetName").textContent = `${target.nama} (${target.sku})`;
      document.getElementById("deleteModal").hidden = false;
    }
  });

  document.getElementById("btnAddSku").addEventListener("click", () => openSkuModal(null));
  document.getElementById("btnCloseSkuModal").addEventListener("click", closeSkuModal);
  document.getElementById("btnCancelSkuModal").addEventListener("click", closeSkuModal);

  document.getElementById("skuForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("skuEditId").value;
    const payload = {
      sku: document.getElementById("inputSku").value.trim().toUpperCase(),
      kategori: document.getElementById("inputKategori").value,
      nama: document.getElementById("inputNama").value.trim(),
      stok: Math.max(0, Number(document.getElementById("inputStok").value) || 0),
      minStok: Math.max(1, Number(document.getElementById("inputMinStok").value) || 1),
      harga: Math.max(0, Number(document.getElementById("inputHarga").value) || 0),
      gambar: document.getElementById("inputGambar").value
    };

    if (editId) {
      const idx = state.items.findIndex((i) => i.id === Number(editId));
      if (idx !== -1) state.items[idx] = { ...state.items[idx], ...payload };
      showToast(`SKU ${payload.sku} berhasil diperbarui.`);
    } else {
      const nextId = state.items.reduce((m, i) => Math.max(m, i.id), 0) + 1;
      state.items.unshift({ id: nextId, ...payload });
      showToast(`SKU ${payload.sku} ditambahkan.`);
    }

    saveState();
    closeSkuModal();
    renderAll();
  });

  function closeDeleteModal() {
    pendingDeleteId = null;
    document.getElementById("deleteModal").hidden = true;
  }

  document.getElementById("btnCloseDelete").addEventListener("click", closeDeleteModal);
  document.getElementById("btnCancelDelete").addEventListener("click", closeDeleteModal);
  document.getElementById("btnConfirmDelete").addEventListener("click", () => {
    if (pendingDeleteId !== null) {
      state.items = state.items.filter((i) => i.id !== pendingDeleteId);
      saveState();
      showToast("SKU dihapus dari inventaris.");
      renderAll();
    }
    closeDeleteModal();
  });

  document.getElementById("btnClearLog").addEventListener("click", () => {
    state.logs = [];
    saveState();
    renderLedger();
  });

  document.getElementById("btnResetDemo").addEventListener("click", () => {
    state = { items: structuredClone(SEED_ITEMS), logs: structuredClone(SEED_LOGS) };
    reorderOnly = false;
    document.getElementById("btnReorderFilter").classList.remove("active");
    document.getElementById("searchInput").value = "";
    document.getElementById("categoryFilter").value = "all";
    saveState();
    renderAll();
    showToast("Data inventaris dikembalikan ke seed awal.");
  });

  document.getElementById("btnExportCsv").addEventListener("click", exportCsv);

  populateImageOptions();
  renderAll();
})();
