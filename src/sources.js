/* SOURCES: every source the app may cite. Only sources the user has approved go here.
   id     – the short id used in citations, e.g. [EMB p. 214]
   status – "ready" (identified from the PDF, content written), "pending" (approved, PDF not yet added)
   pdf    – what the in-app viewer expects: `pages` (page count, to warn about a wrong file) and `map`,
            the printed-page to PDF-page map as [[first PDF page, its printed page], …] segments.
            Citations use the PRINTED page (what the reader sees in the book); the viewer opens
            the PDF page from the map. No map: printed page = PDF page.
   scope  – book chapters whose every heading must map to an app section (coverage check). */
const SOURCES = {
  SYL: {
    status: "ready",
    title: "השתלמות מוכרת (קורס על בסיסי) במיילדות: מבנה ותיאור תוכנית הלימודים",
    titleEn: "Accredited post-basic midwifery course: programme structure and description",
    authors: "משרד הבריאות, מינהל הסיעוד",
    edition: "תוכנית לשנת 2021",
    year: 2021,
    url: "https://www1.health.gov.il/media/ynghoidz/obstetrics-syllabus.pdf",
    pdf: { pages: 17 },
    scope: [],
    note: "פורסם באתר משרד הבריאות. מספרי העמודים הם מספרי העמודים בקובץ."
  },
  EMB: {
    status: "ready",
    title: "Langman's Medical Embryology",
    titleEn: "Langman's Medical Embryology, 9th edition",
    authors: "T. W. Sadler",
    edition: "מהדורה 9",
    year: null,
    url: "",
    pdf: { pages: 481, map: [[5, 1], [214, 211], [225, 223], [322, 321], [403, 403]] },
    scope: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
    note: "השם, המהדורה והמחבר מתוך ההקדמה (עמ' vii–viii). בעותק אין עמוד שער, ולכן שנת ההוצאה והמו\"ל אינם מופיעים בו. העותק מסתיים בעמוד המודפס 477 (פרק 19), בלי הנספח והמפתח, ובלי העמודים המודפסים 210, 222, 320 ו־402."
  },
  ATL: {
    status: "pending",
    title: "Netter's Atlas of Embryology (אטלס איורים)",
    titleEn: "Netter's Atlas of Embryology",
    authors: "",
    edition: "",
    year: null,
    url: "",
    pdf: { pages: 318 },
    scope: [],
    note: "השם מתוך נתוני הקובץ. בעותק אין עמוד שער, ולכן המחבר והמהדורה אינם מופיעים בו. 316 לוחות ב־8 פרקים לפי מערכות."
  }
};
