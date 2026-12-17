/* SOURCES: every source the app may cite. Only sources the user has approved go here.
   id     – the short id used in citations, e.g. [EMB p. 214]
   status – "ready" (identified from the PDF, content written), "pending" (approved, PDF not yet added)
   pdf    – what the in-app viewer expects: page count when known (to warn about a wrong file).
   Citation page numbers are PDF page numbers (the page the viewer opens), unless `printed` says
   how to turn a printed page number into a PDF page. */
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
    note: "פורסם באתר משרד הבריאות. מספרי העמודים הם מספרי העמודים בקובץ."
  },
  EMB: {
    status: "pending",
    title: "ספר האמבריולוגיה (ספר חובה)",
    titleEn: "Langman's Medical Embryology (edition to be confirmed from the PDF)",
    authors: "",
    edition: "",
    year: null,
    url: "",
    pdf: { pages: null },
    note: "שם הספר, המהדורה והמחברים יירשמו כאן לאחר זיהוים מתוך קובץ ה-PDF."
  },
  ATL: {
    status: "pending",
    title: "אטלס אמבריולוגיה",
    titleEn: "Netter's Atlas of Human Embryology (edition to be confirmed from the PDF)",
    authors: "",
    edition: "",
    year: null,
    url: "",
    pdf: { pages: null },
    note: "אטלס איורים. מאושר כמקור; טרם נוסף."
  }
};
