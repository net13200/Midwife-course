/* FIG: original diagrams, drawn in code. Each returns HTML (inline SVG or HTML+CSS)
   and cites the pages it is based on. Keyed by the `fig` field of a lesson section. */
const FIG = {
  /* hours per course unit: one series, so one hue, bars anchored at the start (right in RTL) */
  hours() {
    const max = Math.max(...UNITS.map(u => u.hours));
    const rows = UNITS.map(u => `<div class="hrow" title="יחידה ${u.n}: ${esc(u.name)} · ${u.hours} שעות · ${u.su} יחידות לימוד">
      <span class="hn">${u.n}</span><span class="hname">${esc(u.name)}</span>
      <span class="htrack"><i style="inline-size:${(100 * u.hours / max).toFixed(1)}%"></i></span><b class="hv">${u.hours}</b></div>`).join("");
    return `<figure class="figbox"><figcaption class="figt">שעות לימוד לפי יחידה (סך הכול 357)</figcaption><div class="hbars">${rows}</div>
      <p class="cap">על פי טבלת תוכנית הלימודים ${cite([{ s: "SYL", p: 3, q: "שם הקורס שעות יחידות לימוד" }])}</p></figure>`;
  }
};
