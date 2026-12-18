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
  },
  /* the "week of twos": four pairs formed in the second week */
  twos() {
    const rows = [["הטרופובלסט", "ציטוטרופובלסט", "סינציוטרופובלסט"], ["האמבריובלסט", "אפיבלסט", "היפובלסט"],
      ["המזודרם שמחוץ לעובר", "סומטופלאורי", "ספלנכנופלאורי"], ["חללים", "חלל השפיר", "שק החלמון"]];
    return `<figure class="figbox"><figcaption class="figt">שבוע השתיים</figcaption><div class="pairs">${rows.map(([a, b, c]) =>
      `<div class="pr"><b>${a}</b><span>${b}</span><span>${c}</span></div>`).join("")}</div>
      <p class="cap">על פי ${cite([{ s: "EMB", p: 62, q: "known as the week of twos" }])}</p></figure>`;
  },
  /* where epiblast cells go, by where they pass through the node and streak (cranial to caudal) */
  fatemap() {
    return timeline("מפת הגורל: מהראש לזנב לאורך הקשר והפס", [
      ["הקצה הראשי של הקשר", "מיתר (notochord)."],
      ["שולי הקשר וראש הפס", "מזודרם צירי: סומיטומרים וסומיטים."],
      ["אמצע הפס", "מזודרם ביניים: מערכת השתן והמין."],
      ["החלק הזנבי של הפס", "מזודרם צדדי: דופן הגוף."],
      ["הקצה הזנבי ביותר", "מזודרם שמחוץ לעובר: הכוריון."]
    ], [{ s: "EMB", p: 77, fig: "4.11" }]);
  },
  /* villus stages in weeks 2-3 */
  villi() {
    return timeline("שלושה שלבים של הסיס", [
      ["סיס ראשוני (יום 13)", "ליבה של ציטוטרופובלסט, מכוסה סינציום."],
      ["סיס משני (השבוע השלישי)", "ליבה של מזודרם, מכוסה ציטוטרופובלסט וסינציום."],
      ["סיס שלישוני (סוף השבוע השלישי)", "כלי דם קטנים בליבת המזודרם. מתחברים למחזור הדם של העובר."]
    ], [{ s: "EMB", p: 81, fig: "4.15" }, { s: "EMB", p: 57, q: "are known as primary villi" }]);
  },
  /* Table 5.2: somite count by age (days after fertilization) */
  somites() {
    return timeline("מספר הסומיטים לפי גיל (ימים מההפריה)", [
      ["יום 20", "1 עד 4 סומיטים"], ["יום 22", "7 עד 10"], ["יום 24", "13 עד 17"], ["יום 26", "20 עד 23"],
      ["יום 28", "26 עד 29"], ["יום 30", "34 עד 35"]
    ], [{ s: "EMB", p: 97, tab: "5.2" }]);
  },
  /* Table 5.3: CRL by age (weeks of development) */
  crl() {
    return timeline("אורך קודקוד–עכוז (CRL) לפי גיל, בשבועות התפתחות", [
      ["שבוע 5", "5 עד 8 מ\"מ"], ["שבוע 6", "10 עד 14 מ\"מ"], ["שבוע 7", "17 עד 22 מ\"מ"], ["שבוע 8", "28 עד 30 מ\"מ"]
    ], [{ s: "EMB", p: 110, tab: "5.3" }]);
  },
  /* what each germ layer makes (chapter 5 summary) */
  layers() {
    return timeline("מה יוצרת כל שכבת נבט", [
      ["אקטודרם", "מערכת העצבים המרכזית וההיקפית; אפיתל חושי של אוזן, אף ועין; עור, שיער וציפורניים; יותרת המוח, בלוטות החלב והזיעה; אמייל השיניים."],
      ["מזודרם", "סומיטים (שלד, שרירים, דרמיס); לב, כלי דם ולימפה ותאי הדם; כליות, בלוטות מין וצינוריהן; טחול; קליפת האדרנל."],
      ["אנדודרם", "אפיתל מערכת העיכול, דרכי הנשימה ושלפוחית השתן; פרנכימה של התריס, יותרת התריס, הכבד והלבלב; אפיתל חלל התוף."]
    ], [{ s: "EMB", p: 112, q: "Mesoderm also gives rise to the vascular system" }, { s: "EMB", p: 112, q: "The endodermal germ layer provides the epithelial lining" }]);
  },
  /* Table 6.1: fetal growth (weeks after fertilization) */
  fgrowth() {
    return timeline("גדילת העובר: אורך קודקוד–עכוז ומשקל", [
      ["שבועות 9–12", "CRL 5–8 ס\"מ · 10–45 גרם"], ["שבועות 17–20", "CRL 15–19 ס\"מ · 250–450 גרם"],
      ["שבועות 25–28", "CRL 24–27 ס\"מ · 900–1300 גרם"], ["שבועות 33–36", "CRL 31–34 ס\"מ · 2200–2900 גרם"],
      ["שבועות 37–38", "CRL 35–36 ס\"מ · 3000–3400 גרם"]
    ], [{ s: "EMB", p: 118, tab: "6.1" }]);
  },
  /* Fig. 6.2: head size relative to body */
  fhead() {
    return timeline("גודל הראש ביחס לגוף", [
      ["תחילת החודש השלישי", "כמחצית מאורך קודקוד–עכוז"], ["תחילת החודש החמישי", "כשליש מאורך קודקוד–עקב"], ["לידה", "כרבע מאורך קודקוד–עקב"]
    ], [{ s: "EMB", p: 119, fig: "6.2" }]);
  },
  /* Table 6.2: developmental horizons (weeks) */
  fhorizons() {
    return timeline("אבני דרך בחיי העובר (שבועות)", [
      ["7", "בלוטות טעם"], ["10", "בליעה"], ["14–16", "תנועות נשימה"], ["24", "תנועות מציצה"], ["24–26", "שמיעת קולות מסוימים"], ["28", "עיניים רגישות לאור"]
    ], [{ s: "EMB", p: 122, tab: "6.2" }]);
  },
  /* Fig. 6.8: the placental membrane before and after the fourth month */
  pbarrier() {
    const rows = [["עד החודש הרביעי", "סינציום · ציטוטרופובלסט", "רקמת חיבור · אנדותל"], ["מהחודש הרביעי", "סינציום", "אנדותל"]];
    return `<figure class="figbox"><figcaption class="figt">מה מפריד בין דם האם לדם העובר</figcaption><div class="pairs">${rows.map(([a, b, c]) =>
      `<div class="pr"><b>${a}</b><span>${b}</span><span>${c}</span></div>`).join("")}</div>
      <p class="cap">על פי ${cite([{ s: "EMB", p: 127, fig: "6.8" }])}</p></figure>`;
  },
  /* Fig. 6.13: maternal blood path through a cotyledon */
  pflow() {
    return timeline("דרכו של דם האם בשליה", [
      ["עורק ספירלי", "80 עד 100 עורקים חודרים את הלוחית הדצידואלית. החלל צר, והלחץ גבוה."],
      ["מרווח בין־סיסי", "הדם נדחף עמוק ושוטף את הסיסים. כ־150 מ\"ל, מתחלף 3 עד 4 פעמים בדקה."],
      ["ורידי רירית הרחם", "כשהלחץ יורד, הדם חוזר אל הדצידואה ויוצא לוורידים."]
    ], [{ s: "EMB", p: 132, fig: "6.13" }]);
  },
  /* Fig. 6.15: forming the umbilical cord */
  cord() {
    return timeline("כך נוצר חבל הטבור", [
      ["שבוע 5", "בטבעת הטבור: הגבעול המחבר (אלנטואיס, 2 עורקים, וריד), גבעול החלמון, ותעלה בין החללים."],
      ["אחר כך", "השפיר גדל ועוטף את הגבעולים: חבל הטבור הראשוני. בתוכו גם לולאות מעי."],
      ["סוף החודש השלישי", "הלולאות חוזרות לבטן. נשארים כלי הטבור בתוך ג'לי וורטון."]
    ], [{ s: "EMB", p: 136, fig: "6.15" }]);
  },
  /* amniotic fluid volume */
  fluid() {
    return timeline("כמות מי השפיר", [
      ["שבוע 10", "כ־30 מ\"ל"], ["שבוע 20", "450 מ\"ל"], ["שבוע 37", "800 עד 1000 מ\"ל"],
      ["מיעוט", "פחות מ־400 מ\"ל"], ["ריבוי", "1500 עד 2000 מ\"ל"]
    ], [{ s: "EMB", p: 138, q: "approximately 30 ml at 10 weeks of gestation" }, { s: "EMB", p: 138, q: "oligohydramnios refers to a decreased" }]);
  },
  /* Figs. 6.17-6.18: membranes by twin type */
  twins() {
    return timeline("קרומים בתאומים", [
      ["דו־ביציים", "לכל אחד שליה, כוריון ושפיר. השליות לפעמים מתאחות."],
      ["חד־ביציים, שלב שני התאים", "לכל אחד שליה וכוריון משלו."],
      ["חד־ביציים, בלסטוציסט מוקדם (השכיח)", "שליה וכוריון משותפים, שני שקי שפיר."],
      ["חד־ביציים, דיסקה דו־שכבתית (נדיר)", "שליה, כוריון ושפיר משותפים."]
    ], [{ s: "EMB", p: 140, fig: "6.17" }, { s: "EMB", p: 141, fig: "6.18" }]);
  },
  /* the three stages of labor */
  labor() {
    return timeline("שלושת שלבי הלידה", [
      ["שלב 1", "מחיקה ופתיחה של צוואר הרחם, עד פתיחה מלאה."], ["שלב 2", "לידת העובר."], ["שלב 3", "לידת השליה והקרומים."]
    ], [{ s: "EMB", p: 144, q: "Labor itself is divided into three stages" }]);
  },
  /* causes of birth defects */
  dcauses() {
    return timeline("מה גורם למומים מולדים", [
      ["לא ידוע", "40% עד 60%"], ["שילוב גנטי וסביבתי", "20% עד 25%"], ["גנטי", "כ־15%"], ["סביבתי", "כ־10%"], ["תאומות", "0.5% עד 1%"]
    ], [{ s: "EMB", p: 149, q: "In 40 to 60% of persons with birth defects, the cause is unknown" }]);
  },
  /* types of abnormalities */
  dtypes() {
    return timeline("סוגי מומים", [
      ["מום התפתחותי", "בזמן יצירת המבנה. רובם בשבועות 3 עד 8."], ["שיבוש", "הרס של מבנה שכבר נוצר (פסי שפיר, אירוע בכלי דם)."],
      ["עיוות", "כוח מכני ממושך (כף רגל קלובה). לעתים חולף."], ["תסמונת", "כמה מומים, סיבה משותפת ידועה."], ["אסוציאציה", "מומים שמופיעים יחד, סיבה לא ידועה."]
    ], [{ s: "EMB", p: 150, q: "Malformations occur during formation of structures" }, { s: "EMB", p: 150, q: "association is the nonrandom" }]);
  },
  /* one defect, several sensitive windows: cleft palate */
  dwindow() {
    return timeline("חך שסוע: כמה חלונות רגישות", [
      ["יום 6", "שלב הבלסטוציסט"], ["יום 14", "גסטרולציה"], ["שבוע 5", "ניצן הגפה המוקדם"], ["שבוע 7", "יצירת מדפי החך"]
    ], [{ s: "EMB", p: 151, q: "cleft palate can be induced at the blastocyst stage" }, { s: "EMB", p: 153, q: "when the palatal shelves are forming" }]);
  },
  /* AFP high vs low */
  afp() {
    const rows = [["AFP גבוה", "מומי צינור עצבי · אומפלוצלה · גסטרוסכיזיס", "אקסטרופיה של השלפוחית · פסי שפיר · טרטומה עצה־זנבית · אטרזיה של המעי"],
      ["AFP נמוך", "תסמונת דאון · טריזומיה 18", "חריגות בכרומוזומי המין · טריפלואידיה (גם hCG ואסטריול נמוכים)"]];
    return `<figure class="figbox"><figcaption class="figt">חלבון עוברי אלפא (AFP) בדם האם</figcaption><div class="pairs">${rows.map(([a, b, c]) =>
      `<div class="pr"><b>${a}</b><span>${b}</span><span>${c}</span></div>`).join("")}</div>
      <p class="cap">על פי ${cite([{ s: "EMB", p: 163, q: "AFP levels increase in amniotic fluid" }, { s: "EMB", p: 163, q: "AFP concentrations decrease" }])}</p></figure>`;
  },
  /* amniocentesis vs CVS */
  tests() {
    const rows = [["דיקור מי שפיר", "20 עד 30 מ\"ל נוזל · בדרך כלל משבוע 14", "תרבית 8 עד 14 יום · אובדן עובר 1%"],
      ["דגימת סיסי שליה", "5 עד 30 מ\"ג רקמה · דרך הבטן או הנרתיק", "תרבית 2 עד 3 ימים · סיכון אובדן פי 2 בערך"]];
    return `<figure class="figbox"><figcaption class="figt">דיקור מי שפיר מול דגימת סיסי שליה</figcaption><div class="pairs">${rows.map(([a, b, c]) =>
      `<div class="pr"><b>${a}</b><span>${b}</span><span>${c}</span></div>`).join("")}</div>
      <p class="cap">על פי ${cite([{ s: "EMB", p: 163, q: "not usually performed before 14 weeks gestation" }, { s: "EMB", p: 164, q: "twofold greater than with amniocentesis" }])}</p></figure>`;
  },
  /* heart tube segments and what they become */
  hsegs() {
    return timeline("חלקי צינור הלב ומה הם יוצרים", [
      ["טרונקוס (truncus arteriosus)", "שורשי אבי העורקים ועורק הריאה"], ["קונוס (conus cordis)", "דרכי היציאה של שני החדרים"],
      ["השליש הקרוב של הבולבוס", "החלק המרושת של חדר ימין"], ["החדר הראשוני", "חדר שמאל"], ["הפרוזדור המשותף", "הפרוזדורים"],
      ["הסינוס הוורידי (קרן ימין)", "החלק החלק של הפרוזדור הימני"]
    ], [{ s: "EMB", p: 227, q: "This portion will form the trabeculated part of the right" }, { s: "EMB", p: 233, q: "to form the smooth-walled part of the right atrium" }]);
  },
  /* atrial septation */
  atrsep() {
    return timeline("כך נוצרת המחיצה בין הפרוזדורים", [
      ["סוף שבוע 4", "המחיצה הראשונה יורדת מהתקרה. מתחתיה הפתח הראשון."],
      ["אחר כך", "הכריות סוגרות את הפתח הראשון. מות תאים פותח את הפתח השני."],
      ["המחיצה השנייה", "קפל שאינו שלם. הפתח שהוא משאיר: הנקב הסגלגל."],
      ["אחרי הלידה", "הלחץ בפרוזדור השמאלי עולה, והמחיצות נצמדות. איחוי בתוך כשנה."]
    ], [{ s: "EMB", p: 238, fig: "11.14" }]);
  },
  /* tetralogy of Fallot */
  fallot() {
    return timeline("טטרלוגיה של פאלו: ארבעה רכיבים", [
      ["1", "היצרות דרך היציאה של חדר ימין"], ["2", "פגם גדול במחיצה בין החדרים"], ["3", "אבי עורקים רוכב מעל הפגם"], ["4", "עיבוי דופן חדר ימין"]
    ], [{ s: "EMB", p: 252, fig: "11.29" }]);
  },
  /* aortic arch derivatives */
  arches() {
    return timeline("מה נשאר מקשתות אבי העורקים", [
      ["I", "העורק המקסילרי (חלק קטן)"], ["II", "עורקי ההיואיד והסטפדיוס"], ["III", "עורק התרדמה המשותף וראשית הפנימי"],
      ["IV", "משמאל: קשת אבי העורקים. מימין: ראשית העורק התת־בריחי"], ["V", "לא נוצרת או נסוגה"],
      ["VI", "עורקי הריאה. משמאל גם צינור העורקים"]
    ], [{ s: "EMB", p: 257, fig: "11.35" }]);
  },
  /* fetal circulation path */
  fcircpath() {
    return timeline("דרכו של הדם בעובר", [
      ["וריד הטבור", "מהשליה, כ־80% רוויון חמצן"], ["צינור הוורידים", "עוקף את הכבד"], ["הווריד הנבוב התחתון", "ערבוב עם דם מהגפיים התחתונות"],
      ["הנקב הסגלגל", "מהפרוזדור הימני לשמאלי"], ["אבי העורקים העולה", "ללב ולמוח"],
      ["צינור העורקים", "דם מעורק הריאה לאבי העורקים היורד"], ["עורקי הטבור", "חזרה לשליה, כ־58%"]
    ], [{ s: "EMB", p: 268, fig: "11.47" }]);
  },
  /* fetal structures and their adult remnants */
  remnants() {
    return timeline("מה נשאר מקיצורי הדרך אחרי הלידה", [
      ["וריד הטבור", "ליגמנטום טרס (ligamentum teres hepatis)"], ["צינור הוורידים", "ליגמנטום ונוזום (ligamentum venosum)"],
      ["צינור העורקים", "ליגמנטום ארטריוזום (ligamentum arteriosum)"], ["הנקב הסגלגל", "נסגר; ב־20% נשאר פתוח לבדיקה"],
      ["עורקי הטבור", "רצועות הטבור המדיאליות; החלק הקרוב: העורקים הוסיקליים העליונים"]
    ], [{ s: "EMB", p: 270, fig: "11.48" }]);
  },
  /* Table 12.1: lung maturation */
  lungmat() {
    return timeline("שלבי הבשלת הריאות", [
      ["שבועות 5–16", "דמוי בלוטה: סימפונוני קצה, אין נאדיות"], ["שבועות 16–26", "תעלות: סימפונוני נשימה וצינורות נאדיות"],
      ["שבוע 26 עד הלידה", "שקי קצה: נאדיות ראשוניות, נימים צמודים"], ["חודש 8 עד הילדות", "נאדיות בוגרות"]
    ], [{ s: "EMB", p: 281, tab: "12.1" }]);
  },
  /* the three kidney systems */
  kidneys3() {
    return timeline("שלוש מערכות הכליה, מהראש לזנב", [
      ["פרונפרוס (pronephros)", "באזור הצוואר. שרידי, נעלם עד סוף שבוע 4"],
      ["מזונפרוס (mesonephros)", "בחזה ובמותניים. אולי מתפקד זמן קצר; בזכר צינוריו נשארים כדרכי הזרע"],
      ["מטנפרוס (metanephros)", "באגן. הכליה הקבועה: ניצן השופכן יוצר את מערכת האיסוף, והמזודרם המטנפרי את הנפרונים"]
    ], [{ s: "EMB", p: 322, fig: "14.1" }]);
  },
  /* sex differentiation of the gonad */
  sexdiff() {
    return timeline("מהגונדה האדישה לאשך או לשחלה", [
      ["עד שבוע 7", "גונדה אדישה: חבלי מין ראשוניים, תאי נבט הגיעו בשבוע 6"],
      ["XY: עם SRY", "חבלי אשך (ליבה), טוניקה אלבוגינאה, אין חבלי קליפה"],
      ["XX: בלי SRY", "DAX1 ו־WNT4: חבלי קליפה, חבלי הליבה נעלמים, אין טוניקה אלבוגינאה"]
    ], [{ s: "EMB", p: 340, fig: "14.21" }]);
  },
  /* fate of the genital ducts */
  ducts() {
    return timeline("מה נוצר מצינורות המין", [
      ["צינור מזונפרי בזכר (טסטוסטרון)", "אפידידימיס, צינור הזרע, צינור השפיכה"],
      ["צינור מזונפרי בנקבה", "נסוג; שאריות: אפואופורון, פרואופורון, ציסטת גרטנר"],
      ["צינור פרה־מזונפרי בנקבה (אסטרוגנים)", "חצוצרות, רחם, צוואר הרחם, החלק העליון של הנרתיק"],
      ["צינור פרה־מזונפרי בזכר (MIS)", "נסוג; שארית: תוספתן האשך"]
    ], [{ s: "EMB", p: 342, fig: "14.24" }, { s: "EMB", p: 345, fig: "14.27" }]);
  },
  /* homologies of the external genitalia */
  homolog() {
    return timeline("השלב האדיש, ומה נוצר בכל מין", [
      ["פקעת המין", "זכר: הפאלוס (הפין). נקבה: הדגדגן"],
      ["קפלי השופכה", "זכר: נסגרים לשופכת הפין. נקבה: השפתיים הקטנות"],
      ["נפיחויות המין", "זכר: שק האשכים. נקבה: השפתיים הגדולות"],
      ["חריץ השופכה", "זכר: נסגר. נקבה: פרוזדור הנרתיק"]
    ], [{ s: "EMB", p: 350, fig: "14.34" }]);
  },
  /* testis descent */
  tdescent() {
    return timeline("ירידת האשך (שבועות היריון, כפי שבספר)", [
      ["בערך שבוע 12", "האשך באזור המפשעה"], ["עד שבוע 28", "עובר בתעלת המפשעה"], ["עד שבוע 33", "בשק האשכים"],
      ["בלידה", "97% בשק האשכים; ברוב השאר הירידה מסתיימת עד גיל 3 חודשים"]
    ], [{ s: "EMB", p: 358, fig: "14.40" }, { s: "EMB", p: 359, q: "In 97% of male newborns" }]);
  },
  /* brain vesicles */
  vesicles() {
    return timeline("משלוש שלפוחיות לחמש, ומה כל אחת יוצרת", [
      ["טלנצפלון (מוח קדמי)", "ההמיספרות; חלל: החדרים הצדדיים"],
      ["דיאנצפלון (מוח קדמי)", "התלמוס, ההיפותלמוס, האונה האחורית של יותרת המוח, גביע העין; חלל: החדר השלישי"],
      ["מזנצפלון (מוח תיכון)", "הגבעות ורגלי המוח; חלל: אמת המים של סילביוס"],
      ["מטנצפלון (מוח אחורי)", "הגשר והמוחון; חלל: החדר הרביעי"],
      ["מיאלנצפלון (מוח אחורי)", "המוח המוארך; חלל: החדר הרביעי"]
    ], [{ s: "EMB", p: 437, fig: "19.5" }]);
  },
  /* level of the spinal cord */
  cordlevel() {
    return timeline("קצה חוט השדרה עולה", [
      ["החודש השלישי", "החוט לאורך כל עמוד השדרה"], ["בלידה", "קצה החוט בגובה L3"],
      ["במבוגר", "קצה החוט ב־L2 עד L3; שק הדורה עד S2"], ["ניקור מותני", "בגובה מותני נמוך, מתחת לקצה החוט"]
    ], [{ s: "EMB", p: 445, fig: "19.13" }, { s: "EMB", p: 444, q: "the needle is inserted at the lower lumbar level" }]);
  },
  /* types of spina bifida */
  ntd() {
    return timeline("סוגי שדרה שסועה, מהקל לחמור", [
      ["סמויה (occulta)", "פגם בקשתות מכוסה בעור, לרוב עם כתם שיער; כ־10% מהאנשים"],
      ["עם מנינגוצלה", "שק של קרומים ונוזל"],
      ["עם מנינגומיאלוצלה", "שק עם רקמת עצב; חסר נוירולוגי"],
      ["רקיסכיזיס", "קפלי העצבים לא התרוממו; רקמת עצב שטוחה וחשופה"]
    ], [{ s: "EMB", p: 447, fig: "19.15" }]);
  },
  /* pituitary: two origins */
  pituitary() {
    return timeline("בלוטת יותרת המוח: שני מקורות", [
      ["כיס רטקה (מחלל הפה)", "בשבוע 3 בערך; מתנתק מהפה עד סוף החודש השני"],
      ["הדופן הקדמית", "האונה הקדמית (adenohypophysis) ו־pars tuberalis"], ["הדופן האחורית", "pars intermedia"],
      ["האינפונדיבולום (מהדיאנצפלון)", "הגבעול והאונה האחורית (neurohypophysis)"]
    ], [{ s: "EMB", p: 457, fig: "19.26" }]);
  },
  /* cranial defects at a glance */
  cranialdef() {
    return timeline("מומי מוח וגולגולת: שכיחות לפי הספר", [
      ["אננצפליה", "1 ל־1500; פי 4 בבנות; ריבוי מי שפיר; עד 70% ניתן למניעה בחומצה פולית"],
      ["מנינגוצלה ומנינגואנצפלוצלה", "1 ל־2000; פגם בעצם העורף"],
      ["הולופרוזנצפליה", "1 ל־15,000 לידות חי; 1 ל־250 בהפלות מוקדמות"],
      ["הידרוצפלוס", "לרוב חסימה של אמת המים"]
    ], [{ s: "EMB", p: 468, q: "Anencephaly is a common abnormality (1/1500)" }, { s: "EMB", p: 468, q: "These defects occur in 1/2000 births" }, { s: "EMB", p: 467, q: "HPE occurs in 1 in 15,000 live births" }]);
  },
  /* suprarenal gland */
  adrenal() {
    return timeline("בלוטת יותרת הכליה: שני מקורות", [
      ["קליפה עוברית (שבוע 5)", "תאים גדולים מהמזותל; נסוגה אחרי הלידה"], ["קליפה סופית", "גל שני של תאים קטנים; מבנה בוגר בגיל ההתבגרות"],
      ["לשד", "תאי ציצת העצבים: התאים הכרומפיניים"]
    ], [{ s: "EMB", p: 478, fig: "19.44" }]);
  },
  /* divisions of the gut */
  gutparts() {
    return timeline("ארבעת חלקי צינור העיכול ועורקיהם", [
      ["מעי לועי", "הלוע ובלוטותיו (פרק 15)"],
      ["מעי קדמי (העורק הצליאקי)", "הוושט, הקנה והריאות, הקיבה, התריסריון עד צינור המרה; הכבד, הלבלב ודרכי המרה"],
      ["מעי אמצעי (העורק המזנטרי העליון)", "התריסריון הרחוק עד שני שלישים מהמעי הרוחבי"],
      ["מעי אחורי (העורק המזנטרי התחתון)", "השליש הרחוק של המעי הרוחבי עד החלק העליון של תעלת פי הטבעת"]
    ], [{ s: "EMB", p: 286, fig: "13.1" }, { s: "EMB", p: 305, fig: "13.24" }]);
  },
  /* rotation of the stomach */
  stomachrot() {
    return timeline("כך מסתובבת הקיבה", [
      ["שבוע 4", "הרחבה של המעי הקדמי באמצע הגוף"],
      ["סיבוב סביב הציר האורכי", "90 מעלות עם כיוון השעון: הצד השמאלי פונה קדימה (הוואגוס השמאלי לדופן הקדמית)"],
      ["גדילה לא שווה", "הדופן האחורית גדלה מהר: העקמומיות הגדולה"],
      ["סיבוב סביב ציר קדמי־אחורי", "השוער ימינה ולמעלה, הקרדיה שמאלה ומעט למטה"]
    ], [{ s: "EMB", p: 292, fig: "13.8" }]);
  },
  /* liver weight */
  liverwt() {
    return timeline("הכבד של העובר", [
      ["אמצע שבוע 3", "ניצן הכבד יוצא מהמעי הקדמי"], ["שבוע 10", "כ־10% ממשקל הגוף; ייצור דם"],
      ["שבוע 12 בערך", "ייצור מרה; תוכן המעי ירוק כהה"], ["בלידה", "כ־5% ממשקל הגוף; נשארים איים קטנים לייצור דם"]
    ], [{ s: "EMB", p: 300, q: "In the 10th week of development the weight of the liver" }, { s: "EMB", p: 297, fig: "13.15" }]);
  },
  /* pancreas buds */
  pancreas() {
    return timeline("הלבלב: שני ניצנים", [
      ["ניצן גבי", "רוב הבלוטה; החלק הקרוב של צינורו: הצינור הנוסף (סנטוריני)"],
      ["ניצן בטני", "הזיז האונקינטי והחלק התחתון של הראש; צינורו: חלק מהצינור הראשי (וירסונג)"],
      ["חודש 3", "איי לנגרהנס"], ["חודש 5 בערך", "הפרשת אינסולין"]
    ], [{ s: "EMB", p: 303, fig: "13.22" }]);
  },
  /* midgut herniation and rotation */
  midgut() {
    return timeline("המעי האמצעי: יציאה, סיבוב וחזרה", [
      ["שבוע 6", "בקע פיזיולוגי לחבל הטבור; סיבוב של כ־90 מעלות נגד כיוון השעון"],
      ["בזמן הבקע", "הג׳גונום והאילאום מתפתלים"], ["שבוע 10", "חזרה לבטן; עוד 180 מעלות (סך הכול 270)"],
      ["אחרון לחזור", "ניצן המעי העיוור, שיורד לגומה הכסלית הימנית"]
    ], [{ s: "EMB", p: 306, fig: "13.26" }, { s: "EMB", p: 308, fig: "13.27" }]);
  },
  /* omphalocele vs gastroschisis */
  wall() {
    return timeline("אומפלוצלה מול גסטרוסכיזיס", [
      ["מיקום", "אומפלוצלה: דרך טבעת הטבור. גסטרוסכיזיס: לצד הטבור, לרוב מימין"],
      ["כיסוי", "אומפלוצלה: אמניון. גסטרוסכיזיס: אין כיסוי"],
      ["שכיחות", "אומפלוצלה: 2.5 ל־10,000. גסטרוסכיזיס: 1 ל־10,000, בעלייה"],
      ["מומים נלווים", "אומפלוצלה: מומי לב, צינור עצבי, כרומוזומים; תמותה 25%. גסטרוסכיזיס: לרוב אין; הישרדות מצוינת"]
    ], [{ s: "EMB", p: 311, fig: "13.31" }, { s: "EMB", p: 310, q: "Omphalocele occurs in 2.5/10,000 births" }]);
  },
  /* cloaca */
  cloaca() {
    return timeline("חלוקת הקלואקה", [
      ["חלק אחורי", "תעלת פי הטבעת והחלחולת (המעי האחורי)"], ["חלק קדמי", "הסינוס האורוגניטלי (עם האלנטואיס)"],
      ["סוף שבוע 7", "קרום הקלואקה נקרע; קצה המחיצה יוצר את גוף החיץ"], ["שבוע 9", "החלק התחתון של תעלת פי הטבעת נפתח שוב"]
    ], [{ s: "EMB", p: 315, fig: "13.36" }]);
  },
  /* newborn skull */
  fontanelles() {
    return timeline("גולגולת היילוד: תפרים ומרפסים", [
      ["תפרים", "רקמת חיבור בין העצמות השטוחות; הסגיטלי מציצת העצבים, הכלילי מהמזודרם"],
      ["מרפס קדמי", "מפגש שתי עצמות הקודקוד ושתי עצמות המצח; נסגר באמצע השנה השנייה בערך"],
      ["מרפס אחורי", "נסגר כ־3 חודשים אחרי הלידה"],
      ["בלידה", "העצמות חופפות (molding) וחוזרות למקומן זמן קצר אחר כך"]
    ], [{ s: "EMB", p: 174, fig: "8.4" }, { s: "EMB", p: 174, q: "Sutures and fontanelles allow the bones of the skull to overlap" }]);
  },
  /* craniosynostosis shapes */
  synost() {
    return timeline("קרניוסינוסטוזיס: איזה תפר נסגר מוקדם", [
      ["סגיטלי (57%)", "גולגולת ארוכה וצרה (scaphocephaly)"], ["כלילי", "גולגולת קצרה וגבוהה (acrocephaly)"],
      ["כלילי ולמדואידי בצד אחד", "גולגולת א־סימטרית (plagiocephaly)"]
    ], [{ s: "EMB", p: 179, fig: "8.8" }]);
  },
  /* limb timeline */
  limbtl() {
    return timeline("התפתחות הגפיים", [
      ["סוף שבוע 4", "ניצני הגפיים; הרכס הקודקודי"], ["שבוע 6", "כפות ידיים ורגליים; מודלים ראשונים של סחוס"],
      ["שבוע 7 (כך בספר)", "סיבוב: היד החוצה, הרגל פנימה"], ["יום 48 עד 56", "האצבעות נפרדות"],
      ["שבוע 12", "מרכזי התגרמות ראשוניים בכל העצמות הארוכות"]
    ], [{ s: "EMB", p: 183, fig: "8.12" }, { s: "EMB", p: 185, fig: "8.14" }]);
  },
  /* limb defects */
  limbdef() {
    return timeline("מומי גפיים ואצבעות", [
      ["אמליה / מרומליה", "היעדר מלא / חלקי של גף"], ["פוקומליה", "כפות מחוברות לגוף בלי עצמות ארוכות"],
      ["פולידקטיליה", "אצבעות נוספות; לרוב דו־צדדית"], ["סינדקטיליה", "אצבעות מאוחות; 1 ל־2000 לידות"],
      ["רצועות אמניון", "טבעות לחץ וקטיעות"]
    ], [{ s: "EMB", p: 190, fig: "8.18" }, { s: "EMB", p: 191, fig: "8.19" }]);
  },
  /* chapter 9: where muscles come from */
  musclesrc() {
    return timeline("מאיפה מגיע כל שריר", [
      ["סומיטים: מיוטום (אפימר)", "שרירי הגב; ענף אחורי של עצב השדרה"], ["סומיטים: היפומר", "שרירי דופן הגוף והגפיים; ענף קדמי"],
      ["סומיטומרים וסומיטים", "שרירי הראש: עין, לשון, קשתות הלוע"], ["מזודרם קרביי", "שריר הלב והשריר החלק בדופן המעי"],
      ["אקטודרם", "שרירי האישון; שריר בבלוטות החלב והזיעה"]
    ], [{ s: "EMB", p: 200, fig: "9.1" }, { s: "EMB", p: 204, tab: "9.1" }]);
  },
  /* chapter 10: four sources of the diaphragm */
  diaphragm() {
    return timeline("ארבעה מקורות לסרעפת", [
      ["המחיצה הרוחבית", "הגיד המרכזי"], ["שני הקרומים צדר־צפק", "סוגרים את התעלות; שבוע 5 עד 7"],
      ["דופן הגוף", "שוליים שריריים בהיקף"], ["המזנטריום של הוושט", "רגלי הסרעפת"],
      ["עצבוב", "העצבים הפרניים, C3 עד C5"]
    ], [{ s: "EMB", p: 218, fig: "10.6" }]);
  },
  /* chapter 18: epidermis layers over time */
  epidermis() {
    return timeline("האפידרמיס נבנה בשכבות", [
      ["בהתחלה", "שכבה אחת של אקטודרם"], ["תחילת החודש השני", "פרידרם מעל שכבת הבסיס"],
      ["אחר כך", "שכבת ביניים שלישית"], ["שלושת החודשים הראשונים", "מלנוציטים מציצת העצבים נכנסים"],
      ["סוף החודש הרביעי", "ארבע שכבות: בסיס, קוצנית, גרגירית, קרנית"], ["בלידה", "ורניקס מכסה את העור"]
    ], [{ s: "EMB", p: 428, fig: "18.1" }]);
  },
  /* chapter 18: mammary line */
  mammaryline() {
    return timeline("קו החלב: מרצועה לפטמה", [
      ["שבוע 7", "קו החלב: מבסיס היד עד אזור הרגל, בכל צד"], ["זמן קצר אחר כך", "רובו נעלם; נשאר חלק קטן בחזה"],
      ["החלק שנשאר", "16 עד 24 שלוחות וניצנים"], ["סוף ההיריון", "צינורות חלב ונאדיות; נפתחים לגומה"],
      ["אחרי הלידה", "הגומה הופכת לפטמה"], ["שריד של הקו", "פטמה נוספת, לרוב בבית השחי"]
    ], [{ s: "EMB", p: 431, fig: "18.4" }]);
  },
  /* chapter 17: eye timeline (weeks of development as the book states them) */
  eyetl() {
    return timeline("התפתחות העין", [
      ["יום 22", "חריצי העין בצדי המוח הקדמי"], ["סוף שבוע 4", "שלפוחיות העין נוגעות באקטודרם; פלקודת העדשה"],
      ["שבוע 5", "שלפוחית העדשה מתנתקת; העין מוקפת מזנכים"], ["שבוע 7", "סדק הדמית נסגר; סיבי העדשה הראשוניים מגיעים לדופן הקדמית"],
      ["התקופה העוברית", "כלי הזגוגית נעלמים; נשאר העורק המרכזי של הרשתית"]
    ], [{ s: "EMB", p: 416, fig: "17.1" }, { s: "EMB", p: 422, fig: "17.8" }]);
  },
  /* chapter 16: three parts of the ear and their origins */
  earparts() {
    return timeline("שלושה חלקים, שלושה מקורות", [
      ["אוזן פנימית", "פלקודת האוזן (אקטודרם), יום 22 בערך"], ["חלק בטני", "שקיק וצינור השבלול: שמיעה"],
      ["חלק גבי", "אוטריקולוס ותעלות חצי־מעגליות: שיווי משקל"], ["אוזן תיכונה", "כיס הלוע הראשון (אנדודרם); עצמות מהקשתות 1 ו־2"],
      ["אוזן חיצונית", "סדק הלוע הראשון; אפרכסת משש בליטות"]
    ], [{ s: "EMB", p: 406, fig: "16.3" }, { s: "EMB", p: 410, fig: "16.7" }]);
  },
  /* chapter 15: arch derivatives (Table 15.1) */
  archtable() {
    return timeline("קשתות הלוע: עצב, שריר ושלד", [
      ["קשת 1 · עצב V", "שרירי הלעיסה; פטיש, סדן, לסתות"], ["קשת 2 · עצב VII", "הבעת פנים; ארכובה, חלק עליון של עצם הלשון"],
      ["קשת 3 · עצב IX", "stylopharyngeus; חלק תחתון של עצם הלשון"], ["קשת 4 · עצב X (גרוני עליון)", "מכווצי הלוע, cricothyroid; סחוסי הגרון"],
      ["קשת 6 · עצב X (גרוני חוזר)", "שרירי הגרון הפנימיים; סחוסי הגרון"]
    ], [{ s: "EMB", p: 366, tab: "15.1" }]);
  },
  /* chapter 15: pouch derivatives */
  pouches() {
    return timeline("מה יוצא מכל כיס לוע", [
      ["כיס 1", "חלל התוף וחצוצרת השמע"], ["כיס 2", "שקד החיך וגומת השקד"],
      ["כיס 3", "יותרת התריס התחתונה (גבי) והתימוס (בטני)"], ["כיס 4", "יותרת התריס העליונה"],
      ["כיס 5", "הגוף האולטימוברנכיאלי: תאי C"], ["סדק 1", "תעלת השמע החיצונית; שאר הסדקים נעלמים"]
    ], [{ s: "EMB", p: 373, fig: "15.10" }, { s: "EMB", p: 374, fig: "15.11" }]);
  },
  /* chapter 15: tongue innervation */
  tongue() {
    return timeline("הלשון: מקור ועצב לכל חלק", [
      ["שני השלישים הקדמיים", "קשת 1; תחושה V, טעם chorda tympani (VII)"], ["השליש האחורי", "קשתות 2–4; תחושה וטעם IX"],
      ["המכסה והחלק האחורי ביותר", "קשת 4; עצב גרוני עליון (X)"], ["שרירי הלשון", "סומיטים עורפיים; עצב XII"]
    ], [{ s: "EMB", p: 383, fig: "15.17" }]);
  },
  /* chapter 15: thyroid descent */
  thyroid() {
    return timeline("ירידת בלוטת התריס", [
      ["התחלה", "רצפת הלוע, בגומה העיוורת"], ["ירידה", "לפני הלוע, עצם הלשון וסחוסי הגרון; צינור התריס־לשון"],
      ["שבוע 7", "לפני קנה הנשימה: מצר ושתי אונות"], ["סוף החודש השלישי", "מתחילה לפעול: זקיקים עם קולואיד"],
      ["שרידים", "ציסטה בקו האמצע; רקמת תריס בבסיס הלשון"]
    ], [{ s: "EMB", p: 384, fig: "15.18" }]);
  },
  /* chapter 15: facial prominences (Table 15.2) */
  faceprom() {
    return timeline("מאיזו בליטה נוצר כל חלק בפנים", [
      ["מצח־אף (אחת)", "מצח, גשר האף"], ["לסת עליונה (זוג)", "לחיים, החלק הצדי של השפה העליונה"],
      ["אף אמצעית (זוג)", "פילטרום, רכס וקצה האף, חותכות, חך ראשוני"], ["אף צדית (זוג)", "כנפי האף"],
      ["לסת תחתונה (זוג)", "השפה התחתונה והלסת התחתונה"]
    ], [{ s: "EMB", p: 389, tab: "15.2" }]);
  },
  /* chapter 15: tooth development */
  teethtl() {
    return timeline("התפתחות השן", [
      ["שבוע 6", "רכס השיניים; 10 ניצנים בכל לסת"], ["כובע ופעמון", "אודונטובלסטים (דנטין), אמלובלסטים (אמייל)"],
      ["חודש 3", "ניצני השיניים הקבועות"], ["שורש", "צמנט ורצועה פריודונטלית"],
      ["6 עד 24 חודשים אחרי הלידה", "בקיעת שיני החלב"], ["גיל 6 בערך", "השיניים הקבועות מתחילות לגדול"]
    ], [{ s: "EMB", p: 396, fig: "15.31" }, { s: "EMB", p: 397, fig: "15.32" }]);
  },
  /* one primary germ cell through meiosis I and II: the woman keeps one oocyte (plus three polar bodies),
     the man gets four sperm. Numbers are chromosomes per cell. */
  meiosis() {
    const cell = (x, y, r, txt, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="currentColor" stroke-opacity=".35"/>` +
      (txt ? `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="${r > 12 ? 13 : 10}" font-weight="700" fill="var(--paper)">${txt}</text>` : "");
    const F = "var(--pri)", M = "var(--acc)", P = "var(--soft)";
    const row = (y, t) => `<text x="180" y="${y}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".8">${t}</text><path d="M180 ${y + 5}v10" stroke="currentColor" opacity=".5"/>`;
    return `<figure class="figbox"><figcaption class="figt">מיוזה: מתא אחד ל־4 תאים, עם 23 כרומוזומים בכל אחד</figcaption>
    <svg class="fig" viewBox="0 0 360 290" role="img" aria-label="אצל האישה: ביצית ראשונית אחת נותנת ביצית אחת ושלושה גופיפי קוטב. אצל הגבר: זרעון ראשוני אחד נותן ארבעה תאי זרע, שניים עם X ושניים עם Y.">
      <text x="270" y="18" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">אצל האישה</text>
      <text x="90" y="18" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">אצל הגבר</text>
      ${cell(270, 55, 24, "46", F)}${cell(90, 55, 18, "46", M)}
      <text x="270" y="96" text-anchor="middle" font-size="12" fill="currentColor">ביצית ראשונית</text>
      <text x="90" y="96" text-anchor="middle" font-size="12" fill="currentColor">זרעון ראשוני</text>
      ${row(112, "מיוזה I")}
      ${cell(282, 152, 21, "23", F)}${cell(240, 160, 8, "", P)}${cell(112, 152, 14, "23", M)}${cell(68, 152, 14, "23", M)}
      <text x="235" y="185" text-anchor="middle" font-size="11" fill="currentColor">גופיף קוטב</text>
      ${row(200, "מיוזה II")}
      ${cell(282, 240, 21, "23", F)}${cell(244, 226, 7, "", P)}${cell(240, 246, 7, "", P)}${cell(256, 262, 7, "", P)}
      ${[30, 70, 110, 150].map((x, i) => cell(x, 240, 12, i < 2 ? "X" : "Y", M)).join("")}
      <text x="270" y="282" text-anchor="middle" font-size="12" fill="currentColor">ביצית אחת + 3 גופיפי קוטב</text>
      <text x="90" y="282" text-anchor="middle" font-size="12" fill="currentColor">4 תאי זרע</text>
    </svg>
    <p class="cap">המספר בעיגול: מספר הכרומוזומים בתא. בתחילת מיוזה I כל כרומוזום כבר מוכפל לשתי כרומטידות. על פי ${cite([{ s: "EMB", p: 6, q: "the other three, the polar bodies" }, { s: "EMB", p: 8, fig: "1.4" }])}</p></figure>`;
  },
  /* nondisjunction: normal separation vs. a pair that fails to separate in meiosis I */
  nondis() {
    const c = (x, y, n, fill) => `<circle cx="${x}" cy="${y}" r="17" fill="${fill}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--paper)">${n}</text>`;
    const a = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="currentColor" opacity=".45"/>`;
    const N = "var(--pri)", B = "var(--acc)";
    return `<figure class="figbox"><figcaption class="figt">אי־היפרדות: מאיפה מגיעים 47 ו־45</figcaption>
    <svg class="fig" viewBox="0 0 360 230" role="img" aria-label="בחלוקה תקינה כל תא מין מקבל 23 כרומוזומים, ואחרי הפריה יש 46. באי־היפרדות תא אחד מקבל 24 והשני 22. אחרי הפריה עם תא מין תקין: 47, טריזומיה, או 45, מונוזומיה.">
      <text x="270" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">חלוקה תקינה</text>
      <text x="90" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">אי־היפרדות</text>
      ${a(270, 58, 240, 92)}${a(270, 58, 300, 92)}${a(90, 58, 60, 92)}${a(90, 58, 120, 92)}
      ${c(270, 42, 46, N)}${c(90, 42, 46, N)}
      ${c(300, 108, 23, N)}${c(240, 108, 23, N)}${c(120, 108, 24, B)}${c(60, 108, 22, B)}
      <text x="180" y="112" text-anchor="middle" font-size="11" fill="currentColor" opacity=".8">תאי מין</text>
      <text x="180" y="150" text-anchor="middle" font-size="11" fill="currentColor" opacity=".8">+ תא מין תקין (23)</text>
      ${a(300, 126, 300, 172)}${a(240, 126, 240, 172)}${a(120, 126, 120, 172)}${a(60, 126, 60, 172)}
      ${c(300, 188, 46, N)}${c(240, 188, 46, N)}${c(120, 188, 47, B)}${c(60, 188, 45, B)}
      <text x="120" y="222" text-anchor="middle" font-size="12" fill="currentColor">טריזומיה</text>
      <text x="60" y="222" text-anchor="middle" font-size="12" fill="currentColor">מונוזומיה</text>
      <text x="270" y="222" text-anchor="middle" font-size="12" fill="currentColor">זיגוטה תקינה</text>
    </svg>
    <p class="cap">על פי ${cite([{ s: "EMB", p: 8, q: "one cell receives 24 chromosomes" }, { s: "EMB", p: 9, fig: "1.5" }])}</p></figure>`;
  },
  /* the oocyte's long wait, as a vertical timeline */
  oolife() {
    return timeline("הדרך הארוכה של הביצית (חודשי ההתפתחות לפני הלידה)", [
      ["חודש 3 להתפתחות", "אווגוניה באשכולות. חלקם הופכים לביציות ראשוניות ונעצרים בפרופאזה של מיוזה I."],
      ["חודש 5 להתפתחות", "שיא: כ־7 מיליון תאי נבט בשחלה. מתחיל ניוון."],
      ["חודש 7 להתפתחות", "רוב האווגוניה התנוונו. כל הביציות הראשוניות בפרופאזה של מיוזה I."],
      ["לידה", "700,000 עד 2 מיליון ביציות ראשוניות, עצורות בשלב הדיפלוטן."],
      ["התבגרות", "כ־400,000 ביציות. פחות מ־500 ישתחררו בביוץ במשך החיים."],
      ["לקראת ביוץ", "עליית LH: מיוזה I מסתיימת. עצירה במטפאזה של מיוזה II, כ־3 שעות לפני הביוץ."],
      ["הפריה", "רק אז מיוזה II מסתיימת. בלי הפריה, הביצית מתנוונת כ־24 שעות אחרי הביוץ."]
    ], [{ s: "EMB", p: 20, q: "estimated at 7 million" }, { s: "EMB", p: 21, q: "700,000 to 2 million" }, { s: "EMB", p: 24, q: "arrests in metaphase approximately 3 hours before ovulation" }]);
  },
  /* the first week, timed from fertilization */
  week1() {
    return timeline("השבוע הראשון, מההפריה", [
      ["הפריה", "באמפולה של החצוצרה, כ־12 עד 24 שעות אחרי הביוץ."],
      ["כ־30 שעות", "שני תאים."],
      ["כ־40 שעות", "ארבעה תאים."],
      ["כ־3 ימים", "מורולה, 12 עד 16 תאים."],
      ["כ־4 ימים", "מורולה מאוחרת מגיעה לחלל הרחם. הזונה פלוצידה נעלמת בסוף היום הרביעי."],
      ["כ־4.5 ימים", "בלסטוציסט מוקדם."],
      ["כ־6 ימים", "תחילת ההשרשה ברירית הרחם."]
    ], [{ s: "EMB", p: 45, fig: "2.11" }, { s: "EMB", p: 42, fig: "2.8" }]);
  },
  /* endometrial phases on the cycle-day axis of the book's Fig. 2.12 (days of the cycle) */
  cycle() {
    const X0 = 344, X1 = 16, d = (X0 - X1) / 28, x = n => X0 - n * d;
    const seg = (a, b, fill, label, y) => `<rect x="${x(b)}" y="40" width="${(b - a) * d}" height="26" fill="${fill}"/>` +
      `<text x="${(x(a) + x(b)) / 2}" y="${y}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${label}</text>`;
    return `<figure class="figbox"><figcaption class="figt">רירית הרחם לאורך המחזור (ימי המחזור)</figcaption>
    <svg class="fig" viewBox="0 0 360 120" role="img" aria-label="ימים 0 עד 4: שלב הווסת. ימים 4 עד 14: השלב השגשוגי. ימים 14 עד 28: שלב ההפרשה. לפי ציר הימים באיור 2.12 בספר.">
      ${seg(0, 4, "var(--acc)", "וסת", 30)}${seg(4, 14, "light-dark(#e7c6ef,#5a3a66)", "שגשוגי", 30)}${seg(14, 28, "var(--pri)", "הפרשה", 30)}
      ${[0, 4, 14, 28].map(n => `<path d="M${x(n)} 66v6" stroke="currentColor"/><text x="${x(n)}" y="88" text-anchor="middle" font-size="12" fill="currentColor">${n}</text>`).join("")}
      <text x="180" y="110" text-anchor="middle" font-size="12" fill="currentColor" opacity=".8">השכבה הבסיסית נשארת ובונה את הרירית מחדש</text>
    </svg>
    <p class="cap">על פי ${cite([{ s: "EMB", p: 46, fig: "2.12" }, { s: "EMB", p: 47, q: "functions as the regenerative layer" }])}</p></figure>`;
  }
};
/* a vertical timeline: steps of [when, what], with the citations it is drawn from */
function timeline(title, steps, c) {
  return `<figure class="figbox"><figcaption class="figt">${esc(title)}</figcaption><ol class="tl">${steps.map(([w, t]) =>
    `<li><b>${esc(w)}</b><span>${esc(t)}</span></li>`).join("")}</ol><p class="cap">על פי ${cite(c)}</p></figure>`;
}
