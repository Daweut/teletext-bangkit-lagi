/* app.js — Router + Renderer — Teletext Bangkit Lagi
   -------------------------------------------------------
   Tanggung jawab:
     T4  renderPage()  — 40×24 DOM grid, header, Fastext footer
     T4  startClock()  — jam live di header (setInterval)
     T5  reveal()      — efek baris muncul berurutan
     T6  loadPage()    — pencarian halaman, router, pushState
     T7  Keyboard digit 0-9 → inputBuffer → loadPage()
     T8  On-screen keypad
     T9  Tombol Fastext
   ------------------------------------------------------- */

"use strict";

/* ============================================================
   STATE
   ============================================================ */
var currentPage   = null;   // objek halaman yang sedang tampil
var inputBuffer   = "";     // digit yang sedang diketik (0, 1, 2 karakter)
var inputTimer    = null;   // timeout pembatalan input parsial
var revealTimers  = [];     // array setTimeout aktif untuk reveal

/* ============================================================
   KONSTANTA
   ============================================================ */
var GRID_COLS  = 40;
var GRID_ROWS  = 24;    // 1 header + 22 isi + 1 baris fastext footer
var CONTENT_ROWS = 22;  // baris 1–22 (data lines[0]..lines[21])
var STORAGE_KEY = "teletext_bangkit_pages";
var REVEAL_MAX_MS = 1500;

/* ============================================================
   ELEMEN DOM
   ============================================================ */
var screenEl    = document.getElementById("teletextScreen");
var fastextBar  = document.getElementById("fastextBar");
var keypadEl    = document.getElementById("keypad");

/* ============================================================
   T4 — RENDERER
   ============================================================ */

/**
 * renderPage(page) — Renders a page object to the 40×24 DOM grid.
 * Clears previous content, builds header + content rows + fastext footer.
 */
function renderPage(page) {
  screenEl.innerHTML = "";

  /* ---- Baris 0: header ----------------------------------- */
  screenEl.appendChild(buildHeaderRow(page));

  /* ---- Baris 1–22: isi ----------------------------------- */
  var totalLines = CONTENT_ROWS; // selalu 22 baris isi
  for (var i = 0; i < totalLines; i++) {
    var lineData = (page.lines && page.lines[i]) ? page.lines[i] : [{ text: "", color: "white" }];
    var rowEl = buildContentRow(lineData, i);
    screenEl.appendChild(rowEl);
  }

  /* ---- Baris 23: footer fastext data dalam teks halaman -- */
  screenEl.appendChild(buildFastextFooterRow(page.fastext));

  /* ---- Tombol Fastext di bawah layar --------------------- */
  updateFastextButtons(page.fastext);
}

/** Baris header: nomor halaman | TELETEXT BANGKIT | jam */
function buildHeaderRow(page) {
  var row = document.createElement("div");
  row.className = "tt-row tt-row-header";

  var pageNoEl = document.createElement("span");
  pageNoEl.className = "header-pageno";
  pageNoEl.id = "headerPageNo";
  pageNoEl.textContent = "P" + String(page.number).padStart(3, "0");

  var titleEl = document.createElement("span");
  titleEl.className = "header-title";
  titleEl.textContent = "TELETEXT BANGKIT";

  var clockEl = document.createElement("span");
  clockEl.className = "header-clock";
  clockEl.id = "headerClock";
  clockEl.textContent = getClockString();

  row.appendChild(pageNoEl);
  row.appendChild(titleEl);
  row.appendChild(clockEl);
  return row;
}

/** Satu baris isi dari array segmen. Diberi class 'tt-row-content' untuk reveal. */
function buildContentRow(lineData, rowIndex) {
  var row = document.createElement("div");
  row.className = "tt-row tt-row-content";
  row.dataset.row = rowIndex;

  var text = "";
  lineData.forEach(function (s) { text += (s.text || ""); });

  // Pad atau potong ke tepat 40 karakter
  text = text.substring(0, GRID_COLS);
  while (text.length < GRID_COLS) { text += " "; }

  // Render segmen dengan warna & flash
  var charPos = 0;
  lineData.forEach(function (s) {
    var segText = (s.text || "");
    // potong segmen yang melebihi sisa kolom
    var avail = GRID_COLS - charPos;
    if (avail <= 0) return;
    if (segText.length > avail) segText = segText.substring(0, avail);

    var span = document.createElement("span");
    span.className = "fg-" + (s.color || "white") + (s.flash ? " flash" : "");
    span.textContent = segText;
    row.appendChild(span);
    charPos += segText.length;
  });

  // Isi sisa dengan spasi putih
  if (charPos < GRID_COLS) {
    var pad = document.createElement("span");
    pad.className = "fg-white";
    pad.textContent = " ".repeat(GRID_COLS - charPos);
    row.appendChild(pad);
  }

  return row;
}

/** Baris 23: footer teks fastext di dalam layar */
function buildFastextFooterRow(fastext) {
  fastext = fastext || {};
  var row = document.createElement("div");
  row.className = "tt-row tt-row-content tt-row-fastext-footer";

  // Bangun teks footer 40 karakter: [RED:xxx] [GRN:xxx] [YLW:xxx] [BLU:xxx]
  var colors = [
    { key: "red",    abbr: "MER", cls: "fg-red"     },
    { key: "green",  abbr: "HIJ", cls: "fg-green"   },
    { key: "yellow", abbr: "KNG", cls: "fg-yellow"  },
    { key: "blue",   abbr: "BIR", cls: "fg-blue"    },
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

/* ============================================================
   T4 — JAM LIVE
   ============================================================ */

function getClockString() {
  var now = new Date();
  var d = String(now.getDate()).padStart(2, "0");
  var mo = String(now.getMonth() + 1).padStart(2, "0");
  var yr = String(now.getFullYear());
  var h = String(now.getHours()).padStart(2, "0");
  var m = String(now.getMinutes()).padStart(2, "0");
  var s = String(now.getSeconds()).padStart(2, "0");
  return d + "/" + mo + "/" + yr + " " + h + ":" + m + ":" + s;
}

function startClock() {
  function tick() {
    var el = document.getElementById("headerClock");
    if (el) el.textContent = getClockString();
  }
  setInterval(tick, 1000);
}

/* ============================================================
   T9 — UPDATE TOMBOL FASTEXT
   ============================================================ */

function updateFastextButtons(fastext) {
  fastext = fastext || {};
  var buttons = fastextBar.querySelectorAll(".ft-btn");
  buttons.forEach(function (btn) {
    var color = btn.dataset.color;
    var target = fastext[color];
    if (target != null) {
      btn.textContent = String(target);
      btn.disabled = false;
      btn.classList.remove("inactive");
      btn.onclick = function () { handleNavigation(target); };
    } else {
      btn.textContent = "—";
      btn.disabled = true;
      btn.classList.add("inactive");
      btn.onclick = null;
    }
  });
}

/* ============================================================
   T5 — EFEK REVEAL
   ============================================================ */

/**
 * reveal() — sembunyikan semua baris isi, tampilkan berurutan top-to-bottom.
 * Header & footer fastext selalu terlihat.
 */
function reveal() {
  // Batalkan reveal sebelumnya
  revealTimers.forEach(clearTimeout);
  revealTimers = [];

  var rows = screenEl.querySelectorAll(".tt-row-content");
  var count = rows.length;
  if (count === 0) return;

  var delay = Math.max(50, Math.floor(REVEAL_MAX_MS / count));

  rows.forEach(function (row) {
    row.classList.remove("revealed");
  });

  rows.forEach(function (row, i) {
    var t = setTimeout(function () {
      row.classList.add("revealed");
    }, i * delay);
    revealTimers.push(t);
  });
}

/* ============================================================
   T6 — PENCARIAN HALAMAN & ROUTER
   ============================================================ */

/** Ambil halaman pengguna dari localStorage */
function getUserPage(n) {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    var store = JSON.parse(raw);
    return store[n] || null;
  } catch (e) {
    return null;
  }
}

/**
 * loadPage(n) — Cari di bawaan → localStorage → 404.
 * Render, reveal, update URL dan Fastext.
 */
function loadPage(n) {
  n = parseInt(n, 10);

  var page;
  if (BUILTIN_PAGES.has(n)) {
    page = BUILTIN_PAGES.get(n);
  } else {
    var userPage = getUserPage(n);
    if (userPage) {
      page = userPage;
    } else {
      page = buildNotFoundPage(n);
    }
  }

  currentPage = page;

  renderPage(page);
  reveal();
  updateURL(n);
  resetInputDisplay();
}

function updateURL(n) {
  var newURL = window.location.pathname + "?p=" + n;
  history.pushState({ p: n }, "", newURL);
}

/* ============================================================
   T7 — INPUT DIGIT KEYBOARD
   ============================================================ */

function handleDigit(d) {
  // Bersihkan timer timeout input parsial yang mungkin masih jalan
  if (inputTimer) {
    clearTimeout(inputTimer);
    inputTimer = null;
  }

  inputBuffer += d;
  showPartialInput(inputBuffer);

  if (inputBuffer.length === 3) {
    var num = parseInt(inputBuffer, 10);
    inputBuffer = "";
    loadPage(num);
  } else {
    // Mulai timer 3 detik untuk membatalkan input parsial
    inputTimer = setTimeout(function () {
      inputBuffer = "";
      resetInputDisplay();
    }, 3000);
  }
}

function showPartialInput(digits) {
  var el = document.getElementById("headerPageNo");
  if (el) {
    var display = "P" + digits;
    while (display.length < 4) display += "_";
    el.textContent = display;
  }
}

function resetInputDisplay() {
  inputBuffer = "";
  if (inputTimer) { clearTimeout(inputTimer); inputTimer = null; }
  var el = document.getElementById("headerPageNo");
  if (el && currentPage) {
    el.textContent = "P" + String(currentPage.number).padStart(3, "0");
  }
}

/** Listener keyboard global */
document.addEventListener("keydown", function (e) {
  // Jika fokus ada di input element, abaikan
  if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

  if (e.key >= "0" && e.key <= "9") {
    e.preventDefault();
    handleDigit(e.key);
  }
});

/* ============================================================
   T8 — ON-SCREEN KEYPAD
   ============================================================ */

function buildKeypad() {
  keypadEl.innerHTML = "";

  // Layout: 1 2 3 / 4 5 6 / 7 8 9 / [HAPUS] 0 [—]
  var layout = ["1","2","3","4","5","6","7","8","9","HAPUS","0",""];

  layout.forEach(function (label) {
    var btn = document.createElement("button");
    btn.type = "button";

    if (label === "") {
      // sel kosong (placeholder kolom ke-3 pada baris 0)
      btn.className = "kp-btn kp-empty";
      btn.disabled = true;
      btn.textContent = "";
      btn.style.visibility = "hidden";
    } else if (label === "HAPUS") {
      btn.className = "kp-btn kp-clear";
      btn.textContent = "⌫";
      btn.setAttribute("aria-label", "Hapus digit terakhir");
      btn.addEventListener("click", function () {
        if (inputBuffer.length > 0) {
          inputBuffer = inputBuffer.slice(0, -1);
          if (inputBuffer.length === 0) {
            resetInputDisplay();
          } else {
            showPartialInput(inputBuffer);
            // reset timer
            if (inputTimer) clearTimeout(inputTimer);
            inputTimer = setTimeout(function () {
              inputBuffer = "";
              resetInputDisplay();
            }, 3000);
          }
        }
      });
    } else {
      btn.className = "kp-btn";
      if (label === "0") btn.classList.add("kp-zero");
      btn.textContent = label;
      btn.addEventListener("click", function () { handleDigit(label); });
    }

    keypadEl.appendChild(btn);
  });
}

/* ============================================================
   T6 — POPSTATE (tombol back/forward browser)
   ============================================================ */

window.addEventListener("popstate", function (e) {
  var n = 100;
  if (e.state && e.state.p) {
    n = e.state.p;
  } else {
    var params = new URLSearchParams(window.location.search);
    var p = params.get("p");
    if (p) n = parseInt(p, 10);
  }
  loadPage(n);
});

/* ============================================================
   INIT
   ============================================================ */

function handleNavigation(n) {
  loadPage(n);
}

function init() {
  // T8: Bangun keypad
  buildKeypad();

  // T4: Mulai jam
  startClock();

  // T6: Baca URL ?p=NNN, default 100
  var params = new URLSearchParams(window.location.search);
  var startPage = 100;
  var pParam = params.get("p");
  if (pParam) {
    var parsed = parseInt(pParam, 10);
    if (!isNaN(parsed)) startPage = parsed;
  }

  // Muat halaman awal
  loadPage(startPage);
}

// Jalankan setelah DOM selesai dimuat
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
