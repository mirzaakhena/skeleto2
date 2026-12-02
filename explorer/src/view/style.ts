/** Styles shared by every page: colour tokens (light, and dark by the reader's own setting), the page frame, the top bar, tabs and tables. No fixed widths: everything wraps or scrolls inside its own box. */
export const baseCss = `
:root{color-scheme:light dark;--bg:#fafaf8;--fg:#1d2733;--muted:#68717d;--node:#fff;--line:#c8cdd4;--accent:#1f6feb;--timed:#b45309;--plan:#8a8f98}
@media (prefers-color-scheme:dark){:root{--bg:#14171c;--fg:#e6e9ee;--muted:#98a1ad;--node:#1c2129;--line:#3a4250;--accent:#6aa2ff;--timed:#f0a85c;--plan:#7a828d}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,sans-serif;overflow-wrap:anywhere}main{max-width:75em;margin:0 auto;padding:1.5em 1em}
h1{font-size:1.45em;margin:0 0 .2em}h2{font-size:1.2em;margin:1.6em 0 .5em}h3{font-size:1em;margin:1em 0 .2em}p.sub{color:var(--muted);margin:0 0 1.2em}
a{color:var(--accent)}.muted{color:var(--muted)}.warn{color:var(--timed)}code{font-size:.9em}code.id{white-space:nowrap;overflow-wrap:normal}
.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:.93em}td,th{border-bottom:1px solid var(--line);padding:.4em .6em;text-align:left;vertical-align:top}th{color:var(--muted);font-weight:600}
tr:target td{background:color-mix(in srgb,var(--accent) 14%,transparent)}
nav.top{position:sticky;top:0;z-index:20;display:flex;align-items:center;flex-wrap:wrap;gap:.15em;padding:.3em 1em;background:var(--bg);border-bottom:1px solid var(--line);font-size:.93em}
nav.top a{color:var(--fg);text-decoration:none;padding:.4em .8em;border-radius:.5em}
nav.top a:hover{background:var(--line)}nav.top a.brand{font-weight:700;margin-right:.5em}nav.top a.on{background:var(--line);font-weight:600}
nav.top .pill{display:inline-block;margin-left:.4em;min-width:1.4em;padding:0 .4em;border-radius:1em;background:var(--timed);color:#fff;font-size:.8em;font-weight:700;text-align:center}
nav.top details.menu summary{cursor:pointer;list-style:none;padding:.4em .5em;border-radius:.5em}nav.top details.menu summary::-webkit-details-marker{display:none}nav.top details.menu summary:hover{background:var(--line)}
nav.top details.menu>div{position:absolute;left:1em;top:100%;z-index:30;max-width:calc(100vw - 2em);max-height:75vh;overflow:auto;padding:.4em .8em .8em;border:1px solid var(--line);border-radius:.7em;background:var(--node);box-shadow:0 6px 20px rgba(0,0,0,.12)}
nav.top details.menu h4{margin:.8em 0 .2em;color:var(--muted);font-size:.85em}nav.top details.menu>div a{display:block}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(16em,100%),1fr));gap:.8em}
.card{display:block;border:1px solid var(--line);border-radius:.8em;padding:.9em 1em;background:var(--node);color:inherit;text-decoration:none}.card:hover{border-color:var(--accent)}.card b{display:block;font-size:1.05em}.card span{color:var(--muted);font-size:.87em}.card.hot{border-color:var(--timed)}
ul.plain{margin:.2em 0 .8em;padding-left:1.3em}
.summary{display:flex;flex-wrap:wrap;gap:.8em;margin:0 0 .6em}.chip{border:1px solid var(--line);border-radius:999px;padding:.25em .9em;background:var(--node)}.chip b{font-size:1.15em;margin-right:.4em}.chip.hot{border-color:var(--timed)}
.tabs{display:flex;flex-wrap:wrap;gap:.4em;margin:1.2em 0 .6em}.tabs button{font:inherit;border:1px solid var(--line);background:var(--node);color:var(--fg);border-radius:.6em;padding:.3em .8em;cursor:pointer}
.tabs button[aria-selected=true]{border-color:var(--accent);font-weight:600}.tabs .n{color:var(--muted);margin-left:.4em}
`;

/** The frame that pans and zooms a diagram: a stage inside a canvas, and the toolbar over it. Pages with a diagram add this and `panZoomScript`. */
export const panZoomCss = `
.canvas{position:relative;overflow:hidden;cursor:grab;user-select:none;touch-action:none;border:1px solid var(--line);border-radius:.8em;background:var(--node)}.canvas.dragging{cursor:grabbing}.stage{transform-origin:0 0;width:max-content}.stage svg{display:block}
.toolbar{position:absolute;top:.5em;right:.5em;display:flex;gap:.25em;z-index:2;cursor:default}.toolbar button{font:.8em system-ui,sans-serif;border:1px solid var(--line);background:var(--node);color:var(--fg);border-radius:.5em;padding:.2em .6em;cursor:pointer}
`;

/**
 * Pan by dragging, zoom with the buttons or pinch (ctrl/cmd + wheel), and start fitted to the frame. Works on every `.canvas` of the page.
 * `data-maxh` on the canvas caps its height (default 720). Runs in the page, so it is text.
 */
export const panZoomScript = `
(() => {
  const init = (host) => {
    const stage = host.querySelector(".stage"); if (!stage) return;
    let s = 1, x = 0, y = 0, moved = false, drag = null, touched = false;
    host.insertAdjacentHTML("beforeend", '<div class="toolbar"><button data-z="out" title="Zoom out">-</button><button data-z="pct" title="Actual size (100%)">100%</button><button data-z="in" title="Zoom in">+</button><button data-z="fit" title="Fit to frame">fit</button></div>');
    const bar = host.querySelector(".toolbar"), pct = bar.querySelector('[data-z="pct"]');
    const size = () => { const svg = [...stage.querySelectorAll("svg")].find((v) => v.getClientRects().length > 0); return svg ? { w: +svg.getAttribute("width"), h: +svg.getAttribute("height") } : { w: 1, h: 1 }; };
    const apply = () => { stage.style.transform = "translate(" + x + "px," + y + "px) scale(" + s + ")"; pct.textContent = Math.round(s * 100) + "%"; };
    const zoomAt = (factor, px, py) => { touched = true; const ns = Math.min(3, Math.max(0.2, s * factor)); x = px - (px - x) * (ns / s); y = py - (py - y) * (ns / s); s = ns; apply(); };
    const fit = () => { if (host.clientWidth < 50) return; touched = false; const { w, h } = size(); s = Math.min(1, (host.clientWidth - 8) / w); x = 4; y = 4; host.style.height = Math.min(Math.max(h * s + 8, 220), +(host.dataset.maxh || 720)) + "px"; apply(); };
    host._fit = () => { if (!touched) fit(); };
    bar.addEventListener("pointerdown", (e) => e.stopPropagation());
    bar.addEventListener("click", (e) => {
      const z = e.target.dataset.z; if (!z) return; const cx = host.clientWidth / 2, cy = host.clientHeight / 2;
      if (z === "in") zoomAt(1.25, cx, cy); else if (z === "out") zoomAt(0.8, cx, cy); else if (z === "pct") zoomAt(1 / s, cx, cy); else fit();
    });
    host.addEventListener("pointerdown", (e) => { if (e.button !== 0) return; drag = { px: e.clientX, py: e.clientY, x, y }; moved = false; });
    window.addEventListener("pointermove", (e) => {
      if (drag === null) return; const dx = e.clientX - drag.px, dy = e.clientY - drag.py;
      if (!moved && Math.hypot(dx, dy) < 4) return; moved = true; touched = true; host.classList.add("dragging"); x = drag.x + dx; y = drag.y + dy; apply();
    });
    window.addEventListener("pointerup", () => { drag = null; host.classList.remove("dragging"); });
    host.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    host.addEventListener("wheel", (e) => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const r = host.getBoundingClientRect(); zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    new ResizeObserver(() => host._fit()).observe(host);
    fit();
  };
  document.querySelectorAll(".canvas").forEach(init);
})();`;

/**
 * Tabs for a page of sections: `[role=tab][data-tab=<id>]` buttons choose one `section[data-tab=<id>]`. An address that names something inside a hidden section
 * (`#N7FR0Z`) opens that section. Without script every section stays visible. Runs in the page, so it is text.
 */
export const tabScript = `
(() => {
  const tabs = [...document.querySelectorAll("[role=tab]")], panels = [...document.querySelectorAll("section[data-tab]")];
  if (tabs.length === 0) return;
  const show = (id) => { panels.forEach((p) => { p.hidden = p.dataset.tab !== id; }); tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.tab === id))); };
  const fromHash = () => { const el = document.getElementById(decodeURIComponent(location.hash.slice(1))); const panel = el && el.closest("section[data-tab]"); if (panel) { show(panel.dataset.tab); el.scrollIntoView(); } };
  tabs.forEach((t) => t.addEventListener("click", () => show(t.dataset.tab)));
  window.addEventListener("hashchange", fromHash);
  show(tabs.find((t) => t.dataset.first === "1")?.dataset.tab ?? tabs[0].dataset.tab); fromHash();
})();`;
