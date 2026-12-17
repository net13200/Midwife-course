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
  },
  /* two clocks for the same pregnancy: from the LNMP (40 weeks) and from fertilization (38 weeks).
     Time runs right to left, as Hebrew reads; both bars end at birth. */
  clocks() {
    const X0 = 336, X1 = 34, wk = (X0 - X1) / 40, x2 = X0 - 2 * wk;
    return `<figure class="figbox"><figcaption class="figt">אותו היריון, שני שעונים</figcaption>
    <svg class="fig" viewBox="0 0 360 170" role="img" aria-label="מתחילת הווסת האחרונה עד הלידה: 280 יום, 40 שבועות. מההפריה עד הלידה: 266 יום, 38 שבועות. ההפרש: 14 יום." direction="rtl">
      <line x1="${X1}" y1="18" x2="${X1}" y2="150" stroke="currentColor" stroke-dasharray="3 3" opacity=".5"/>
      <text x="${X1}" y="164" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">לידה</text>
      <text x="${X0}" y="30" text-anchor="start" font-size="13" fill="currentColor">מתחילת הווסת התקינה האחרונה</text>
      <rect x="${X1}" y="38" width="${X0 - X1}" height="22" rx="4" fill="var(--pri)"/>
      <text x="${(X0 + X1) / 2}" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="var(--paper)">280 יום · 40 שבועות</text>
      <text x="${X0}" y="92" text-anchor="start" font-size="13" fill="currentColor">מההפריה</text>
      <rect x="${X1}" y="100" width="${x2 - X1}" height="22" rx="4" fill="var(--acc)"/>
      <text x="${(x2 + X1) / 2}" y="116" text-anchor="middle" font-size="13" font-weight="700" fill="var(--paper)">266 יום · 38 שבועות</text>
      <path d="M${X0} 104v14M${x2 + 2} 111H${X0}" stroke="currentColor" fill="none"/>
      <text x="${(X0 + x2) / 2}" y="140" text-anchor="middle" font-size="12" fill="currentColor">14 יום</text>
    </svg>
    <p class="cap">באפליקציה, כמו בספר, גיל ההתפתחות נספר מההפריה, אלא אם צוין אחרת. ${cite([{ s: "EMB", p: 117, q: "length of pregnancy is considered to be 280 days" }])}</p></figure>`;
  }
};
