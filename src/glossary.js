/* GLOSSARY: one Hebrew term per concept across the whole app.
   { he, en, d (short definition, in our own words), c (citations) }
   If no accepted Hebrew term exists, put the English term in `he` and set `noHe: 1`.
   Every term used in a lesson should be here; a term gets its entry from the pages that define it. */
const GLOSSARY = [
  { he: "הווסת התקינה האחרונה", en: "LNMP, last normal menstrual period",
    d: "נקודת ההתחלה לחישוב מועד הלידה בשיטת הרופא המיילד: 280 יום (40 שבועות) מהיום הראשון שלה.",
    c: [{ s: "EMB", p: 123, q: "obstetrician calculates the date of birth as 280 days or 40 weeks from the first day of the LNMP" }] },
  { he: "אורך קודקוד–עכוז", en: "CRL, crown-rump length",
    d: "אורך העובר מקודקוד הראש עד העכוז (\"גובה בישיבה\"), בסנטימטרים. משמש להערכת גיל העובר.",
    c: [{ s: "EMB", p: 117, q: "crown-rump length (CRL) (sitting height)" }] },
  { he: "קוטר דו־קודקודי", en: "BPD, biparietal diameter",
    d: "מדד אולטרסאונד שמשמש בדרך כלל, עם היקף ראש, היקף בטן ואורך עצם הירך, בשבועות 16 עד 30.",
    c: [{ s: "EMB", p: 123, q: "16th to 30th weeks are biparietal diameter (BPD)" }] },
  { he: "פג", en: "premature",
    d: "עובר שנולד מוקדם בהרבה מהמועד המחושב. הספר אינו מגדיר כאן גבול במספר ימים.",
    c: [{ s: "EMB", p: 123, q: "much earlier they are categorized as premature" }] },
  { he: "לאחר המועד", en: "postmature",
    d: "עובר שנולד מאוחר בהרבה מהמועד המחושב. הספר אינו מגדיר כאן גבול במספר ימים.",
    c: [{ s: "EMB", p: 123, q: "if born later, they are considered postmature" }] }
];
