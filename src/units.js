/* UNITS: the 12 course units of the syllabus, in its order, with hours and study units
   as printed in the programme table [SYL p. 3]. `p` is the page that describes the unit; `pq` is the unit's
   heading there when it is worded differently from the table.
   `topics` are the unit's listed contents, copied as written (only where we use them so far).
   `chapters` are the app chapters for the unit: a module id from MODULES when written,
   or {t, src, soon:1} for a chapter that is planned. */
const UNITS = [
  { n: 1, name: "מדעי יסוד מיילדותיים וסוגיות משפטיות ואתיות", hours: 48, su: 3, p: 4,
    topics: [
      "היסטוריה של המיילדות",
      "פקודת המיילדות",
      "היבטים משפטיים וחוקים רלוונטיים למיילדת, חוזרים ונהלים, סמכויות ופעולות סיעוד",
      "אפידמיולוגיה ומחקר",
      "ניהול סיכונים וניתוח אירועים קריטיים",
      "דילמות אתיות",
      "אנטומיה פיזיולוגיה של מערכת הרבייה",
      "אמבריולוגיה",
      "מבוא לגנטיקה"
    ],
    chapters: [{ t: "שאר פרקי האמבריולוגיה (פרקים 8 עד 10, 13 ו־15 עד 18 בספר)", src: "EMB", soon: 1 }] },
  { n: 2, name: "הריון ומעקב טרום לידתי", hours: 28, su: 2, p: 4 },
  { n: 3, name: "סוגיות נבחרות בבריאות האישה", hours: 20, su: 1, p: 5 },
  { n: 4, name: "מיומנויות ייעוץ, תמיכה והדרכה במהלך ההיריון, הלידה ומשכב הלידה", hours: 33, su: 2, p: 5 },
  { n: 5, name: "הלידה הפיזיולוגית", hours: 54, su: 4, p: 6 },
  { n: 6, name: "תפירת אזור החיץ", hours: 5, su: 0.5, p: 6 },
  { n: 7, name: "היולדת והיילוד במשכב הלידה", hours: 40, su: 3, p: 7 },
  { n: 8, name: "הריון בסיכון ובמצבים ייחודיים", hours: 68, su: 5, p: 7 },
  { n: 9, name: "מצבים מיוחדים בלידה", hours: 24, su: 2, p: 8 },
  { n: 10, name: "מצבי חירום במיילדות", hours: 26, su: 2, p: 9 },
  { n: 11, name: "לידת בית", hours: 4, su: 0.5, p: 9 },
  { n: 12, name: "סימולציה כהכנה להתנסות", hours: 7, su: 0.5, p: 9, pq: "סימולצית הכנה להתנסות קלינית" }
];
