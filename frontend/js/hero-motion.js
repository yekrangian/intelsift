/**
 * Hero “Motion” — hex field: denser grid, cells “turn on” with IOC keywords.
 */
(function () {
  /** Compact hex geometry — extra height comes from more rows, not taller cells */
  var HEX_W = 52;
  var HEX_H = 56;
  var COLS = 8;
  var ROWS = 8;
  var KEYWORDS = [
    "Tactic",
    "IPv4",
    "IPv6",
    "URL",
    "Domain",
    "ASN",
    "ATT&CK",
    "TTPs",
    "Hash",
    "CMD",
    "CVE",
    "Country",
    "SHA256",
    "MD5"
  ];
  /**
   * Brand palette (intel-sift-logo.html — Jewel + bases).
   * Dinar Gold: ONLY while a cell is in the “on” / flash state.
   */
  var PALETTE = {
    dinarGold: "#E1B944",
    qanatTeal: "#0B6E6E",
    silkViolet: "#7D3C98",
    zoroasterFlame: "#BA4A00",
    persepolisDusk: "#2E4057",
    karunMidnight: "#1A1A2E",
    void: "#07090A",
    surface: "#0C0F10",
    deep: "#111618",
    shirazStone: "#5D6D7E"
  };
  /** Idle / “noise field” fills — no gold */
  var IDLE_FILLS = [
    PALETTE.persepolisDusk,
    PALETTE.karunMidnight,
    PALETTE.void,
    PALETTE.surface,
    PALETTE.deep,
    PALETTE.qanatTeal,
    PALETTE.silkViolet,
    PALETTE.zoroasterFlame,
    PALETTE.shirazStone
  ];
  var PULSE_MS = 2200;
  var FLASH_MS = 950;
  var intervalId = null;
  var gridEl = document.getElementById("heroHexGrid");

  if (!gridEl) return;

  var reduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function staticSvg() {
    return (
      '<svg class="hero-motion__static" width="220" height="220" viewBox="0 0 110 110" fill="none" aria-hidden="true">' +
      '<g transform="translate(55,55)">' +
      '<polygon points="0,-18 15.6,-9 15.6,9 0,18 -15.6,9 -15.6,-9" fill="#0B6E6E" stroke="#E1B944" stroke-width="1"/>' +
      '<circle cx="0" cy="0" r="5" fill="#E1B944"/><circle cx="0" cy="0" r="2" fill="#0C0F10"/>' +
      '<polygon points="0,-18 15.6,-9 15.6,9 0,18 -15.6,9 -15.6,-9" fill="#2E4057" stroke="#5D6D7E" stroke-width="0.5" transform="translate(0,-34)"/>' +
      '<polygon points="0,-18 15.6,-9 15.6,9 0,18 -15.6,9 -15.6,-9" fill="#2E4057" stroke="#5D6D7E" stroke-width="0.5" transform="translate(29.4,-17)"/>' +
      '<polygon points="0,-18 15.6,-9 15.6,9 0,18 -15.6,9 -15.6,-9" fill="#2E4057" stroke="#5D6D7E" stroke-width="0.5" transform="translate(29.4,17)"/>' +
      '<polygon points="0,-18 15.6,-9 15.6,9 0,18 -15.6,9 -15.6,-9" fill="#2E4057" stroke="#5D6D7E" stroke-width="0.5" transform="translate(0,34)"/>' +
      '<polygon points="0,-18 15.6,-9 15.6,9 0,18 -15.6,9 -15.6,-9" fill="#2E4057" stroke="#5D6D7E" stroke-width="0.5" transform="translate(-29.4,17)"/>' +
      '<polygon points="0,-18 15.6,-9 15.6,9 0,18 -15.6,9 -15.6,-9" fill="#2E4057" stroke="#5D6D7E" stroke-width="0.5" transform="translate(-29.4,-17)"/>' +
      "</g></svg>"
    );
  }

  if (reduced) {
    gridEl.innerHTML = staticSvg();
    gridEl.classList.add("hero-motion__grid--static");
    document.documentElement.classList.add("motion-reduced");
    document.querySelectorAll(".hero-motion__rings animateTransform").forEach(function (el) {
      el.remove();
    });
    return;
  }

  function layoutSize() {
    var totalW = COLS * HEX_W * 0.75 + HEX_W * 0.25 + 10;
    var totalH = ROWS * HEX_H + HEX_H * 0.5 + 10;
    return { w: totalW, h: totalH };
  }

  function randomKeyword() {
    return KEYWORDS[Math.floor(Math.random() * KEYWORDS.length)];
  }

  function activateCell(cell) {
    if (cell.classList.contains("hero-motion__cell--flash")) return;
    var busy = gridEl.querySelector(".hero-motion__cell--flash");
    if (busy && busy !== cell) return;

    var wasCenter = cell.dataset.state === "center";
    cell.style.background = PALETTE.dinarGold;
    cell.classList.add("hero-motion__cell--flash");
    cell.textContent = randomKeyword();
    if (wasCenter) {
      cell.dataset.state = "center-flash";
    } else {
      cell.dataset.state = "signal-on";
    }

    window.setTimeout(function () {
      cell.classList.remove("hero-motion__cell--flash");
      cell.textContent = "";

      if (wasCenter || cell.dataset.state === "center-flash") {
        cell.style.background = PALETTE.qanatTeal;
        cell.dataset.state = "center";
      } else {
        var sc = IDLE_FILLS[Math.floor(Math.random() * IDLE_FILLS.length)];
        cell.style.background = sc;
        cell.dataset.state = "idle";
      }
    }, FLASH_MS);
  }

  function tick() {
    var cells = gridEl.querySelectorAll(".hero-motion__cell");
    if (!cells.length) return;
    var idx = Math.floor(Math.random() * cells.length);
    activateCell(cells[idx]);
  }

  function startPulse() {
    if (intervalId) window.clearInterval(intervalId);
    intervalId = window.setInterval(tick, PULSE_MS);
  }

  function pausePulse() {
    if (intervalId) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  }

  function build() {
    gridEl.innerHTML = "";
    var size = layoutSize();
    gridEl.style.width = size.w + "px";
    gridEl.style.height = size.h + "px";

    var centerRow = Math.floor(ROWS / 2);
    var centerCol = Math.floor(COLS / 2);

    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        var isCenter = r === centerRow && c === centerCol;
        var x = c * HEX_W * 0.75;
        var y = r * HEX_H + (c % 2 ? HEX_H * 0.5 : 0);
        var cell = document.createElement("div");
        cell.className = "hero-motion__cell" + (isCenter ? " hero-motion__cell--signal" : "");
        cell.style.left = x + "px";
        cell.style.top = y + "px";
        cell.style.width = HEX_W + "px";
        cell.style.height = HEX_H + "px";
        if (isCenter) {
          cell.style.background = PALETTE.qanatTeal;
          cell.dataset.state = "center";
        } else {
          cell.style.background = IDLE_FILLS[Math.floor(Math.random() * IDLE_FILLS.length)];
          cell.dataset.state = "idle";
        }
        cell.addEventListener("click", function (ev) {
          activateCell(ev.currentTarget);
        });
        gridEl.appendChild(cell);
      }
    }
    startPulse();
  }

  build();

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) pausePulse();
    else startPulse();
  });
})();
