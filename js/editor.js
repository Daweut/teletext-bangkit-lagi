/* editor.js — Editor Halaman — Teletext Bangkit Lagi
   -------------------------------------------------------
   Tanggung jawab (spesifikasi page-editor E1–E10):
     E1  Mode toggle: viewer ↔ editor
     E2  Form: nomor, judul, up-to-20 baris (teks + warna)
     E3  Palet karakter blok → insert di cursor
     E4  Pratinjau langsung via renderPage()
     E5  Validasi + simpan ke localStorage
     E6  Halaman tersimpan langsung bisa diakses di viewer
     E7  Daftar "Halaman Tersimpan" + edit ulang
     E8  Ekspor JSON → teletext-pages.json
     E9  Impor JSON (validasi + merge)
     E10 Perlindungan halaman bawaan

   Ketergantungan (harus sudah dimuat sebelum editor.js):
     pages.js  → BUILTIN_PAGES (Map), buildNotFoundPage()
     app.js    → renderPage(), loadPage(), STORAGE_KEY
   ------------------------------------------------------- */

"use strict";

/* ============================================================
   KONSTANTA
   ============================================================ */
var ED_MAX_LINES   = 20;
var ED_COLORS      = ["white", "red", "green", "yellow", "blue", "magenta", "cyan"];
var ED_COLOR_HEX   = {
  white:   "#ffffff",
  red:     "#ff2020",
  green:   "#00e000",
  yellow:  "#ffff00",
  blue:    "#4080ff",
  magenta: "#ff40ff",
  cyan:    "#00ffff"
};
var ED_PALETTE_CHARS = ["\u2588", "\u2580", "\u2584", "\u258C", "\u2590",
                        "\u2591", "\u2592", "\u2593", "\u00b7", "\u25CF",
                        "\u25A0", "\u2500", "\u2502", "\u250C", "\u2510",
                        "\u2514", "\u2518", "\u253C", "\u2550", "\u2551"];
/* teletext viewer storage key (must match STORAGE_KEY in app.js) */
var ED_STORAGE_KEY = "teletext_bangkit_pages";

/* ============================================================
   STATE
   ============================================================ */
var edState = {
  activeLine: -1,   // index of last-focused line input (for palette insert)
  lineCount:  1     // current number of line editors shown
};

/* ============================================================
   DOM REFERENCES (resolved after DOMContentLoaded)
   ============================================================ */
var edViewer, edSection;
var edOpenBtn, edCloseBtn;
var edPageNumInput, edTitleInput;
var edPageNumError, edBuiltinWarning, edTitleError;
var edLineList, edAddLineBtn;
var edPalette;
var edSaveBtn, edExportBtn, edImportFile, edNewBtn;
var edSaveConfirm, edTransferStatus;
var edMyPagesList;
var edPreviewScreen, edPreviewFastext;

/* ============================================================
   INIT
   ============================================================ */
function editorInit() {
  edViewer        = document.getElementById("viewer");
  edSection       = document.getElementById("editor");
  edOpenBtn       = document.getElementById("openEditorBtn");
  edCloseBtn      = document.getElementById("closeEditorBtn");
  edPageNumInput  = document.getElementById("edPageNum");
  edTitleInput    = document.getElementById("edPageTitle");
  edPageNumError  = document.getElementById("edPageNumError");
  edBuiltinWarning= document.getElementById("edBuiltinWarning");
  edTitleError    = document.getElementById("edTitleError");
  edLineList      = document.getElementById("edLineList");
  edAddLineBtn    = document.getElementById("edAddLine");
  edPalette       = document.getElementById("edPalette");
  edSaveBtn       = document.getElementById("edSaveBtn");
  edExportBtn     = document.getElementById("edExportBtn");
  edImportFile    = document.getElementById("edImportFile");
  edNewBtn        = document.getElementById("edNewBtn");
  edSaveConfirm   = document.getElementById("edSaveConfirm");
  edTransferStatus= document.getElementById("edTransferStatus");
  edMyPagesList   = document.getElementById("edMyPages");
  edPreviewScreen = document.getElementById("edPreviewScreen");
  edPreviewFastext= document.getElementById("edPreviewFastext");

  /* E1 — mode toggle */
  edOpenBtn.addEventListener("click", edOpenEditor);
  edCloseBtn.addEventListener("click", edCloseEditor);

  /* E3 — palette */
  edBuildPalette();

  /* E2 — initial line list (1 line) */
  edBuildLineList(1);

  /* form live-update */
  edPageNumInput.addEventListener("input", edOnFormChange);
  edTitleInput.addEventListener("input", edOnFormChange);

  /* add line button */
  edAddLineBtn.addEventListener("click", edAddLine);

  /* action buttons */
  edSaveBtn.addEventListener("click", edSave);
  edExportBtn.addEventListener("click", edExport);
  edImportFile.addEventListener("change", edImport);
  edNewBtn.addEventListener("click", edNewPage);

  /* initial preview */
  edUpdatePreview();
}

/* ============================================================
   E1 — MODE TOGGLE
   ============================================================ */
function edOpenEditor() {
  edViewer.hidden  = true;
  edSection.hidden = false;
  document.body.classList.add("editor-open");
  edRefreshMyPages();
  edUpdatePreview();
}

function edCloseEditor() {
  edSection.hidden = true;
  edViewer.hidden  = false;
  document.body.classList.remove("editor-open");
}

/* ============================================================
   E3 — BLOCK-CHARACTER PALETTE
   ============================================================ */
function edBuildPalette() {
  edPalette.innerHTML = "";
  ED_PALETTE_CHARS.forEach(function (ch) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ed-palette-btn";
    btn.textContent = ch;
    btn.setAttribute("aria-label", "Sisipkan karakter " + ch);
    btn.addEventListener("click", function () { edInsertChar(ch); });
    edPalette.appendChild(btn);
  });
}

/** Insert a character at the cursor position of the active line input. */
function edInsertChar(ch) {
  if (edState.activeLine < 0) return;
  var input = edLineList.querySelector(
    ".ed-line-row[data-line-index='" + edState.activeLine + "'] .ed-line-text"
  );
  if (!input) return;

  var start = input.selectionStart;
  var end   = input.selectionEnd;
  var val   = input.value;
  input.value = val.substring(0, start) + ch + val.substring(end);
  /* restore cursor after inserted char */
  input.selectionStart = input.selectionEnd = start + ch.length;
  input.focus();
  edOnFormChange();
}

/* ============================================================
   E2 — LINE EDITORS
   ============================================================ */

/** (Re)build the line list to exactly `count` rows. */
function edBuildLineList(count) {
  /* preserve existing values before rebuilding */
  var existing = edGetLineData();
  edLineList.innerHTML = "";
  edState.lineCount = count;
  for (var i = 0; i < count; i++) {
    var saved = existing[i] || { text: "", color: "white" };
    edLineList.appendChild(edBuildLineRow(i, saved.text, saved.color));
  }
  edUpdateAddLineBtn();
}

/** Build a single line editor row. */
function edBuildLineRow(index, text, color) {
  color = color || "white";

  var row = document.createElement("div");
  row.className = "ed-line-row";
  row.dataset.lineIndex = index;

  /* line number label */
  var numLabel = document.createElement("span");
  numLabel.className = "ed-line-num";
  numLabel.textContent = String(index + 1).padStart(2, "0");

  /* text input */
  var textInput = document.createElement("input");
  textInput.type = "text";
  textInput.className = "ed-line-text";
  textInput.maxLength = 40;
  textInput.value = text;
  textInput.setAttribute("aria-label", "Teks baris " + (index + 1));
  textInput.addEventListener("focus", function () {
    edState.activeLine = index;
  });
  textInput.addEventListener("input", edOnFormChange);

  /* color selector: row of swatch radio buttons */
  var colorGroup = document.createElement("div");
  colorGroup.className = "ed-color-group";
  colorGroup.setAttribute("role", "radiogroup");
  colorGroup.setAttribute("aria-label", "Warna baris " + (index + 1));

  ED_COLORS.forEach(function (c) {
    var label = document.createElement("label");
    label.className = "ed-color-swatch" + (c === color ? " selected" : "");
    label.style.background = ED_COLOR_HEX[c];
    label.setAttribute("title", c);

    var radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "line-color-" + index;
    radio.value = c;
    radio.checked = (c === color);
    radio.className = "ed-color-radio";
    radio.setAttribute("aria-label", c);
    radio.addEventListener("change", function () {
      /* update swatch selection highlight */
      colorGroup.querySelectorAll(".ed-color-swatch").forEach(function (sw) {
        sw.classList.remove("selected");
      });
      label.classList.add("selected");
      edOnFormChange();
    });

    label.appendChild(radio);
    colorGroup.appendChild(label);
  });

  /* remove button */
  var removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "ed-line-remove";
  removeBtn.textContent = "✕";
  removeBtn.setAttribute("aria-label", "Hapus baris " + (index + 1));
  removeBtn.addEventListener("click", function () {
    edRemoveLine(index);
  });

  row.appendChild(numLabel);
  row.appendChild(textInput);
  row.appendChild(colorGroup);
  row.appendChild(removeBtn);
  return row;
}

/** Add a new line (up to ED_MAX_LINES). */
function edAddLine() {
  if (edState.lineCount >= ED_MAX_LINES) return;
  edState.lineCount++;
  var existing = edGetLineData(); /* read before rebuild */
  edLineList.appendChild(edBuildLineRow(edState.lineCount - 1, "", "white"));
  edUpdateAddLineBtn();
  edOnFormChange();
}

/** Remove the line at `index`, rebuild remaining with updated indices. */
function edRemoveLine(index) {
  if (edState.lineCount <= 1) return; /* keep at least 1 */
  var data = edGetLineData();
  data.splice(index, 1);
  edState.lineCount = data.length;
  /* reset activeLine if it pointed to removed row */
  if (edState.activeLine >= edState.lineCount) {
    edState.activeLine = edState.lineCount - 1;
  }
  edBuildLineListFromData(data);
  edUpdateAddLineBtn();
  edOnFormChange();
}

/** Rebuild line list from an explicit data array (used after remove). */
function edBuildLineListFromData(dataArr) {
  edLineList.innerHTML = "";
  dataArr.forEach(function (item, i) {
    edLineList.appendChild(edBuildLineRow(i, item.text, item.color));
  });
  edState.lineCount = dataArr.length;
}

/** Hide/show the Add Line button when at max. */
function edUpdateAddLineBtn() {
  edAddLineBtn.disabled = (edState.lineCount >= ED_MAX_LINES);
}

/* ============================================================
   FORM → DATA SERIALIZATION
   ============================================================ */

/** Read all line rows from the DOM → array of {text, color}. */
function edGetLineData() {
  var rows = edLineList.querySelectorAll(".ed-line-row");
  var result = [];
  rows.forEach(function (row) {
    var textInput  = row.querySelector(".ed-line-text");
    var colorRadio = row.querySelector(".ed-color-radio:checked");
    result.push({
      text:  textInput  ? textInput.value  : "",
      color: colorRadio ? colorRadio.value : "white"
    });
  });
  return result;
}

/** Serialize the current form into a page object. */
function edSerializePage() {
  var num   = parseInt(edPageNumInput.value, 10);
  var title = edTitleInput.value.trim();
  var lineData = edGetLineData();

  /* Build lines array: each editor line → single-segment Line */
  var lines = lineData.map(function (ld) {
    if (!ld.text) return [];
    return [{ text: ld.text, color: ld.color }];
  });

  return {
    number: isNaN(num) ? 0 : num,
    title:  title || "HALAMAN BARU",
    lines:  lines
  };
}

/* ============================================================
   E4 — LIVE PREVIEW
   ============================================================ */

/** Render a preview of the current form state into #edPreviewScreen. */
function edUpdatePreview() {
  var page = edSerializePage();
  edRenderPreview(page);
}

/**
 * Render `page` into the preview panel WITHOUT the reveal animation
 * and WITHOUT touching the main viewer's #teletextScreen.
 * Re-uses the renderer helpers from app.js directly.
 */
function edRenderPreview(page) {
  if (!edPreviewScreen) return;

  /* Fallback safe number for preview header */
  var safePage = Object.assign({}, page);
  if (!safePage.number || isNaN(safePage.number)) safePage.number = 0;
  if (!safePage.title)  safePage.title = "";
  if (!safePage.lines)  safePage.lines = [];

  edPreviewScreen.innerHTML = "";

  /* header row */
  edPreviewScreen.appendChild(edBuildPreviewHeader(safePage));

  /* content rows — always 22, all revealed (no animation) */
  var CONTENT_ROWS = 22;
  for (var i = 0; i < CONTENT_ROWS; i++) {
    var lineData = safePage.lines[i] || [];
    var rowEl = edBuildPreviewContentRow(lineData);
    edPreviewScreen.appendChild(rowEl);
  }

  /* fastext footer row */
  edPreviewScreen.appendChild(edBuildPreviewFastextRow(safePage.fastext));
}

function edBuildPreviewHeader(page) {
  var row = document.createElement("div");
  row.className = "tt-row tt-row-header";

  var pageNoEl = document.createElement("span");
  pageNoEl.className = "header-pageno";
  pageNoEl.textContent = "P" + String(page.number || "???").padStart(3, "0");

  var titleEl = document.createElement("span");
  titleEl.className = "header-title";
  titleEl.textContent = "TELETEXT BANGKIT";

  var clockEl = document.createElement("span");
  clockEl.className = "header-clock";
  clockEl.textContent = getClockString();

  row.appendChild(pageNoEl);
  row.appendChild(titleEl);
  row.appendChild(clockEl);
  return row;
}

function edBuildPreviewContentRow(lineData) {
  var GRID_COLS = 40;
  var row = document.createElement("div");
  /* add 'revealed' so rows are visible (no animation in preview) */
  row.className = "tt-row tt-row-content revealed";

  var charPos = 0;
  if (lineData && lineData.length) {
    lineData.forEach(function (s) {
      var avail = GRID_COLS - charPos;
      if (avail <= 0) return;
      var segText = (s.text || "").substring(0, avail);
      var span = document.createElement("span");
      span.className = "fg-" + (s.color || "white") + (s.flash ? " flash" : "");
      span.textContent = segText;
      row.appendChild(span);
      charPos += segText.length;
    });
  }

  if (charPos < GRID_COLS) {
    var pad = document.createElement("span");
    pad.className = "fg-white";
    pad.textContent = " ".repeat(GRID_COLS - charPos);
    row.appendChild(pad);
  }

  return row;
}

function edBuildPreviewFastextRow(fastext) {
  fastext = fastext || {};
  var row = document.createElement("div");
  row.className = "tt-row tt-row-content tt-row-fastext-footer revealed";

  var colors = [
    { key: "red",    abbr: "MER", cls: "fg-red"    },
    { key: "green",  abbr: "HIJ", cls: "fg-green"  },
    { key: "yellow", abbr: "KNG", cls: "fg-yellow" },
    { key: "blue",   abbr: "BIR", cls: "fg-blue"   }
  ];
  colors.forEach(function (c) {
    var span = document.createElement("span");
    var target = fastext[c.key];
    if (target != null) {
      span.className = c.cls;
      span.textContent = " " + c.abbr + ":" + String(target).padStart(3, "0") + "  ";
    } else {
      span.className = "fg-white";
      span.textContent = "          ";
    }
    row.appendChild(span);
  });
  return row;
}

/** Called on every form input change → update preview + validate on-the-fly. */
function edOnFormChange() {
  edUpdatePreview();
  edValidatePageNum(false);   /* soft validate (show warning but not hard error) */
}

/* ============================================================
   E5 — VALIDATION
   ============================================================ */

/**
 * Validate page number.
 * @param {boolean} hard — if true, show the "not saved" error; if false, only warn.
 * @returns {boolean} true if valid and not built-in
 */
function edValidatePageNum(hard) {
  var val = edPageNumInput.value.trim();
  var num = parseInt(val, 10);

  edPageNumError.textContent   = "";
  edBuiltinWarning.textContent = "";

  if (val === "" || isNaN(num) || num < 100 || num > 899) {
    if (hard) edPageNumError.textContent = "⚠ Nomor halaman harus antara 100 dan 899.";
    return false;
  }

  if (typeof BUILTIN_PAGES !== "undefined" && BUILTIN_PAGES.has(num)) {
    edBuiltinWarning.textContent =
      "⛔ Nomor " + num + " adalah halaman bawaan dan tidak dapat ditimpa.";
    return false;
  }

  return true;
}

function edValidateTitle(hard) {
  var title = edTitleInput.value.trim();
  edTitleError.textContent = "";
  if (!title) {
    if (hard) edTitleError.textContent = "⚠ Judul halaman tidak boleh kosong.";
    return false;
  }
  return true;
}

/* ============================================================
   E5 / E6 — SAVE TO LOCALSTORAGE
   ============================================================ */
function edSave() {
  /* clear previous confirmation */
  edSaveConfirm.hidden = true;
  edSaveConfirm.innerHTML = "";

  var numOk   = edValidatePageNum(true);
  var titleOk = edValidateTitle(true);
  if (!numOk || !titleOk) return;

  var num  = parseInt(edPageNumInput.value, 10);
  var page = edSerializePage();

  /* Check if overwriting an existing USER page (not built-in) */
  var existing = edLoadUserPages();
  if (existing[num]) {
    var confirmed = window.confirm(
      "Halaman " + num + " sudah tersimpan.\nTimpa dengan versi baru?"
    );
    if (!confirmed) return;
  }

  /* Write to localStorage */
  existing[num] = page;
  edSaveUserPages(existing);

  /* Confirmation + shareable link (E7) */
  var origin = window.location.origin && window.location.origin !== "null"
    ? window.location.origin
    : "";
  var shareURL = origin + window.location.pathname + "?p=" + num;
  edSaveConfirm.hidden = false;
  edSaveConfirm.innerHTML =
    "✅ Halaman <strong class='fg-yellow'>" + num + "</strong> tersimpan!<br>" +
    "Tautan: <a class='ed-share-link' href='" + shareURL + "' target='_blank'>" +
    shareURL + "</a>";

  /* Refresh "My Pages" list */
  edRefreshMyPages();
}

/* ============================================================
   E7 — MY PAGES LIST
   ============================================================ */
function edRefreshMyPages() {
  edMyPagesList.innerHTML = "";
  var store = edLoadUserPages();
  var nums  = Object.keys(store).map(Number).sort(function (a, b) { return a - b; });

  if (nums.length === 0) {
    var empty = document.createElement("span");
    empty.className = "ed-mypages-empty";
    empty.textContent = "(belum ada halaman tersimpan)";
    edMyPagesList.appendChild(empty);
    return;
  }

  nums.forEach(function (n) {
    var page = store[n];
    var row  = document.createElement("div");
    row.className = "ed-mypages-row";

    var info = document.createElement("span");
    info.className = "ed-mypages-info";
    info.textContent = n + " — " + (page.title || "?");

    var editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "editor-btn ed-mypages-edit";
    editBtn.textContent = "✏ EDIT";
    editBtn.addEventListener("click", function () { edLoadIntoForm(page); });

    var viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "editor-btn ed-mypages-view";
    viewBtn.textContent = "▶ LIHAT";
    viewBtn.addEventListener("click", function () {
      edCloseEditor();
      loadPage(n);
    });

    var delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "editor-btn ed-mypages-del";
    delBtn.textContent = "✕ HAPUS";
    delBtn.addEventListener("click", function () {
      if (window.confirm("Hapus halaman " + n + " (" + (page.title || "") + ")?")) {
        var s = edLoadUserPages();
        delete s[n];
        edSaveUserPages(s);
        edRefreshMyPages();
      }
    });

    row.appendChild(info);
    row.appendChild(editBtn);
    row.appendChild(viewBtn);
    row.appendChild(delBtn);
    edMyPagesList.appendChild(row);
  });
}

/** Load a saved page object back into the editor form. */
function edLoadIntoForm(page) {
  edPageNumInput.value = page.number || "";
  edTitleInput.value   = page.title  || "";

  /* flatten lines: each Line (array of segments) → single text + color
     (editor stores per-line single color; take first segment's color) */
  var lineData = (page.lines || []).map(function (line) {
    if (!line || line.length === 0) return { text: "", color: "white" };
    var text  = line.map(function (s) { return s.text || ""; }).join("");
    var color = line[0].color || "white";
    return { text: text, color: color };
  });

  /* ensure at least 1 line */
  if (lineData.length === 0) lineData = [{ text: "", color: "white" }];

  edBuildLineListFromData(lineData);
  edUpdateAddLineBtn();
  edClearMessages();
  edUpdatePreview();

  /* scroll to top of form */
  edPageNumInput.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Reset form to a blank new page. */
function edNewPage() {
  edPageNumInput.value = "";
  edTitleInput.value   = "";
  edBuildLineList(1);
  edClearMessages();
  edUpdatePreview();
  edState.activeLine = -1;
}

function edClearMessages() {
  edPageNumError.textContent    = "";
  edBuiltinWarning.textContent  = "";
  edTitleError.textContent      = "";
  edSaveConfirm.hidden          = true;
  edSaveConfirm.innerHTML       = "";
  edTransferStatus.textContent  = "";
}

/* ============================================================
   E8 — JSON EXPORT
   ============================================================ */
function edExport() {
  var store  = edLoadUserPages();
  var pages  = Object.values(store);

  if (pages.length === 0) {
    edShowTransferStatus("⚠ Tidak ada halaman tersimpan untuk diekspor.", "warning");
    return;
  }

  var json = JSON.stringify(pages, null, 2);
  var blob = new Blob([json], { type: "application/json" });
  var url  = URL.createObjectURL(blob);
  var a    = document.createElement("a");
  a.href     = url;
  a.download = "teletext-pages.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  edShowTransferStatus("✅ Diekspor " + pages.length + " halaman ke teletext-pages.json.", "ok");
}

/* ============================================================
   E9 — JSON IMPORT
   ============================================================ */
function edImport(evt) {
  var file = evt.target.files && evt.target.files[0];
  if (!file) return;

  var reader = new FileReader();
  reader.onload = function (e) {
    var raw = e.target.result;
    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      edShowTransferStatus("❌ File JSON tidak valid: " + err.message, "error");
      edImportFile.value = "";
      return;
    }

    /* Accept either an array of pages or a {number: page} map */
    var pagesArr;
    if (Array.isArray(parsed)) {
      pagesArr = parsed;
    } else if (parsed && typeof parsed === "object") {
      pagesArr = Object.values(parsed);
    } else {
      edShowTransferStatus("❌ Format file tidak dikenali. Harus berupa array halaman.", "error");
      edImportFile.value = "";
      return;
    }

    /* Validate & merge */
    var imported  = 0;
    var skipped   = 0;
    var skipMsgs  = [];
    var store     = edLoadUserPages();

    pagesArr.forEach(function (p) {
      /* structural validation */
      if (!p || typeof p !== "object") { skipped++; return; }
      var n = parseInt(p.number, 10);
      if (isNaN(n) || n < 100 || n > 899) {
        skipMsgs.push("nomor tidak valid: " + JSON.stringify(p.number));
        skipped++;
        return;
      }
      if (!p.title || typeof p.title !== "string") {
        skipMsgs.push("judul kosong di halaman " + n);
        skipped++;
        return;
      }
      if (!Array.isArray(p.lines)) {
        skipMsgs.push("field 'lines' bukan array di halaman " + n);
        skipped++;
        return;
      }

      /* built-in page protection */
      if (typeof BUILTIN_PAGES !== "undefined" && BUILTIN_PAGES.has(n)) {
        skipMsgs.push("halaman " + n + " adalah bawaan, dilewati");
        skipped++;
        return;
      }

      store[n] = { number: n, title: p.title, lines: p.lines };
      imported++;
    });

    if (imported === 0 && pagesArr.length > 0) {
      edShowTransferStatus(
        "❌ Tidak ada halaman yang diimpor. " +
        (skipMsgs.length ? "Alasan: " + skipMsgs.join("; ") : ""),
        "error"
      );
      edImportFile.value = "";
      return;
    }

    edSaveUserPages(store);
    edRefreshMyPages();

    var msg = "✅ Diimpor " + imported + " halaman.";
    if (skipped > 0) msg += " Dilewati " + skipped + ": " + skipMsgs.join("; ") + ".";
    edShowTransferStatus(msg, "ok");
    edImportFile.value = "";
  };

  reader.onerror = function () {
    edShowTransferStatus("❌ Gagal membaca file.", "error");
    edImportFile.value = "";
  };

  reader.readAsText(file);
}

/* ============================================================
   LOCALSTORAGE HELPERS
   ============================================================ */

/** Returns the user-pages map {number: page} from localStorage. */
function edLoadUserPages() {
  try {
    var raw = localStorage.getItem(ED_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) || {};
  } catch (e) {
    return {};
  }
}

/** Persist the user-pages map to localStorage. */
function edSaveUserPages(map) {
  try {
    localStorage.setItem(ED_STORAGE_KEY, JSON.stringify(map));
  } catch (e) {
    edShowTransferStatus("❌ Gagal menyimpan ke localStorage: " + e.message, "error");
  }
}

/* ============================================================
   UI HELPERS
   ============================================================ */
function edShowTransferStatus(msg, type) {
  edTransferStatus.textContent  = msg;
  edTransferStatus.className    = "editor-status editor-status-" + type;
}

/* ============================================================
   START
   ============================================================ */
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", editorInit);
} else {
  editorInit();
}
