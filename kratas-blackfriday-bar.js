/* XGROUP – Kratas.cz: Black Friday oznamovací lišta (header bar)
 * Sleva 20 % s kódem BLACKFRIDAY, platí do neděle 29. 11. 2026 do půlnoci.
 * Vkládá se přes jediný loader do Zápatí (HTML kód) v Shoptetu.
 */
(function () {
  "use strict";
  if (window.__xgKratasBF) return;
  window.__xgKratasBF = true;

  // Konec akce: neděle 29. 11. 2026, 24:00 času Praha (= po 00:00 pondělí 30. 11.)
  // Praha je v listopadu CET (UTC+1), proto 23:00 UTC.
  var DEADLINE = Date.UTC(2026, 10, 29, 23, 0, 0); // měsíce 0–11: 10 = listopad
  var CODE = "BLACKFRIDAY";

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function init() {
    if (Date.now() >= DEADLINE) return;           // akce skončila – lištu nevykreslit
    if (document.getElementById("xg-bf-bar")) return;
    try { if (sessionStorage.getItem("xgBfClosed") === "1") return; } catch (e) {}

    injectStyle();

    var bar = document.createElement("div");
    bar.id = "xg-bf-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Black Friday akce");
    bar.innerHTML =
      '<div class="xg-bf-inner">' +
        '<span class="xg-bf-eyebrow"><span class="xg-bf-flame">🔥</span> BLACK FRIDAY</span>' +
        '<span class="xg-bf-main">Sleva <b>20&nbsp;%</b> na vše s kódem</span>' +
        '<button type="button" class="xg-bf-code" aria-label="Zkopírovat kód ' + CODE + '">' +
          '<span class="xg-bf-code-txt">' + CODE + '</span>' +
          '<span class="xg-bf-code-ico" aria-hidden="true">⧉</span>' +
        '</button>' +
        '<span class="xg-bf-sep">·</span>' +
        '<span class="xg-bf-count">Končí za <b id="xg-bf-clock">—</b></span>' +
        '<button type="button" class="xg-bf-close" aria-label="Zavřít lištu">×</button>' +
      '</div>';

    document.body.insertBefore(bar, document.body.firstChild);

    // Kopírování kódu
    var codeBtn = bar.querySelector(".xg-bf-code");
    var codeTxt = bar.querySelector(".xg-bf-code-txt");
    codeBtn.addEventListener("click", function () {
      var done = function () {
        var orig = codeTxt.textContent;
        codeBtn.classList.add("xg-bf-copied");
        codeTxt.textContent = "Zkopírováno ✓";
        setTimeout(function () {
          codeBtn.classList.remove("xg-bf-copied");
          codeTxt.textContent = orig;
        }, 1600);
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(CODE).then(done, legacyCopy);
        } else { legacyCopy(); }
      } catch (e) { legacyCopy(); }
      function legacyCopy() {
        try {
          var ta = document.createElement("textarea");
          ta.value = CODE; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          document.execCommand("copy"); document.body.removeChild(ta); done();
        } catch (e) {}
      }
    });

    // Zavření (jen pro aktuální návštěvu)
    bar.querySelector(".xg-bf-close").addEventListener("click", function () {
      try { sessionStorage.setItem("xgBfClosed", "1"); } catch (e) {}
      bar.parentNode && bar.parentNode.removeChild(bar);
    });

    // Odpočet
    var clock = bar.querySelector("#xg-bf-clock");
    function tick() {
      var diff = DEADLINE - Date.now();
      if (diff <= 0) {
        bar.parentNode && bar.parentNode.removeChild(bar);
        clearInterval(timer);
        return;
      }
      var s = Math.floor(diff / 1000);
      var d = Math.floor(s / 86400); s -= d * 86400;
      var h = Math.floor(s / 3600);  s -= h * 3600;
      var m = Math.floor(s / 60);    s -= m * 60;
      clock.textContent = (d > 0 ? d + "d " : "") + pad(h) + ":" + pad(m) + ":" + pad(s);
    }
    tick();
    var timer = setInterval(tick, 1000);
  }

  function injectStyle() {
    if (document.getElementById("xg-bf-style")) return;
    var css =
      '#xg-bf-bar{position:relative;z-index:9999;width:100%;' +
        'background:#000;background:linear-gradient(90deg,#000 0%,#0d0d0d 55%,#000 100%);' +
        'color:#fff;font-family:Roboto,Arial,sans-serif;' +
        'border-bottom:2px solid var(--color-secondary-hover,#2ebd46);' +
        '-webkit-font-smoothing:antialiased;line-height:1.3}' +
      '#xg-bf-bar .xg-bf-inner{max-width:1400px;margin:0 auto;padding:9px 48px 9px 15px;' +
        'display:flex;align-items:center;justify-content:flex-start;flex-wrap:wrap;' +
        'gap:6px 14px;position:relative;text-align:left}' +
      '#xg-bf-bar .xg-bf-eyebrow{font-weight:900;letter-spacing:.14em;font-size:13px;' +
        'text-transform:uppercase;white-space:nowrap;display:inline-flex;align-items:center;gap:6px}' +
      '#xg-bf-bar .xg-bf-flame{font-size:15px;line-height:1}' +
      '#xg-bf-bar .xg-bf-main{font-size:14px;color:#f2f2f2}' +
      '#xg-bf-bar .xg-bf-main b{color:var(--color-secondary-hover,#2ebd46);font-weight:900;font-size:15px}' +
      '#xg-bf-bar .xg-bf-code{appearance:none;border:1.5px dashed var(--color-secondary-hover,#2ebd46);' +
        'background:rgba(46,189,70,.12);color:#fff;border-radius:6px;padding:3px 10px;cursor:pointer;' +
        'font-family:inherit;display:inline-flex;align-items:center;gap:8px;line-height:1;' +
        'transition:background .15s,border-color .15s}' +
      '#xg-bf-bar .xg-bf-code:hover{background:rgba(46,189,70,.22)}' +
      '#xg-bf-bar .xg-bf-code-txt{font-weight:900;letter-spacing:.06em;font-size:14px;' +
        'color:var(--color-secondary-hover,#2ebd46)}' +
      '#xg-bf-bar .xg-bf-code-ico{font-size:13px;opacity:.75}' +
      '#xg-bf-bar .xg-bf-code.xg-bf-copied{background:var(--color-secondary-hover,#2ebd46);' +
        'border-style:solid}' +
      '#xg-bf-bar .xg-bf-code.xg-bf-copied .xg-bf-code-txt{color:#fff}' +
      '#xg-bf-bar .xg-bf-code.xg-bf-copied .xg-bf-code-ico{display:none}' +
      '#xg-bf-bar .xg-bf-sep{opacity:.4;font-weight:700}' +
      '#xg-bf-bar .xg-bf-count{font-size:13px;color:#cfcfcf;white-space:nowrap}' +
      '#xg-bf-bar .xg-bf-count b{color:#fff;font-weight:800;font-variant-numeric:tabular-nums;' +
        'font-feature-settings:"tnum";letter-spacing:.02em}' +
      '#xg-bf-bar .xg-bf-close{position:absolute;right:10px;top:50%;transform:translateY(-50%);' +
        'background:transparent;border:0;color:#9a9a9a;font-size:22px;line-height:1;cursor:pointer;' +
        'padding:4px 6px;border-radius:4px}' +
      '#xg-bf-bar .xg-bf-close:hover{color:#fff}' +
      '@media(max-width:600px){' +
        '#xg-bf-bar .xg-bf-inner{padding:8px 40px 8px 12px;gap:4px 10px}' +
        '#xg-bf-bar .xg-bf-eyebrow{font-size:12px;letter-spacing:.1em}' +
        '#xg-bf-bar .xg-bf-main{font-size:13px;width:100%;order:2}' +
        '#xg-bf-bar .xg-bf-eyebrow{order:1}' +
        '#xg-bf-bar .xg-bf-code{order:3;padding:2px 9px}' +
        '#xg-bf-bar .xg-bf-code-txt{font-size:13px}' +
        '#xg-bf-bar .xg-bf-sep{display:none}' +
        '#xg-bf-bar .xg-bf-count{order:4;font-size:12px}' +
      '}';
    var st = document.createElement("style");
    st.id = "xg-bf-style";
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }

  if (document.body) init();
  else document.addEventListener("DOMContentLoaded", init);
})();
