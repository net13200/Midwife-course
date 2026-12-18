/* MODULES: the app's chapters.
   { id, unit (0 = course intro), src, title, pages,
     concept: { what, why, c },                       – "what it is / why it matters for a midwife"
     lesson: [ { h, fig?, covers?, pts: [ { t, c } ] } ], – lesson cards; every point carries citations
     quiz:   [ { q, o, a, e, c, sec } ] }             – a = index of the correct option, sec = section heading
   A citation c is a list of { s: source id, p: PDF page, fig?: "12-3", tab?: "4-1", q?: anchor }.
   `q` is a short phrase from the source page that the highlight tool looks for; Hebrew sources
   are matched word by word. `covers` lists the source headings a section covers (coverage report).
   Question ids are "<module id>-<index>": they key saved progress, so append, never reorder. */
const MODULES = [
  {
    id: "course", unit: 0, src: "SYL", title: "מבנה הקורס", pages: "SYL 1, 3–4, 13",
    concept: {
      what: "ההשתלמות המוכרת במיילדות היא תוכנית שמכשירה אחיות מוסמכות למקצוע המיילדות.",
      why: "מבנה התוכנית קובע כמה שעות מוקדשות לכל נושא. הוא קובע גם אילו מסמכים הם חומר מחייב לבחינת הגמר.",
      c: [{ s: "SYL", p: 1, q: "נועדה להכשיר אחיות מוסמכות" }, { s: "SYL", p: 13, q: "יהיו חלק מהסילבוס המחייב לבחינה" }]
    },
    lesson: [
      { h: "מטרת התוכנית ודרכי הלימוד", pts: [
        { t: "התוכנית מכשירה אחיות מוסמכות למקצוע המיילדות.", c: [{ s: "SYL", p: 1, q: "נועדה להכשיר אחיות מוסמכות למקצוע המיילדות" }] },
        { t: "היא מקנה ידע, מיומנויות קליניות ומיומנויות בין־אישיות.", c: [{ s: "SYL", p: 1, q: "הקניית ידע מיומנויות קליניות ובין אישיות" }] },
        { t: "המטרה: תפקוד מקצועי וטיפול באישה בהיריון, בלידה ובתקופה שלאחר הלידה.", c: [{ s: "SYL", p: 1, q: "מתן טיפול לאישה במהלך ההיריון והלידה ובתקופה לאחר הלידה" }] },
        { t: "דרכי הלימוד: הרצאות פרונטליות, תרגולים, סדנאות, סימולציות והתנסויות קליניות.", c: [{ s: "SYL", p: 1, q: "הרצאות פרונטליות תרגולים סדנאות סימולציות והתנסויות קליניות" }] }
      ] },
      { h: "היקף השעות", fig: "hours", pts: [
        { t: "התוכנית העיונית: 357 שעות לימוד.", c: [{ s: "SYL", p: 1, q: "תכנית עיונית שעות לימוד" }] },
        { t: "ההתנסות הקלינית: 636 שעות בסך הכול.", c: [{ s: "SYL", p: 1, q: "התנסות קלינית סה\"כ שעות" }] },
        { t: "מתוכן 616 שעות בחדר לידה.", c: [{ s: "SYL", p: 1, q: "התנסות בחדר לידה" }] },
        { t: "ו־20 שעות בקהילה, במעקב אחרי נשים הרות.", c: [{ s: "SYL", p: 1, q: "התנסות בקהילה מעקב אחרי נשים הרות" }] },
        { t: "סך כל שעות התוכנית: 993.", c: [{ s: "SYL", p: 3, q: "סה\"כ כללי" }] },
        { t: "יחידת לימוד אחת שווה ל־14 שעות. התוכנית העיונית היא 25.5 יחידות לימוד.", c: [{ s: "SYL", p: 3, q: "יחידת לימוד שווה שעות" }, { s: "SYL", p: 3, q: "סה\"כ תוכנית עיונית" }] }
      ] },
      { h: "12 יחידות הלימוד", pts: [
        { t: "התוכנית העיונית מחולקת ל־12 יחידות לימוד. רשימת היחידות נמצאת בלשונית \"יחידות\".", c: [{ s: "SYL", p: 3, q: "שם הקורס שעות יחידות לימוד" }] },
        { t: "היחידה הגדולה ביותר: הריון בסיכון ובמצבים ייחודיים, 68 שעות.", c: [{ s: "SYL", p: 3, q: "הריון בסיכון ובמצבים ייחודיים" }] },
        { t: "היחידה הקטנה ביותר: לידת בית, 4 שעות.", c: [{ s: "SYL", p: 3, q: "לידת בית" }] }
      ] },
      { h: "אמבריולוגיה בתוכנית", pts: [
        { t: "אמבריולוגיה נלמדת ביחידה 1: \"מדעי יסוד מיילדותיים וסוגיות משפטיות ואתיות\" (48 שעות).", c: [{ s: "SYL", p: 4, q: "אמבריולוגיה" }, { s: "SYL", p: 3, q: "מדעי יסוד מיילדותיים וסוגיות משפטיות ואתיות" }] },
        { t: "באותה יחידה נלמדות גם אנטומיה ופיזיולוגיה של מערכת הרבייה.", c: [{ s: "SYL", p: 4, q: "אנטומיה פיזיולוגיה של מערכת הרבייה" }] },
        { t: "באותה יחידה נלמד גם מבוא לגנטיקה.", c: [{ s: "SYL", p: 4, q: "מבוא לגנטיקה" }] }
      ] },
      { h: "חוזרים ונהלים כחומר לבחינה", pts: [
        { t: "חוזרי מינהל הסיעוד מתפרסמים מעת לעת. המשתלמות חייבות להתעדכן בהם באופן שוטף.", c: [{ s: "SYL", p: 13, q: "חוזרי מינהל הסיעוד המתפרסמים מעת לעת" }] },
        { t: "כל חוזרי מינהל הסיעוד שיפורסמו או יעודכנו עד מועד בחינת הגמר הממשלתית הם חלק מהסילבוס המחייב לבחינה.", c: [{ s: "SYL", p: 13, q: "שיפורסמו יעודכנו עד למועד בחינת הגמר הממשלתית" }] },
        { t: "רשימת הספרות לשנת 2021 מפרטת חוזרים, חוקים והנחיות שקשורים לעבודת המיילדת.", c: [{ s: "SYL", p: 13, q: "מסגרת חוקית לעבודת האחות" }, { s: "SYL", p: 14, q: "חוקים והנחיות בזיקה לעשייה הסיעודית" }] }
      ] }
    ],
    quiz: [
      { sec: "היקף השעות", q: "כמה שעות לימוד כוללת התוכנית העיונית?", o: ["357", "636", "993", "616"], a: 0,
        e: "התוכנית העיונית כוללת 357 שעות. 636 הן שעות ההתנסות הקלינית, ו־993 הן סך כל השעות.", c: [{ s: "SYL", p: 3, q: "סה\"כ תוכנית עיונית" }] },
      { sec: "היקף השעות", q: "כמה מתוך 636 שעות ההתנסות הקלינית מתקיימות בחדר לידה?", o: ["616", "20", "357", "600"], a: 0,
        e: "616 שעות בחדר לידה, ו־20 שעות בקהילה.", c: [{ s: "SYL", p: 1, q: "התנסות בחדר לידה" }] },
      { sec: "היקף השעות", q: "כמה שעות שווה יחידת לימוד אחת?", o: ["14", "10", "12", "20"], a: 0,
        e: "יחידת לימוד שווה ל־14 שעות.", c: [{ s: "SYL", p: 3, q: "יחידת לימוד שווה שעות" }] },
      { sec: "12 יחידות הלימוד", q: "איזו יחידה היא הגדולה ביותר בתוכנית העיונית?",
        o: ["הריון בסיכון ובמצבים ייחודיים (68 שעות)", "הלידה הפיזיולוגית (54 שעות)", "מדעי יסוד מיילדותיים וסוגיות משפטיות ואתיות (48 שעות)", "היולדת והיילוד במשכב הלידה (40 שעות)"], a: 0,
        e: "יחידה 8, הריון בסיכון ובמצבים ייחודיים, היא 68 שעות: 5 יחידות לימוד.", c: [{ s: "SYL", p: 3, q: "הריון בסיכון ובמצבים ייחודיים" }] },
      { sec: "אמבריולוגיה בתוכנית", q: "באיזו יחידה נלמדת אמבריולוגיה?",
        o: ["יחידה 1: מדעי יסוד מיילדותיים וסוגיות משפטיות ואתיות", "יחידה 2: הריון ומעקב טרום לידתי", "יחידה 5: הלידה הפיזיולוגית", "יחידה 8: הריון בסיכון ובמצבים ייחודיים"], a: 0,
        e: "אמבריולוגיה מופיעה בתכני יחידה 1, לצד אנטומיה ופיזיולוגיה של מערכת הרבייה ומבוא לגנטיקה.", c: [{ s: "SYL", p: 4, q: "אמבריולוגיה" }] },
      { sec: "חוזרים ונהלים כחומר לבחינה", q: "אילו חוזרי מינהל הסיעוד הם חומר מחייב לבחינת הגמר?",
        o: ["כל החוזרים שפורסמו או עודכנו עד מועד בחינת הגמר", "רק החוזרים שפורסמו עד תחילת הקורס", "רק החוזרים שמופיעים ברשימת הספרות", "רק חוזרים משנת 2021"], a: 0,
        e: "כל חוזרי מינהל הסיעוד שיפורסמו או יעודכנו עד מועד בחינת הגמר הממשלתית הם חלק מהסילבוס המחייב.", c: [{ s: "SYL", p: 13, q: "שיפורסמו יעודכנו עד למועד בחינת הגמר הממשלתית" }] },
      { sec: "היקף השעות", q: "היכן מתקיימות 20 שעות ההתנסות שאינן בחדר לידה?",
        o: ["בקהילה, במעקב אחרי נשים הרות", "במחלקת יולדות", "בפגייה", "במרכז סימולציה"], a: 0,
        e: "20 שעות ההתנסות בקהילה מוקדשות למעקב אחרי נשים הרות.", c: [{ s: "SYL", p: 1, q: "התנסות בקהילה מעקב אחרי נשים הרות" }] }
    ]
  },
  {
    id: "gameto", unit: 1, src: "EMB", draft: 1, title: "יצירת תאי המין (גמטוגנזה)", pages: "EMB 3–30",
    concept: {
      what: "תאי המין, הביצית והזרע, נוצרים מתאי נבט ראשוניים. בדרך הם עוברים מיוזה, שמפחיתה את מספר הכרומוזומים בחצי, ומבשילים. אצל האישה ההבשלה מתחילה לפני הלידה. אצל הגבר היא מתחילה בגיל ההתבגרות.",
      why: "הביצית ממתינה עשרות שנים באמצע המיוזה. זה מסביר למה הסיכון לחריגות כרומוזומליות עולה עם גיל האם, נושא שמיילדת פוגשת במעקב ההיריון.",
      c: [{ s: "EMB", p: 29, q: "maturation from primitive germ cell to mature gamete, which is called oogenesis, begins before birth" }, { s: "EMB", p: 21, q: "primary oocytes are vulnerable to damage as they age" }]
    },
    lesson: [
      { h: "תאי נבט ראשוניים", covers: ["Gametogenesis: Conversion of Germ Cells Into Male and Female Gametes", "Primordial Germ Cells", "Primordial Germ Cells (PGCs) and Teratomas"], pts: [
        { t: "ההתפתחות מתחילה בהפריה (fertilization). בהפריה מתאחדים תא הזרע (sperm) והביצית (oocyte), ונוצרת זיגוטה (zygote).", c: [{ s: "EMB", p: 3, q: "unite to give rise to a zygote" }] },
        { t: "תאי המין (gametes) מתפתחים מתאי נבט ראשוניים (PGCs, primordial germ cells).", c: [{ s: "EMB", p: 3, q: "Gametes are derived from primordial germ cells" }] },
        { t: "תאי הנבט הראשוניים נוצרים באפיבלסט (epiblast) בשבוע השני, ועוברים לדופן שק החלמון (yolk sac).", c: [{ s: "EMB", p: 3, q: "formed in the epiblast during the second week" }, { s: "EMB", p: 4, fig: "1.1" }] },
        { t: "בשבוע הרביעי הם מתחילים לנדוד משק החלמון אל בלוטות המין המתפתחות (gonads). הם מגיעים אליהן בסוף השבוע החמישי. השבועות נספרים מההפריה.", c: [{ s: "EMB", p: 3, q: "During the fourth week these cells begin to migrate" }] },
        { t: "בזמן הנדידה, וגם אחרי ההגעה לבלוטת המין, מספרם גדל בחלוקות מיטוטיות.", c: [{ s: "EMB", p: 3, q: "Mitotic divisions increase their number" }] },
        { t: "לקראת ההפריה עוברים תאי הנבט גמטוגנזה (gametogenesis). היא כוללת מיוזה (meiosis), שמפחיתה את מספר הכרומוזומים, והתמיינות תאית (cytodifferentiation), שמשלימה את ההבשלה.", c: [{ s: "EMB", p: 3, q: "germ cells undergo gametogenesis, which includes meiosis" }] },
        { t: "טרטומות (teratomas) הן גידולים שמקורם שנוי במחלוקת. לרוב יש בהן רקמות מגוונות, כמו עצם, שיער, שריר ואפיתל מעי.", c: [{ s: "EMB", p: 3, q: "Teratomas are tumors of disputed origin" }] },
        { t: "לפי ההשערה, טרטומה נובעת מתא גזע פלוריפוטנטי (pluripotent stem cell). תא כזה יכול להתמיין לכל אחת משלוש שכבות הנבט (germ layers) או לתוצריהן.", c: [{ s: "EMB", p: 3, q: "arise from a pluripotent stem cell" }] },
        { t: "חלק מהטרטומות אולי נובעות מתאי נבט ראשוניים שסטו ממסלול הנדידה. מקור אפשרי נוסף: תאי אפיבלסט שנודדים דרך הפס הראשוני (primitive streak) בזמן הגסטרולציה (gastrulation).", c: [{ s: "EMB", p: 4, q: "strayed from their normal migratory paths" }] }
      ] },
      { h: "כרומוזומים וחלוקה מיטוטית", covers: ["The Chromosome Theory of Inheritance", "MITOSIS"], pts: [
        { t: "תכונות האדם נקבעות בגנים (genes) שעל הכרומוזומים (chromosomes). את הכרומוזומים יורשים מהאב ומהאם.", c: [{ s: "EMB", p: 4, q: "determined by specific genes on chromosomes" }] },
        { t: "לפי הספר, לאדם כ־35,000 גנים על 46 כרומוזומים. גנים על אותו כרומוזום נוטים לעבור בתורשה יחד, ולכן נקראים גנים צמודים (linked genes).", c: [{ s: "EMB", p: 4, q: "approximately 35,000 genes on 46 chromosomes" }] },
        { t: "בתאי הגוף (somatic cells) הכרומוזומים מסודרים ב־23 זוגות הומולוגיים (homologous). זה המספר הדיפלואידי (diploid): 46.", c: [{ s: "EMB", p: 4, q: "23 homologous pairs to form the diploid number of 46" }] },
        { t: "22 זוגות הם אוטוזומים (autosomes). זוג אחד הוא זוג כרומוזומי המין (sex chromosomes): XX אצל נקבה גנטית, XY אצל זכר גנטי.", c: [{ s: "EMB", p: 4, q: "If the sex pair is XX, the individual is genetically female" }] },
        { t: "כרומוזום אחד מכל זוג מגיע מהביצית, והשני מתא הזרע. לכן בכל תא מין יש 23 כרומוזומים, המספר ההפלואידי (haploid). ההפריה מחזירה את המספר ל־46.", c: [{ s: "EMB", p: 5, q: "each gamete contains a haploid number of 23 chromosomes" }] },
        { t: "מיטוזה (mitosis) היא חלוקה של תא אחד לשני תאי בת זהים לו מבחינה גנטית. כל תא בת מקבל את כל 46 הכרומוזומים.", c: [{ s: "EMB", p: 5, q: "giving rise to two daughter cells that are genetically identical" }, { s: "EMB", p: 5, fig: "1.2" }] },
        { t: "לפני המיטוזה כל כרומוזום משכפל את ה־DNA שלו (deoxyribonucleic acid, חומצה דאוקסיריבונוקלאית).", c: [{ s: "EMB", p: 5, q: "each chromosome replicates its deoxyribonucleic acid" }] },
        { t: "פרופאזה (prophase): הכרומוזומים מתפתלים ומתעבים. כל כרומוזום בנוי משתי כרומטידות (chromatids) המחוברות בצנטרומר (centromere).", c: [{ s: "EMB", p: 5, q: "these events mark the beginning of prophase" }] },
        { t: "פרומטפאזה (prometaphase): רק בשלב זה אפשר להבחין בכרומטידות.", c: [{ s: "EMB", p: 5, q: "only at prometaphase do the chromatids become distinguishable" }] },
        { t: "מטפאזה (metaphase): הכרומוזומים מסתדרים במישור המשווני. סיבים זעירים (microtubules) מחברים כל צנטרומר לצנטריול (centriole), ויוצרים את הכישור המיטוטי (mitotic spindle).", c: [{ s: "EMB", p: 5, q: "During metaphase the chromosomes line up in the equatorial plane" }, { s: "EMB", p: 6, q: "forming the mitotic spindle" }] },
        { t: "אנאפאזה (anaphase): הצנטרומר מתחלק, והכרומטידות נודדות לקטבים מנוגדים.", c: [{ s: "EMB", p: 6, q: "marking the beginning of anaphase" }] },
        { t: "טלופאזה (telophase): הכרומוזומים מתארכים, מעטפת הגרעין נבנית מחדש, והציטופלזמה מתחלקת. לכל תא בת אותו מספר כרומוזומים כמו לתא האם.", c: [{ s: "EMB", p: 6, q: "the nuclear envelope reforms, and the cytoplasm divides" }] }
      ] },
      { h: "מיוזה: חצי ממספר הכרומוזומים", fig: "meiosis", covers: ["MEIOSIS", "Crossover", "Polar Bodies"], pts: [
        { t: "מיוזה (meiosis) היא החלוקה שיוצרת את תאי המין. יש בה שתי חלוקות, מיוזה I ומיוזה II, ובסופן 23 כרומוזומים בכל תא.", c: [{ s: "EMB", p: 6, q: "Meiosis requires two cell divisions" }, { s: "EMB", p: 7, fig: "1.3" }] },
        { t: "בתחילת מיוזה I התאים משכפלים את ה־DNA. כל אחד מ־46 הכרומוזומים בנוי עכשיו משתי כרומטידות אחיות (sister chromatids).", c: [{ s: "EMB", p: 6, q: "each of the 46 chromosomes is duplicated into sister chromatids" }] },
        { t: "ההבדל ממיטוזה: הכרומוזומים ההומולוגיים מסתדרים בזוגות. התהליך נקרא סינפסיס (synapsis). ההתאמה מדויקת, נקודה מול נקודה, חוץ מצירוף XY.", c: [{ s: "EMB", p: 6, q: "a process called synapsis" }] },
        { t: "במיוזה I נפרדים בני הזוג ההומולוגיים לשני תאי בת. במיוזה II נפרדות הכרומטידות האחיות.", c: [{ s: "EMB", p: 6, q: "Shortly thereafter meiosis II separates sister chromatids" }] },
        { t: "שחלוף (crossover) הוא החלפת קטעי כרומטידות בין כרומוזומים הומולוגיים בזוג. זה אירוע מרכזי במיוזה I.", c: [{ s: "EMB", p: 6, q: "Crossovers, critical events in meiosis I" }] },
        { t: "בנקודת ההחלפה נוצר לזמן קצר מבנה דמוי X, הכיאזמה (chiasma). בכל חלוקת מיוזה I יש כ־30 עד 40 שחלופים, אחד או שניים בכל כרומוזום.", c: [{ s: "EMB", p: 6, q: "an X-like structure, a chiasma" }] },
        { t: "תוצאות המיוזה: מגוון גנטי גדל, בזכות השחלוף ובזכות חלוקה אקראית של הכרומוזומים ההומולוגיים לתאי הבת. בכל תא מין יש מספר הפלואידי, וכך ההפריה מחזירה את המספר ל־46.", c: [{ s: "EMB", p: 6, q: "genetic variability is enhanced through crossover" }] },
        { t: "אצל האישה: ביצית ראשונית (primary oocyte) אחת נותנת ארבעה תאי בת, בכל אחד 22 כרומוזומים ועוד X. רק אחד מהם מבשיל לביצית. שלושת האחרים הם גופיפי קוטב (polar bodies): הם מקבלים מעט ציטופלזמה ומתנוונים.", c: [{ s: "EMB", p: 6, q: "the other three, the polar bodies" }, { s: "EMB", p: 8, fig: "1.4" }] },
        { t: "אצל הגבר: זרעון ראשוני (primary spermatocyte) אחד נותן ארבעה תאי בת, שניים עם 22 ועוד X ושניים עם 22 ועוד Y. כל הארבעה מבשילים לתאי מין.", c: [{ s: "EMB", p: 7, q: "all four develop into mature gametes" }] }
      ] },
      { h: "הבשלת הביצית (אווגנזה)", fig: "oolife", covers: ["Morphological Changes During Maturation of the Gametes", "OOGENESIS", "Maturation of Oocytes Begins Before Birth", "Maturation of Oocytes Continues at Puberty"], pts: [
        { t: "אצל נקבה גנטית, תאי הנבט הראשוניים שהגיעו לשחלה מתמיינים לאווגוניה (oogonia).", c: [{ s: "EMB", p: 18, q: "they differentiate into oogonia" }] },
        { t: "האווגוניה מתחלקים במיטוזה. בסוף החודש השלישי הם מסודרים באשכולות, מוקפים שכבת תאי אפיתל שטוחים. התאים השטוחים נקראים תאי זקיק (follicular cells), ומקורם באפיתל שמכסה את השחלה.", c: [{ s: "EMB", p: 20, q: "known as follicular cells, originate from surface epithelium" }] },
        { t: "חלק מהאווגוניה עוצרים את החלוקה בפרופאזה של מיוזה I והופכים לביציות ראשוניות (primary oocytes).", c: [{ s: "EMB", p: 20, q: "arrest their cell division in prophase of meiosis I and form primary oocytes" }] },
        { t: "בחודש החמישי של ההתפתחות לפני הלידה מגיע מספר תאי הנבט בשחלה לשיא, כ־7 מיליון לפי ההערכה. אז מתחיל מוות תאי, ותאים רבים מתנוונים (אטרזיה, atresia).", c: [{ s: "EMB", p: 20, q: "estimated at 7 million" }] },
        { t: "עד החודש השביעי רוב האווגוניה מתנוונים. כל הביציות הראשוניות ששרדו נמצאות בפרופאזה של מיוזה I.", c: [{ s: "EMB", p: 20, q: "By the seventh month, the majority of oogonia have degenerated" }] },
        { t: "ביצית ראשונית עם שכבת התאים השטוחים שסביבה נקראת זקיק קדמון (primordial follicle).", c: [{ s: "EMB", p: 20, q: "is known as a primordial follicle" }] },
        { t: "סמוך ללידה הביציות הראשוניות נכנסות לשלב הדיפלוטן (diplotene stage), שלב מנוחה בתוך הפרופאזה. הן לא מסיימות את מיוזה I לפני גיל ההתבגרות.", c: [{ s: "EMB", p: 21, q: "they enter the diplotene stage" }] },
        { t: "ככל הנראה העצירה נגרמת מחומר שמפרישים תאי הזקיק: מעכב הבשלת הביצית (OMI, oocyte maturation inhibitor).", c: [{ s: "EMB", p: 21, q: "oocyte maturation inhibitor (OMI)" }] },
        { t: "מספר הביציות הראשוניות בלידה מוערך ב־700,000 עד 2 מיליון. בילדות רובן מתנוונות. בתחילת ההתבגרות נותרות כ־400,000, ופחות מ־500 ישתחררו בביוץ.", c: [{ s: "EMB", p: 21, q: "700,000 to 2 million" }, { s: "EMB", p: 21, q: "fewer than 500 will be ovulated" }] },
        { t: "ביציות שמבשילות מאוחר בחיים חיכו בשלב הדיפלוטן 40 שנה ויותר. הסיכון ללדת ילד עם חריגות כרומוזומליות עולה עם גיל האם. לפי הספר, זה מראה שהביציות הראשוניות פגיעות לנזק עם הזמן.", c: [{ s: "EMB", p: 21, q: "primary oocytes are vulnerable to damage as they age" }] },
        { t: "מגיל ההתבגרות נשמר מאגר של זקיקים גדלים. בכל חודש 15 עד 20 זקיקים מהמאגר מתחילים להבשיל. הם עוברים שלושה שלבים: ראשוני או טרום־חללי (primary, preantral); משני או חללי (secondary, antral; נקרא גם vesicular או Graafian); וטרום־ביוצי (preovulatory).", c: [{ s: "EMB", p: 21, q: "Each month, 15 to 20 follicles" }] },
        { t: "סתירה בספר: בסיכום הפרק כתוב שזקיקים מתחילים לגדול \"בכל יום\", ולא \"בכל חודש\". האפליקציה מציגה את שני הנוסחים עד להבהרה.", c: [{ s: "EMB", p: 29, q: "everyday 15 to 20 follicles begin to grow" }, { s: "EMB", p: 21, q: "Each month, 15 to 20 follicles" }] },
        { t: "השלב החללי הוא הארוך ביותר. השלב הטרום־ביוצי נמשך כ־37 שעות לפני הביוץ.", c: [{ s: "EMB", p: 21, q: "approximately 37 hours before ovulation" }] },
        { t: "זקיק ראשוני (primary follicle): תאי הזקיק הופכים מקוביים ומתרבים לשכבה רב־שכבתית של תאי גרנולוזה (granulosa cells).", c: [{ s: "EMB", p: 21, q: "stratified epithelium of granulosa cells" }, { s: "EMB", p: 21, fig: "1.18" }] },
        { t: "תאי הגרנולוזה והביצית מפרישים שכבת גליקופרוטאינים סביב הביצית: הזונה פלוצידה (zona pellucida).", c: [{ s: "EMB", p: 23, q: "forming the zona pellucida" }] },
        { t: "תאי הסטרומה שמסביב יוצרים את התקה (theca folliculi). היא מתארגנת לשכבה פנימית מפרישה, התקה הפנימית (theca interna), ולקופסית סיבית חיצונית, התקה החיצונית (theca externa).", c: [{ s: "EMB", p: 23, q: "the theca interna, and an outer" }] },
        { t: "שלוחות של תאי הזקיק חוצות את הזונה פלוצידה ונשזרות בבליטות קרום הביצית. הן חשובות להעברת חומרים מתאי הזקיק לביצית.", c: [{ s: "EMB", p: 23, q: "important for transport of materials from" }] },
        { t: "חללים מלאי נוזל בין תאי הגרנולוזה מתאחדים לחלל אחד, האנטרום (antrum). מעכשיו זה זקיק משני (secondary follicle). תאי הגרנולוזה שסביב הביצית יוצרים את הקומולוס אופורוס (cumulus oophorus).", c: [{ s: "EMB", p: 23, q: "Coalescence of these spaces forms the antrum" }, { s: "EMB", p: 22, fig: "1.19" }] },
        { t: "בהבשלה מלאה הזקיק המשני יכול להגיע לקוטר של 25 מ\"מ ויותר.", c: [{ s: "EMB", p: 23, q: "may be 25 mm or more in diameter" }] },
        { t: "בכל מחזור שחלתי מתחילים להתפתח כמה זקיקים, אבל בדרך כלל רק אחד מגיע להבשלה מלאה. האחרים מתנוונים.", c: [{ s: "EMB", p: 23, q: "usually only one reaches full maturity" }] },
        { t: "כשהזקיק המשני בשל, עלייה חדה בהורמון המחלמן (LH, luteinizing hormone) מתחילה את שלב הגדילה הטרום־ביוצי. מיוזה I מסתיימת.", c: [{ s: "EMB", p: 23, q: "a surge in luteinizing hormone (LH) induces the preovulatory growth phase" }] },
        { t: "נוצרים שני תאים לא שווים. הביצית המשנית (secondary oocyte) מקבלת את רוב הציטופלזמה. גופיף הקוטב הראשון (first polar body) כמעט לא מקבל. הוא שוכן בין הזונה פלוצידה לקרום הביצית, במרווח הפריוויטליני (perivitelline space).", c: [{ s: "EMB", p: 23, q: "One cell, the secondary oocyte, receives most of the cytoplasm" }, { s: "EMB", p: 24, q: "in the perivitelline space" }, { s: "EMB", p: 23, fig: "1.20" }] },
        { t: "הביצית נכנסת למיוזה II ונעצרת במטפאזה, כ־3 שעות לפני הביוץ. מיוזה II מסתיימת רק אם הביצית מופרית. אחרת התא מתנוון כ־24 שעות אחרי הביוץ.", c: [{ s: "EMB", p: 24, q: "arrests in metaphase approximately 3 hours before ovulation" }, { s: "EMB", p: 24, q: "degenerates approximately 24 hours after ovulation" }] }
      ] },
      { h: "הבשלת הזרע (ספרמטוגנזה)", covers: ["SPERMATOGENESIS", "Maturation of Sperm Begins at Puberty", "Spermiogenesis"], pts: [
        { t: "ספרמטוגנזה (spermatogenesis) מתחילה בגיל ההתבגרות. היא כוללת את כל השלבים שבהם ספרמטוגוניה (spermatogonia) הופכים לתאי זרע בשלים (spermatozoa).", c: [{ s: "EMB", p: 24, q: "Spermatogenesis, which begins at puberty" }] },
        { t: "בלידה נמצאים תאי הנבט בחבלי המין (sex cords) של האשך, מוקפים תאים תומכים. התאים התומכים הופכים לתאי סרטולי (Sertoli cells).", c: [{ s: "EMB", p: 24, q: "become sustentacular cells, or Sertoli cells" }] },
        { t: "מעט לפני ההתבגרות נפתח חלל בחבלי המין, והם הופכים לצינוריות מייצרות הזרע (seminiferous tubules). באותו זמן נוצרים תאי גזע של ספרמטוגוניה.", c: [{ s: "EMB", p: 24, q: "become the seminiferous tubules" }] },
        { t: "מתאי הגזע יוצאים במרווחים קבועים ספרמטוגוניה מסוג A. ייצורם הוא תחילת הספרמטוגנזה. החלוקה האחרונה שלהם יוצרת ספרמטוגוניה מסוג B, ואלה מתחלקים לזרעונים ראשוניים (primary spermatocytes).", c: [{ s: "EMB", p: 24, q: "form type A spermatogonia" }, { s: "EMB", p: 25, fig: "1.22" }] },
        { t: "לזרעונים הראשוניים פרופאזה ארוכה, 22 יום. אחריה מיוזה I מסתיימת מהר ונוצרים זרעונים משניים (secondary spermatocytes). במיוזה II הם יוצרים ספרמטידות (spermatids) הפלואידיות.", c: [{ s: "EMB", p: 26, q: "prolonged prophase (22 days)" }, { s: "EMB", p: 26, fig: "1.23" }] },
        { t: "חלוקת הציטופלזמה אינה מושלמת לאורך כל הדרך. לכן הצאצאים של ספרמטוגוניום אחד מסוג A מחוברים בגשרים ציטופלזמיים, ויוצרים שבט (clone) של תאים.", c: [{ s: "EMB", p: 26, q: "joined by cytoplasmic bridges" }] },
        { t: "תאי הנבט שקועים בשקעים של תאי סרטולי. תאי סרטולי תומכים בהם ומגינים עליהם, משתתפים בהזנתם ועוזרים לשחרר את תאי הזרע הבשלים.", c: [{ s: "EMB", p: 26, q: "Sertoli cells support and protect the germ cells" }, { s: "EMB", p: 27, fig: "1.24" }] },
        { t: "ויסות: LH מבלוטת יותרת המוח נקשר לתאי ליידיג (Leydig cells) ומגרה ייצור טסטוסטרון (testosterone). הטסטוסטרון נקשר לתאי סרטולי ומקדם ספרמטוגנזה.", c: [{ s: "EMB", p: 26, q: "LH binds to receptors on Leydig cells" }] },
        { t: "גם ההורמון מגרה הזקיק (FSH, follicle stimulating hormone) חיוני. הוא נקשר לתאי סרטולי ומגרה ייצור נוזל אשכי וחלבוני קולטן לאנדרוגן.", c: [{ s: "EMB", p: 26, q: "Follicle stimulating hormone (FSH) is also essential" }] },
        { t: "ספרמיוגנזה (spermiogenesis) היא הפיכת הספרמטידות לתאי זרע. היא כוללת ארבעה שינויים: יצירת האקרוזום (acrosome), דחיסת הגרעין, יצירת צוואר, חלק אמצעי וזנב, והשלת רוב הציטופלזמה.", c: [{ s: "EMB", p: 26, q: "transformation of spermatids into spermatozoa is spermiogenesis" }, { s: "EMB", p: 28, fig: "1.25" }] },
        { t: "האקרוזום מכסה חצי משטח הגרעין. יש בו אנזימים שעוזרים לחדור לביצית ולשכבות שסביבה בזמן ההפריה.", c: [{ s: "EMB", p: 26, q: "covers half of the nuclear surface and contains enzymes" }] },
        { t: "באדם, ההתפתחות מספרמטוגוניום לתא זרע בשל נמשכת כ־64 יום.", c: [{ s: "EMB", p: 26, q: "approximately 64 days" }] },
        { t: "תאי הזרע הבשלים נדחפים מהצינוריות אל יותרת האשך (epididymis). בהתחלה הם כמעט לא נעים. את התנועתיות המלאה הם רוכשים ביותרת האשך.", c: [{ s: "EMB", p: 26, q: "spermatozoa obtain full motility in the epididymis" }] }
      ] },
      { h: "תאי מין חריגים", covers: ["Abnormal Gametes"], pts: [
        { t: "לפעמים בזקיק אחד יש שתיים או שלוש ביציות ראשוניות. הן עשויות לתת תאומים או שלישיות, אבל בדרך כלל הן מתנוונות לפני ההבשלה.", c: [{ s: "EMB", p: 27, q: "two or three clearly distinguishable primary oocytes" }, { s: "EMB", p: 28, fig: "1.26" }] },
        { t: "לעתים נדירות יש בביצית ראשונית אחת שניים או שלושה גרעינים. ביציות כאלה מתות לפני ההבשלה.", c: [{ s: "EMB", p: 27, q: "binucleated or trinucleated oocytes die before" }] },
        { t: "תאי זרע חריגים שכיחים: עד 10% מתאי הזרע עם פגם נראה לעין. הראש או הזנב חריגים, התאים ענקיים או גמדיים, ולפעמים מחוברים זה לזה.", c: [{ s: "EMB", p: 27, q: "up to 10% of all spermatozoa have observable defects" }] },
        { t: "לתאי זרע עם מבנה חריג אין תנועתיות תקינה, וכנראה הם לא מפרים ביציות.", c: [{ s: "EMB", p: 27, q: "lack normal motility and probably do not fertilize oocytes" }] }
      ] },
      { h: "סיכום ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "תאי הנבט הראשוניים מגיעים לבלוטת המין בסוף השבוע החמישי. לקראת ההפריה הם עוברים מיוזה והתמיינות.", c: [{ s: "EMB", p: 28, q: "undergo gametogenesis, which includes meiosis and cytodifferentiation" }] },
        { t: "במיוזה I הכרומוזומים ההומולוגיים מתזווגים ומחליפים חומר גנטי. במיוזה II אין שכפול DNA. לכן בכל תא מין 23 כרומוזומים וחצי מכמות ה־DNA של תא גוף.", c: [{ s: "EMB", p: 28, q: "during meiosis II, cells fail to replicate DNA" }] },
        { t: "אצל האישה ההבשלה (אווגנזה, oogenesis) מתחילה לפני הלידה. אצל הגבר (ספרמטוגנזה) היא מתחילה בגיל ההתבגרות.", c: [{ s: "EMB", p: 29, q: "in the male, it is called spermatogenesis, and it begins at puberty" }] },
        { t: "הביצית נשארת בפרופאזה של מיוזה I עד שהזקיק המשני בשל. עליית LH מסיימת את מיוזה I. הביצית המשנית נעצרת במטפאזה של מיוזה II ומסיימת אותה רק בהפריה.", c: [{ s: "EMB", p: 29, q: "will not complete this cell division until fertilization" }] },
        { t: "בסוף הפרק בספר יש שאלות לתרגול. התשובות להן מופיעות בנספח, שאינו נמצא בעותק שלנו. שאלות דומות נמצאות בבוחן של הפרק הזה ושל הפרק הבא.", c: [{ s: "EMB", p: 30, q: "What is the most common cause of abnormal chromosome number" }] }
      ] }
    ],
    quiz: [
      { sec: "תאי נבט ראשוניים", q: "היכן נוצרים תאי הנבט הראשוניים (PGCs)?", o: ["באפיבלסט, בשבוע השני", "בבלוטות המין, בשבוע החמישי", "בשק החלמון, בשבוע הרביעי", "באפיתל שמכסה את השחלה"], a: 0,
        e: "הם נוצרים באפיבלסט בשבוע השני, עוברים לדופן שק החלמון, נודדים מהשבוע הרביעי ומגיעים לבלוטות המין בסוף השבוע החמישי.", c: [{ s: "EMB", p: 3, q: "formed in the epiblast during the second week" }] },
      { sec: "כרומוזומים וחלוקה מיטוטית", q: "כמה כרומוזומים יש בתא מין תקין?", o: ["23", "46", "22", "92"], a: 0,
        e: "בתא מין יש 23 כרומוזומים, המספר ההפלואידי. ההפריה מחזירה את המספר הדיפלואידי, 46.", c: [{ s: "EMB", p: 5, q: "each gamete contains a haploid number of 23 chromosomes" }] },
      { sec: "מיוזה: חצי ממספר הכרומוזומים", q: "מה קורה במיוזה I ולא קורה במיטוזה?", o: ["הכרומוזומים ההומולוגיים מסתדרים בזוגות (סינפסיס)", "ה־DNA משוכפל", "הכרומטידות האחיות נפרדות", "הציטופלזמה מתחלקת"], a: 0,
        e: "במיוזה I הכרומוזומים ההומולוגיים מתזווגים (סינפסיס) ומחליפים קטעים (שחלוף). שכפול DNA וחלוקת ציטופלזמה קורים בשתי החלוקות.", c: [{ s: "EMB", p: 6, q: "a process called synapsis" }] },
      { sec: "מיוזה: חצי ממספר הכרומוזומים", q: "ביצית ראשונית אחת מסיימת מיוזה. כמה ביציות בשלות נוצרות ממנה?", o: ["אחת", "שתיים", "ארבע", "שלוש"], a: 0,
        e: "נוצרים ארבעה תאי בת, אבל רק אחד מבשיל לביצית. שלושת האחרים הם גופיפי קוטב שמתנוונים. מזרעון ראשוני נוצרים ארבעה תאי זרע.", c: [{ s: "EMB", p: 6, q: "the other three, the polar bodies" }] },
      { sec: "הבשלת הביצית (אווגנזה)", q: "באיזה שלב נמצאות הביציות הראשוניות מסביב ללידה ועד גיל ההתבגרות?", o: ["שלב הדיפלוטן, בפרופאזה של מיוזה I", "מטפאזה של מיוזה II", "מיטוזה", "אנאפאזה של מיוזה I"], a: 0,
        e: "סמוך ללידה הן נכנסות לשלב הדיפלוטן בפרופאזה של מיוזה I, ונשארות בו עד ההבשלה, לפעמים 40 שנה ויותר.", c: [{ s: "EMB", p: 21, q: "they enter the diplotene stage" }] },
      { sec: "הבשלת הביצית (אווגנזה)", q: "מתי מספר תאי הנבט בשחלה מגיע לשיא?", o: ["בחודש החמישי להתפתחות, לפני הלידה", "בלידה", "בגיל ההתבגרות", "בחודש השביעי להתפתחות"], a: 0,
        e: "בחודש החמישי של ההתפתחות לפני הלידה, כ־7 מיליון. בלידה 700,000 עד 2 מיליון, ובתחילת ההתבגרות כ־400,000.", c: [{ s: "EMB", p: 20, q: "estimated at 7 million" }] },
      { sec: "הבשלת הביצית (אווגנזה)", q: "באיזה שלב נעצרת הביצית המשנית עד ההפריה?", o: ["מטפאזה של מיוזה II", "פרופאזה של מיוזה I", "טלופאזה של מיוזה II", "היא לא נעצרת"], a: 0,
        e: "היא נעצרת במטפאזה של מיוזה II כ־3 שעות לפני הביוץ, ומסיימת את החלוקה רק אם היא מופרית.", c: [{ s: "EMB", p: 24, q: "arrests in metaphase approximately 3 hours before ovulation" }] },
      { sec: "הבשלת הזרע (ספרמטוגנזה)", q: "כמה זמן נמשכת ההתפתחות מספרמטוגוניום לתא זרע בשל באדם?", o: ["כ־64 יום", "כ־22 יום", "כ־7 ימים", "כ־6 חודשים"], a: 0,
        e: "כ־64 יום. 22 יום הם משך הפרופאזה של הזרעון הראשוני.", c: [{ s: "EMB", p: 26, q: "approximately 64 days" }] },
      { sec: "הבשלת הזרע (ספרמטוגנזה)", q: "היכן רוכשים תאי הזרע תנועתיות מלאה?", o: ["ביותרת האשך (epididymis)", "בצינוריות מייצרות הזרע", "בצוואר הרחם", "בחצוצרה"], a: 0,
        e: "בתחילה הם כמעט לא נעים. את התנועתיות המלאה הם רוכשים ביותרת האשך.", c: [{ s: "EMB", p: 26, q: "spermatozoa obtain full motility in the epididymis" }] },
      { sec: "תאי מין חריגים", q: "לפי הספר, איזה חלק מתאי הזרע עשוי להיות עם פגם נראה לעין?", o: ["עד 10%", "עד 1%", "כ־50%", "אין תאי זרע חריגים"], a: 0,
        e: "עד 10% מתאי הזרע עם פגם נראה לעין. ביציות חריגות, לעומת זאת, נדירות.", c: [{ s: "EMB", p: 27, q: "up to 10% of all spermatozoa have observable defects" }] }
    ]
  },
  {
    id: "chromo", unit: 1, src: "EMB", draft: 1, title: "פגמים מולדים: גורמים כרומוזומליים וגנטיים", pages: "EMB 7–18",
    concept: {
      what: "חריגות במספר הכרומוזומים או במבנה שלהם, ומוטציות בגן יחיד, גורמות לפגמים מולדים ולהפלות טבעיות. הפרק מסביר איך הן נוצרות, מציג את התסמונות העיקריות ואת שיטות האבחון.",
      why: "הסיכון לחריגות כרומוזומליות עולה עם גיל האם, וחלק גדול מההפלות הטבעיות נובע מהן. מיילדת צריכה להכיר את התסמונות ואת המספרים שמאחורי הסיכון.",
      c: [{ s: "EMB", p: 7, q: "important causes of birth defects and spontaneous abortions" }, { s: "EMB", p: 9, q: "increases with age, especially at 35 years and older" }]
    },
    lesson: [
      { h: "היקף הבעיה", covers: ["Birth Defects and Spontaneous Abortions: Chromosomal and Genetic Factors"], pts: [
        { t: "חריגות כרומוזומליות (chromosomal abnormalities) הן מספריות או מבניות. הן גורם חשוב לפגמים מולדים (birth defects) ולהפלות טבעיות (spontaneous abortions).", c: [{ s: "EMB", p: 7, q: "important causes of birth defects and spontaneous abortions" }] },
        { t: "לפי ההערכה, 50% מההתעברויות מסתיימות בהפלה טבעית, ול־50% מהעוברים שהופלו יש חריגה כרומוזומלית משמעותית. לכן לכ־25% מההתעברויות יש חריגה כרומוזומלית משמעותית.", c: [{ s: "EMB", p: 7, q: "50% of conceptions end in spontaneous abortion" }, { s: "EMB", p: 8, q: "approximately 25% of conceptuses have a major chromosomal defect" }] },
        { t: "החריגות השכיחות ביותר בעוברים שהופלו: 45,X (תסמונת טרנר, Turner syndrome), טריפלואידיה (triploidy) וטריזומיה 16 (trisomy 16).", c: [{ s: "EMB", p: 8, q: "45,X (Turner syndrome), triploidy, and trisomy 16" }] },
        { t: "חריגות כרומוזומליות אחראיות ל־7% מהפגמים המולדים המשמעותיים. מוטציות בגנים (gene mutations) אחראיות ל־8% נוספים.", c: [{ s: "EMB", p: 8, q: "account for 7% of major birth defects" }] }
      ] },
      { h: "מספר כרומוזומים חריג", fig: "nondis", covers: ["Numerical Abnormalities"], pts: [
        { t: "תא גוף תקין הוא דיפלואידי (2n): 46 כרומוזומים. תא מין תקין הוא הפלואידי (n): 23.", c: [{ s: "EMB", p: 8, q: "Normal somatic cells are diploid, or 2n" }] },
        { t: "אאופלואידי (euploid): כל כפולה מדויקת של n, למשל דיפלואידי או טריפלואידי. אנאופלואידי (aneuploid): כל מספר אחר. בדרך כלל זה כרומוזום עודף, טריזומיה (trisomy), או כרומוזום חסר, מונוזומיה (monosomy).", c: [{ s: "EMB", p: 8, q: "Aneuploid refers to any chromosome number that is not euploid" }] },
        { t: "אי־היפרדות (nondisjunction): שני בני זוג הומולוגיים לא נפרדים ועוברים יחד לאותו תא. תא אחד מקבל 24 כרומוזומים, והאחר 22.", c: [{ s: "EMB", p: 8, q: "one cell receives 24 chromosomes" }, { s: "EMB", p: 9, fig: "1.5" }] },
        { t: "אם תא מין כזה מתאחד בהפריה עם תא מין תקין (23), נוצר עובר עם 47 כרומוזומים (טריזומיה) או 45 (מונוזומיה).", c: [{ s: "EMB", p: 9, q: "either 47 chromosomes (trisomy) or 45 chromosomes (monosomy)" }] },
        { t: "אי־היפרדות יכולה לקרות בחלוקת המיוזה הראשונה או השנייה, ולערב אוטוזומים או כרומוזומי מין.", c: [{ s: "EMB", p: 9, q: "may involve the autosomes or sex chromosomes" }] },
        { t: "אצל נשים, שכיחות החריגות הכרומוזומליות, כולל אי־היפרדות, עולה עם הגיל, במיוחד מגיל 35 ומעלה.", c: [{ s: "EMB", p: 9, q: "increases with age, especially at 35 years and older" }] },
        { t: "אי־היפרדות מיטוטית (mitotic nondisjunction) בחלוקות הראשונות של העובר יוצרת פסיפס (mosaicism): בחלק מהתאים מספר כרומוזומים חריג, ובאחרים תקין.", c: [{ s: "EMB", p: 9, q: "Such conditions produce mosaicism" }] },
        { t: "אצל אדם עם פסיפס יכולים להופיע מעט או הרבה מסימני התסמונת. זה תלוי במספר התאים המעורבים ובפיזור שלהם.", c: [{ s: "EMB", p: 9, q: "depending on the number of cells involved and their distribution" }] },
        { t: "טרנסלוקציה (translocation): קטע של כרומוזום נשבר ונצמד לכרומוזום אחר. בטרנסלוקציה מאוזנת (balanced) לא אובד חומר גנטי חיוני, והאדם תקין. בטרנסלוקציה לא מאוזנת (unbalanced) אובד חלק מכרומוזום, והמראה והתפקוד משתנים.", c: [{ s: "EMB", p: 9, q: "Such translocations may be balanced" }] },
        { t: "דוגמה: טרנסלוקציה לא מאוזנת בין הזרועות הארוכות של כרומוזומים 14 ו־21 יוצרת תאי מין עם עותק נוסף של כרומוזום 21. זו אחת הסיבות לתסמונת דאון (Down syndrome).", c: [{ s: "EMB", p: 9, q: "one of the causes of Down syndrome" }, { s: "EMB", p: 10, fig: "1.6" }] },
        { t: "נשא של טרנסלוקציה מאוזנת בין 14 ל־21 תקין מבחינה קלינית, אבל בסיכון ללדת צאצאים עם טרנסלוקציה לא מאוזנת.", c: [{ s: "EMB", p: 10, fig: "1.6" }] },
        { t: "טרנסלוקציות שכיחות במיוחד בין כרומוזומים 13, 14, 15, 21 ו־22, כי הם מתקבצים יחד במיוזה.", c: [{ s: "EMB", p: 11, q: "they cluster during meiosis" }] }
      ] },
      { h: "תסמונות טריזומיה", covers: [], pts: [
        { t: "תסמונת דאון (Down syndrome) נגרמת בדרך כלל מעותק נוסף של כרומוזום 21: טריזומיה 21 (trisomy 21).", c: [{ s: "EMB", p: 11, q: "usually caused by an extra copy of chromosome 21" }, { s: "EMB", p: 11, fig: "1.7" }] },
        { t: "מאפיינים: פיגור בגדילה; מוגבלות שכלית (mental retardation) בדרגות שונות; חריגות בגולגולת ובפנים, כמו עיניים מלוכסנות כלפי מעלה, קפלי עור בזווית הפנימית של העין (epicanthal folds), פנים שטוחות ואוזניים קטנות; מומי לב; וטונוס שרירים נמוך (hypotonia).", c: [{ s: "EMB", p: 11, q: "Features of children with Down syndrome include growth" }, { s: "EMB", p: 12, fig: "1.8" }] },
        { t: "שכיחים יותר: לוקמיה (leukemia), זיהומים, הפרעות בתפקוד בלוטת התריס והזדקנות מוקדמת. כמעט כולם מפתחים סימני מחלת אלצהיימר (Alzheimer's disease) אחרי גיל 35.", c: [{ s: "EMB", p: 11, q: "relatively high incidences of leukemia" }] },
        { t: "ב־95% מהמקרים הסיבה היא טריזומיה 21 מאי־היפרדות מיוטית. ב־75% מהם האי־היפרדות קורית ביצירת הביצית.", c: [{ s: "EMB", p: 11, q: "In 95% of cases, the syndrome is caused by trisomy 21" }] },
        { t: "השכיחות לפי גיל האם: כ־1 ל־2000 התעברויות מתחת לגיל 25, 1 ל־300 בגיל 35, ו־1 ל־100 בגיל 40.", c: [{ s: "EMB", p: 11, q: "approximately 1 in 2000 conceptuses for women under age 25" }] },
        { t: "בכ־4% מהמקרים הסיבה היא טרנסלוקציה לא מאוזנת בין כרומוזום 21 לכרומוזום 13, 14 או 15. ב־1% הנותרים הסיבה היא פסיפס מאי־היפרדות מיטוטית.", c: [{ s: "EMB", p: 11, q: "In approximately 4% of cases of Down syndrome" }, { s: "EMB", p: 12, q: "nondisjunction. These individuals have some cells with a normal chromosome number" }] },
        { t: "טריזומיה 18 (trisomy 18): מוגבלות שכלית, מומי לב מולדים, אוזניים נמוכות וכיפוף של האצבעות והידיים. לעתים קרובות גם לסת תחתונה קטנה (micrognathia), מומי כליות, אצבעות מחוברות (syndactyly) ומומי שלד.", c: [{ s: "EMB", p: 12, q: "Patients with trisomy 18 show the following features" }, { s: "EMB", p: 13, fig: "1.9" }] },
        { t: "שכיחות טריזומיה 18: כ־1 ל־5000 ילודים. 85% אובדים בין שבוע 10 להיריון ללידה. מי שנולדים חיים מתים בדרך כלל עד גיל חודשיים. הספר אינו מציין לפי איזה שעון נספר שבוע 10.", c: [{ s: "EMB", p: 12, q: "approximately 1 in 5000 newborns" }] },
        { t: "טריזומיה 13 (trisomy 13): מוגבלות שכלית, הולופרוזנצפליה (holoprosencephaly), מומי לב מולדים, חירשות, שסע שפה וחך, ומומי עיניים: עין קטנה (microphthalmia), היעדר עין (anophthalmia) וקולובומה (coloboma).", c: [{ s: "EMB", p: 12, q: "The main abnormalities of trisomy 13" }, { s: "EMB", p: 13, fig: "1.10" }] },
        { t: "שכיחות טריזומיה 13: כ־1 ל־20,000 לידות חי. יותר מ־90% מהתינוקות מתים בחודש הראשון אחרי הלידה.", c: [{ s: "EMB", p: 12, q: "approximately 1 in 20,000 live births" }] }
      ] },
      { h: "חריגות בכרומוזומי המין", covers: [], pts: [
        { t: "תסמונת קליינפלטר (Klinefelter syndrome) מופיעה רק בזכרים, ומתגלה בדרך כלל בגיל ההתבגרות. מאפיינים: עקרות, ניוון האשכים, היאלינזציה (hyalinization) של הצינוריות מייצרות הזרע, ולרוב הגדלת שדיים (gynecomastia).", c: [{ s: "EMB", p: 13, q: "found only in males and usually detected at puberty" }, { s: "EMB", p: 14, fig: "1.11" }] },
        { t: "בתאים 47 כרומוזומים, XXY. ב־80% מהמקרים יש בתאים גופיף כרומטין מיני (גופיף בר, Barr body), שנוצר מדחיסת כרומוזום מין לא פעיל. גופיף בר קיים גם אצל נקבות תקינות.", c: [{ s: "EMB", p: 13, q: "a Barr body is also present in normal females" }] },
        { t: "שכיחות: כ־1 ל־500 זכרים. הסיבה השכיחה ביותר: אי־היפרדות של זוג ה־XX.", c: [{ s: "EMB", p: 13, q: "The incidence is approximately 1 in 500 males" }] },
        { t: "לפעמים יש 48 כרומוזומים: 44 אוטוזומים וארבעה כרומוזומי מין (XXXY). מוגבלות שכלית (mental retardation) אינה חלק רגיל מהתסמונת, אבל ככל שיש יותר כרומוזומי X, גדל הסיכוי לפגיעה שכלית.", c: [{ s: "EMB", p: 14, q: "the more X chromosomes there are" }] },
        { t: "תסמונת טרנר (Turner syndrome), 45,X, היא המונוזומיה היחידה שמאפשרת חיים. גם כך, 98% מהעוברים עם התסמונת מופלים באופן טבעי.", c: [{ s: "EMB", p: 14, q: "the only monosomy compatible with life" }] },
        { t: "השורדות נראות נשיות בבירור. מאפיינים: היעדר שחלות (gonadal dysgenesis) וקומה נמוכה. שכיחים גם צוואר עם קפלי עור (webbed neck), בצקת לימפתית בגפיים (lymphedema), עיוותי שלד וחזה רחב עם פטמות מרוחקות.", c: [{ s: "EMB", p: 14, q: "characterized by the absence of ovaries" }, { s: "EMB", p: 15, fig: "1.12" }] },
        { t: "כ־55% מהנשים עם התסמונת הן מונוזומיות ל־X בגלל אי־היפרדות. ב־80% מהן האי־היפרדות קרתה בתא המין של האב. אצל השאר הסיבה היא חריגה מבנית בכרומוזום X או פסיפס.", c: [{ s: "EMB", p: 14, q: "nondisjunction in the male gamete is the cause" }] },
        { t: "תסמונת XXX (triple X syndrome): מראה ילדותי (infantile), וסת דלה ומידה מסוימת של מוגבלות שכלית. בתאים שני גופיפי כרומטין מיני.", c: [{ s: "EMB", p: 15, q: "Patients with triple X syndrome" }] }
      ] },
      { h: "חריגות מבניות", covers: ["Structural Abnormalities"], pts: [
        { t: "חריגות מבניות (structural abnormalities) נובעות בדרך כלל משבר בכרומוזום. גורמים סביבתיים, כמו נגיפים, קרינה ותרופות, גורמים לשברים.", c: [{ s: "EMB", p: 15, q: "Breaks are caused by" }] },
        { t: "כשקטע שבור אובד, התינוק עם חסר חלקי בכרומוזום (deletion) חריג. דוגמה: תסמונת \"קריאת החתול\" (cri-du-chat), מחסר חלקי בזרוע הקצרה של כרומוזום 5. מאפיינים: בכי דמוי יללת חתול, ראש קטן (microcephaly), מוגבלות שכלית (mental retardation) ומום לב מולד.", c: [{ s: "EMB", p: 15, q: "the cri-du-chat syndrome" }] },
        { t: "מיקרו־חסר (microdeletion) כולל רק מעט גנים סמוכים. הוא גורם לתסמונת מיקרו־חסר, שנקראת גם תסמונת גנים סמוכים (contiguous gene syndrome). אפשר לזהות את האתרים בצביעת פסים ברזולוציה גבוהה.", c: [{ s: "EMB", p: 15, q: "may result in microdeletion syndrome or contiguous gene syndrome" }] },
        { t: "מיקרו־חסר בזרוע הארוכה של כרומוזום 15 (15q11–15q13): אם הוא עבר מהאם, נוצרת תסמונת אנג'למן (Angelman syndrome). הילדים עם מוגבלות שכלית, אינם מדברים, עם התפתחות מוטורית חלשה והתקפי צחוק ממושכים ללא סיבה.", c: [{ s: "EMB", p: 16, q: "Inheriting the deletion on the maternal chromosome results in Angelman syndrome" }, { s: "EMB", p: 16, fig: "1.13" }] },
        { t: "אם אותו מיקרו־חסר עבר מהאב, נוצרת תסמונת פראדר־וילי (Prader-Willi syndrome): טונוס נמוך, השמנה, מוגבלות שכלית, תת־תפקוד של בלוטות המין (hypogonadism) ואשכים טמירים (cryptorchidism).", c: [{ s: "EMB", p: 16, q: "Prader-Willi syndrome is produced" }, { s: "EMB", p: 17, fig: "1.14" }] },
        { t: "תכונות שמתבטאות אחרת לפי ההורה שממנו עבר החומר הגנטי הן דוגמה להחתמה גנומית (genomic imprinting).", c: [{ s: "EMB", p: 16, q: "examples of genomic imprinting" }] },
        { t: "תסמונות גנים סמוכים אחרות עוברות מכל אחד מההורים. תסמונת מילר־דיקר (Miller-Dieker): מוח חלק (lissencephaly), עיכוב התפתחותי, פרכוסים, ומומי לב ופנים; חסר ב־17p13. רוב מקרי התסמונת הוולוקרדיופציאלית (velocardiofacial, Shprintzen): מומי חך, מומי לב, עיכוב בדיבור, לקויות למידה והפרעה דמוית סכיזופרניה; חסר ב־22q11.", c: [{ s: "EMB", p: 16, q: "including Miller-Dieker syndrome" }] },
        { t: "אתרים שבירים (fragile sites) הם אזורים בכרומוזום שנוטים להיפרד או להישבר בטיפולים מסוימים בתאים, למשל בתרבית לימפוציטים בתווך דל חומצה פולית (folate).", c: [{ s: "EMB", p: 16, q: "Fragile sites are regions of chromosomes" }] },
        { t: "רק האתר בזרוע הארוכה של כרומוזום X (Xq27) קשור לשינוי במראה ובתפקוד: תסמונת X שביר (fragile X syndrome). מאפיינים: מוגבלות שכלית, אוזניים גדולות, לסת בולטת וקשתיות כחולות בהירות.", c: [{ s: "EMB", p: 17, q: "is called the fragile X syndrome" }] },
        { t: "זכרים נפגעים יותר מנקבות (1 ל־1000 לעומת 1 ל־2000). תסמונת X שביר היא הסיבה השנייה בשכיחותה למוגבלות שכלית מחריגה כרומוזומלית, אחרי תסמונת דאון.", c: [{ s: "EMB", p: 17, q: "Males are affected more often than females" }] }
      ] },
      { h: "מוטציות בגן יחיד", covers: ["Gene Mutations"], pts: [
        { t: "מומים מולדים רבים עוברים בתורשה, וחלקם בדפוס מנדלי (mendelian) ברור. מומים רבים נובעים משינוי במבנה או בתפקוד של גן אחד: מוטציה בגן יחיד (single gene mutation).", c: [{ s: "EMB", p: 17, q: "hence the name single gene mutation" }] },
        { t: "לפי ההערכה, מוטציות בגן יחיד אחראיות לכ־8% מכלל המומים באדם.", c: [{ s: "EMB", p: 17, q: "approximately 8% of all human malformations" }] },
        { t: "הגנים קיימים בזוגות, אללים (alleles): עותק אחד מהאם ואחד מהאב. היוצא מן הכלל: כרומוזומי X ו־Y אצל הזכר.", c: [{ s: "EMB", p: 18, q: "genes exist as pairs, or alleles" }] },
        { t: "מוטציה שולטת (dominant): עותק אחד פגום גורם לחריגה, למרות שהאלל השני תקין. מוטציה רצסיבית (recessive): שני העותקים חייבים להיות פגומים, או שהמוטציה על כרומוזום X אצל זכר.", c: [{ s: "EMB", p: 18, q: "it is a dominant mutation" }] },
        { t: "גורמים משנים (modifying factors) יכולים ליצור דרגות שונות בהשפעת גן פגום.", c: [{ s: "EMB", p: 18, q: "Gradations in the effects of mutant genes" }] },
        { t: "מוטציות בגנים שמכוונים התפתחות תקינה אחראיות גם לחלק מהמומים המולדים וממחלות הילדות.", c: [{ s: "EMB", p: 18, q: "the link between key genes in development and their role in clinical syndromes" }] },
        { t: "מוטציות גורמות גם למחלות מטבוליות מולדות (inborn errors of metabolism). המוכרות ביותר: פנילקטונוריה (phenylketonuria), הומוציסטינוריה (homocystinuria) וגלקטוזמיה (galactosemia). לעתים קרובות הן מלוות במוגבלות שכלית (mental retardation) בדרגות שונות.", c: [{ s: "EMB", p: 18, q: "inborn errors of metabolism" }] }
      ] },
      { h: "שיטות אבחון", covers: ["Diagnostic Techniques for Identifying Genetic Abnormalities"], pts: [
        { t: "אנליזה ציטוגנטית (cytogenetic analysis) בודקת את מספר הכרומוזומים ואת שלמותם. היא דורשת תאים מתחלקים, ובדרך כלל תרבית תאים שנעצרה במטפאזה בטיפול כימי.", c: [{ s: "EMB", p: 18, q: "Cytogenetic analysis is used to assess chromosome number and integrity" }] },
        { t: "צביעת גימזה (Giemsa) מראה דפוס פסים בהירים וכהים (G-bands) ייחודי לכל כרומוזום. כל פס מכיל 5 עד 10 מיליון זוגות בסיסים של DNA, ממעט גנים ועד כמה מאות.", c: [{ s: "EMB", p: 18, q: "Chromosomes are stained with Giemsa stain" }] },
        { t: "צביעת פסים ברזולוציה גבוהה במטפאזה מראה יותר פסים, קטעי DNA קטנים יותר, ומקלה על אבחון חסרים קטנים.", c: [{ s: "EMB", p: 18, q: "thereby facilitating diagnosis of small deletions" }] },
        { t: "הכלאה פלואורסצנטית באתר (FISH, fluorescence in situ hybridization) משתמשת בגלאי DNA ספציפיים כדי לקבוע את מספר העותקים של כמה כרומוזומים נבחרים. רואים את התוצאה במיקרוסקופ פלואורסצנטי.", c: [{ s: "EMB", p: 18, q: "fluorescence in situ hybridization" }, { s: "EMB", p: 19, fig: "1.15" }] },
        { t: "דוגמה: גלאי לכרומוזום 21 מראה שלושה אותות בכל תא. זה מאפיין טריזומיה 21.", c: [{ s: "EMB", p: 19, fig: "1.15" }] },
        { t: "קריוטיפ ספקטרלי (spectral karyotype): כל כרומוזום מסומן בגלאי פלואורסצנטי בצבע אחר, ומחשב מנתח את התוצאה.", c: [{ s: "EMB", p: 18, q: "Spectral karyotype analysis is a technique" }] }
      ] }
    ],
    quiz: [
      { sec: "היקף הבעיה", q: "לפי ההערכה בספר, לאיזה חלק מכלל ההתעברויות יש חריגה כרומוזומלית משמעותית?", o: ["כ־25%", "כ־50%", "כ־7%", "כ־2%"], a: 0,
        e: "50% מההתעברויות מסתיימות בהפלה, ול־50% מהן יש חריגה משמעותית. יחד: כ־25%. 7% הם החלק של החריגות הכרומוזומליות מתוך הפגמים המולדים המשמעותיים.", c: [{ s: "EMB", p: 8, q: "approximately 25% of conceptuses have a major chromosomal defect" }] },
      { sec: "מספר כרומוזומים חריג", q: "מה הסיבה השכיחה למספר כרומוזומים חריג?", o: ["אי־היפרדות (nondisjunction) בחלוקה", "שחלוף (crossover)", "שבר בכרומוזום מקרינה", "מוטציה בגן יחיד"], a: 0,
        e: "באי־היפרדות שני בני הזוג ההומולוגיים עוברים לאותו תא. אחרי הפריה נוצרת טריזומיה (47) או מונוזומיה (45).", c: [{ s: "EMB", p: 9, q: "either 47 chromosomes (trisomy) or 45 chromosomes (monosomy)" }] },
      { sec: "מספר כרומוזומים חריג", q: "מהו פסיפס (mosaicism)?", o: ["חלק מתאי הגוף עם מספר כרומוזומים חריג וחלקם תקינים", "כל התאים עם כרומוזום נוסף", "חסר של קטע מכרומוזום", "החלפת קטעים בין כרומוזומים הומולוגיים"], a: 0,
        e: "פסיפס נוצר מאי־היפרדות מיטוטית בחלוקות הראשונות של העובר. חומרת הסימנים תלויה במספר התאים המעורבים ובפיזורם.", c: [{ s: "EMB", p: 9, q: "Such conditions produce mosaicism" }] },
      { sec: "תסמונות טריזומיה", q: "מה שכיחות תסמונת דאון בהתעברויות של נשים בנות 40, לפי הספר?", o: ["כ־1 ל־100", "כ־1 ל־300", "כ־1 ל־2000", "כ־1 ל־20,000"], a: 0,
        e: "1 ל־2000 מתחת לגיל 25, 1 ל־300 בגיל 35, ו־1 ל־100 בגיל 40.", c: [{ s: "EMB", p: 11, q: "approximately 1 in 2000 conceptuses for women under age 25" }] },
      { sec: "תסמונות טריזומיה", q: "ברוב מקרי תסמונת דאון שנובעים מאי־היפרדות מיוטית, היכן קרתה אי־ההיפרדות?", o: ["ביצירת הביצית", "ביצירת הזרע", "בחלוקות הראשונות של העובר", "בהשרשה"], a: 0,
        e: "ב־95% מהמקרים הסיבה היא אי־היפרדות מיוטית, וב־75% מהם היא קרתה ביצירת הביצית.", c: [{ s: "EMB", p: 11, q: "In 95% of cases, the syndrome is caused by trisomy 21" }] },
      { sec: "חריגות בכרומוזומי המין", q: "מהי המונוזומיה היחידה שמאפשרת חיים?", o: ["45,X (תסמונת טרנר)", "47,XXY (תסמונת קליינפלטר)", "טריזומיה 13", "45,Y"], a: 0,
        e: "תסמונת טרנר, 45,X. גם בה 98% מהעוברים מופלים באופן טבעי.", c: [{ s: "EMB", p: 14, q: "the only monosomy compatible with life" }] },
      { sec: "חריגות בכרומוזומי המין", q: "מה הקריוטיפ האופייני בתסמונת קליינפלטר?", o: ["47,XXY", "45,X", "47,XXX", "47,XYY"], a: 0,
        e: "47 כרומוזומים, XXY. השכיחות כ־1 ל־500 זכרים. לפעמים 48,XXXY.", c: [{ s: "EMB", p: 13, q: "sex chromosomal complement of the XXY type" }] },
      { sec: "חריגות מבניות", q: "מיקרו־חסר ב־15q11–15q13 עבר מהאב. איזו תסמונת נוצרת?", o: ["פראדר־וילי", "אנג'למן", "קריאת החתול", "X שביר"], a: 0,
        e: "מהאב: פראדר־וילי. מהאם: אנג'למן. זו דוגמה להחתמה גנומית.", c: [{ s: "EMB", p: 16, q: "Prader-Willi syndrome is produced" }] },
      { sec: "מוטציות בגן יחיד", q: "מוטציה גורמת לחריגה גם כשהאלל השני תקין. איזו מוטציה זו?", o: ["שולטת (dominant)", "רצסיבית (recessive)", "מיקרו־חסר", "טרנסלוקציה מאוזנת"], a: 0,
        e: "במוטציה שולטת מספיק עותק פגום אחד. במוטציה רצסיבית שני העותקים פגומים, או שהמוטציה על X אצל זכר.", c: [{ s: "EMB", p: 18, q: "it is a dominant mutation" }] },
      { sec: "שיטות אבחון", q: "איזו שיטה משתמשת בגלאי DNA פלואורסצנטיים כדי לספור עותקים של כרומוזומים נבחרים?", o: ["FISH", "צביעת גימזה (G-bands)", "PCR", "אולטרסאונד"], a: 0,
        e: "FISH (הכלאה פלואורסצנטית באתר). בטריזומיה 21 הגלאי לכרומוזום 21 מראה שלושה אותות.", c: [{ s: "EMB", p: 18, q: "fluorescence in situ hybridization" }] }
    ]
  },
  {
    id: "week1", unit: 1, src: "EMB", draft: 1, title: "השבוע הראשון: מביוץ להשרשה", pages: "EMB 31–48",
    concept: {
      what: "הפרק עוקב אחרי הביצית מהזקיק ועד הרחם: המחזור השחלתי, הביוץ, ההפריה בחצוצרה, חלוקות הביקוע, יצירת הבלסטוציסט ותחילת ההשרשה ביום השישי. הוא עוסק גם באמצעי מניעה, באי־פוריות ובשינויים ברירית הרחם.",
      why: "אלה הבסיס להבנת המחזור, הפוריות, אמצעי המניעה וההיריון המוקדם, נושאים שמיילדת מסבירה ומלווה.",
      c: [{ s: "EMB", p: 43, q: "by the end of the first week of development" }, { s: "EMB", p: 31, q: "These sexual cycles are controlled by the hypothalamus" }]
    },
    lesson: [
      { h: "המחזור השחלתי", covers: ["First Week of Development: Ovulation to Implantation", "Ovarian Cycle"], pts: [
        { t: "מגיל ההתבגרות האישה עוברת מחזורים חודשיים סדירים. ההיפותלמוס (hypothalamus) שולט במחזורים.", c: [{ s: "EMB", p: 31, q: "These sexual cycles are controlled by the hypothalamus" }] },
        { t: "ההיפותלמוס מפריש הורמון משחרר גונדוטרופינים (GnRH, gonadotropin-releasing hormone). הוא פועל על האונה הקדמית של בלוטת יותרת המוח (anterior pituitary), שמפרישה גונדוטרופינים (gonadotropins): FSH ו־LH. הם מגרים ומווסתים את השינויים המחזוריים בשחלה.", c: [{ s: "EMB", p: 31, q: "Gonadotropin-releasing hormone (GnRH) produced by the hypothalamus" }] },
        { t: "בתחילת כל מחזור שחלתי, FSH מגרה 15 עד 20 זקיקים בשלב הראשוני (טרום־חללי) לגדול.", c: [{ s: "EMB", p: 31, q: "15 to 20 primary (preantral) stage follicles are stimulated to grow" }] },
        { t: "FSH אינו נחוץ כדי שזקיק קדמון יגיע לשלב הזקיק הראשוני. אבל בלעדיו הזקיקים הראשוניים מתים. כך FSH \"מציל\" 15 עד 20 זקיקים מתוך מאגר שנוצר כל הזמן.", c: [{ s: "EMB", p: 31, q: "The hormone is not necessary to promote" }, { s: "EMB", p: 32, fig: "2.1" }] },
        { t: "בדרך כלל רק זקיק אחד מגיע להבשלה מלאה, ורק ביצית אחת משתחררת. השאר מתנוונים. זקיק שמתנוון מוחלף ברקמת חיבור ויוצר גופיף אטרטי (corpus atreticum).", c: [{ s: "EMB", p: 31, q: "forming a corpus atreticum" }] },
        { t: "FSH מגרה גם את הבשלת תאי הגרנולוזה. ההתרבות שלהם מתווכת בגורם GDF-9 (growth differentiation factor-9), ממשפחת TGF-β (transforming growth factor-β).", c: [{ s: "EMB", p: 31, q: "FSH also stimulates" }, { s: "EMB", p: 32, q: "a member of the transforming growth factor" }] },
        { t: "תאי הגרנולוזה ותאי התקה מייצרים יחד אסטרוגנים (estrogens). האסטרוגנים: מכניסים את רירית הרחם (endometrium) לשלב הזקיקי או השגשוגי (proliferative); מדללים את ריר צוואר הרחם כדי שתאי זרע יעברו; ומגרים את בלוטת יותרת המוח להפריש LH.", c: [{ s: "EMB", p: 32, q: "In cooperation, granulosa and thecal cells produce estrogens" }] },
        { t: "באמצע המחזור יש עלייה חדה ב־LH (LH surge). היא: מעלה את ריכוז הגורם מקדם ההבשלה (maturation-promoting factor), והביצית מסיימת את מיוזה I ומתחילה את מיוזה II; מגרה ייצור פרוגסטרון (progesterone) בתאי הסטרומה של הזקיק, תהליך שנקרא לוטאיניזציה (luteinization); וגורמת לקרע הזקיק ולביוץ.", c: [{ s: "EMB", p: 32, q: "At mid-cycle, there is an LH surge" }] }
      ] },
      { h: "ביוץ", covers: ["OVULATION", "Ovulation"], pts: [
        { t: "בימים שלפני הביוץ (ovulation), בהשפעת FSH ו־LH, הזקיק המשני גדל מהר לקוטר של 25 מ\"מ.", c: [{ s: "EMB", p: 32, q: "the secondary follicle grows rapidly to a diameter of 25 mm" }] },
        { t: "העלייה החדה ב־LH מסיימת את מיוזה I, והזקיק נכנס לשלב הטרום־ביוצי. מיוזה II מתחילה, והביצית נעצרת במטפאזה כ־3 שעות לפני הביוץ.", c: [{ s: "EMB", p: 32, q: "the oocyte is arrested in metaphase approximately 3 hours before ovulation" }] },
        { t: "פני השחלה בולטים במקום אחד, ובקודקוד הבליטה מופיע כתם חסר כלי דם, הסטיגמה (stigma).", c: [{ s: "EMB", p: 32, q: "an avascular spot, the stigma, appears" }, { s: "EMB", p: 33, fig: "2.2" }] },
        { t: "ריכוז LH גבוה מגביר את פעילות האנזים קולגנאז (collagenase), שמפרק את סיבי הקולגן סביב הזקיק. רמות הפרוסטגלנדינים (prostaglandins) עולות וגורמות להתכווצויות שריר בדופן השחלה.", c: [{ s: "EMB", p: 32, q: "The high concentration of LH increases collagenase activity" }] },
        { t: "ההתכווצויות דוחפות החוצה את הביצית עם תאי הגרנולוזה שסביבה, מאזור הקומולוס אופורוס. זה הביוץ: הביצית יוצאת מהשחלה.", c: [{ s: "EMB", p: 32, q: "Those contractions extrude the oocyte" }, { s: "EMB", p: 33, q: "breaks free (ovulation)" }] },
        { t: "חלק מתאי הקומולוס מסתדרים מחדש סביב הזונה פלוצידה ויוצרים את הקורונה רדיאטה (corona radiata).", c: [{ s: "EMB", p: 33, q: "to form the corona radiata" }] },
        { t: "בזמן הביוץ חלק מהנשים חשות כאב קל, \"כאב אמצע\" (middle pain), כי הוא מופיע בדרך כלל באמצע המחזור.", c: [{ s: "EMB", p: 33, q: "known as middle pain" }] },
        { t: "הביוץ מלווה בדרך כלל בעלייה בטמפרטורת הגוף הבסיסית (basal temperature). אפשר לעקוב אחריה כדי לזהות את מועד הביוץ.", c: [{ s: "EMB", p: 33, q: "accompanied by a rise in basal temperature" }] },
        { t: "חלק מהנשים אינן מבייצות בגלל ריכוז נמוך של גונדוטרופינים. אפשר לתת להן תכשיר שמגרה הפרשת גונדוטרופינים, וכך ביוץ.", c: [{ s: "EMB", p: 33, q: "Some women fail to ovulate because of a low concentration of gonadotropins" }] },
        { t: "התכשירים יעילים, אבל גורמים לעתים קרובות לביוץ מרובה. הסיכון להיריון מרובה עוברים אצל הנשים האלה גבוה פי 10 מבאוכלוסייה הכללית.", c: [{ s: "EMB", p: 33, q: "10 times higher in these women than in the general population" }] }
      ] },
      { h: "הגופיף הצהוב", covers: ["CORPUS LUTEUM", "CORPUS ALBICANS"], pts: [
        { t: "אחרי הביוץ, תאי הגרנולוזה שנשארו בדופן הזקיק, יחד עם תאי התקה הפנימית, מקבלים אספקת דם מכלי הדם שמסביב.", c: [{ s: "EMB", p: 33, q: "are vascularized by surrounding vessels" }] },
        { t: "בהשפעת LH התאים מקבלים פיגמנט צהבהב והופכים לתאים לוטאליים (lutean cells). הם יוצרים את הגופיף הצהוב (corpus luteum) ומפרישים פרוגסטרון.", c: [{ s: "EMB", p: 33, q: "which form the corpus luteum and secrete the hormone progesterone" }] },
        { t: "פרוגסטרון, יחד עם אסטרוגנים, מכניס את רירית הרחם לשלב ההפרשה (secretory, progestational), כהכנה להשרשת העובר.", c: [{ s: "EMB", p: 33, q: "progestational or secretory stage in preparation for implantation" }] },
        { t: "אם אין הפריה, הגופיף הצהוב מגיע לשיא ההתפתחות כ־9 ימים אחרי הביוץ. אפשר לזהות אותו כבליטה צהבהבה על פני השחלה.", c: [{ s: "EMB", p: 35, q: "approximately 9 days after ovulation" }] },
        { t: "אחר כך התאים הלוטאליים מתנוונים, והגופיף הצהוב מצטמק לרקמת צלקת סיבית: הגופיף הלבן (corpus albicans). ייצור הפרוגסטרון יורד, וזה מתחיל את הדימום הווסתי.", c: [{ s: "EMB", p: 37, q: "the corpus albicans" }, { s: "EMB", p: 37, q: "precipitating menstrual bleeding" }] },
        { t: "אם יש הפריה, ההורמון hCG (human chorionic gonadotropin, גונדוטרופין כוריוני אנושי) מונע את ניוון הגופיף הצהוב. את ה־hCG מפריש הסינציוטרופובלסט (syncytiotrophoblast) של העובר המתפתח.", c: [{ s: "EMB", p: 37, q: "human chorionic gonadotropin (hCG)" }] },
        { t: "הגופיף הצהוב ממשיך לגדול והופך לגופיף הצהוב של ההיריון (corpus luteum graviditatis). בסוף החודש השלישי הוא יכול להגיע לשליש עד חצי מגודל השחלה.", c: [{ s: "EMB", p: 37, q: "one-third to one-half of the total size of the ovary" }] },
        { t: "התאים הלוטאליים מפרישים פרוגסטרון עד סוף החודש הרביעי. אחר כך הם נסוגים בהדרגה, כשהשליה (placenta) מפרישה מספיק פרוגסטרון לשמירת ההיריון.", c: [{ s: "EMB", p: 37, q: "continue to secrete progesterone until the end of the fourth month" }] },
        { t: "הסרת הגופיף הצהוב של ההיריון לפני החודש הרביעי מובילה בדרך כלל להפלה.", c: [{ s: "EMB", p: 37, q: "Removal of the corpus luteum of pregnancy before the fourth month" }] }
      ] },
      { h: "הובלת הביצית בחצוצרה", covers: ["OOCYTE TRANSPORT"], pts: [
        { t: "מעט לפני הביוץ, הפרנדות (fimbriae) של החצוצרה (oviduct) מתחילות לגרוף את פני השחלה, והחצוצרה מתכווצת בקצב.", c: [{ s: "EMB", p: 35, q: "the tube itself begins to contract rhythmically" }, { s: "EMB", p: 35, fig: "2.4" }] },
        { t: "לפי ההשערה, תנועות הגריפה של הפרנדות ותנועת הריסים (cilia) של רירית החצוצרה מכניסות את הביצית לחצוצרה.", c: [{ s: "EMB", p: 35, q: "motion of cilia on the epithelial lining" }] },
        { t: "בתוך החצוצרה תאי הקומולוס מנתקים את המגע עם הביצית. הריסים מקדמים את הביצית, וקצב ההובלה תלוי במצב ההורמונלי.", c: [{ s: "EMB", p: 35, q: "it is propelled by cilia" }] },
        { t: "באדם, הביצית המופרית מגיעה לחלל הרחם כ־3 עד 4 ימים אחרי ההפריה.", c: [{ s: "EMB", p: 35, q: "reaches the uterine lumen in approximately 3 to" }] }
      ] },
      { h: "הדרך להפריה", covers: ["Fertilization"], pts: [
        { t: "ההפריה (fertilization) היא איחוי תא המין של הגבר ושל האישה. היא קורית באמפולה (ampulla) של החצוצרה, החלק הרחב ביותר, הקרוב לשחלה.", c: [{ s: "EMB", p: 37, q: "occurs in the ampullary region of the uterine tube" }] },
        { t: "תאי זרע יכולים להישאר חיים בדרכי המין של האישה כמה ימים.", c: [{ s: "EMB", p: 38, q: "remain viable in the female reproductive tract for several days" }] },
        { t: "רק 1% מתאי הזרע שבנרתיק נכנסים לצוואר הרחם (cervix), ושם הם יכולים לשרוד שעות רבות.", c: [{ s: "EMB", p: 38, q: "Only 1% of sperm deposited in the vagina enter the cervix" }] },
        { t: "מצוואר הרחם לחצוצרה תאי הזרע נעים בעיקר בכוחות עצמם. הדרך נמשכת לפחות 2 עד 7 שעות. באיסתמוס (isthmus) הם מאטים ועוצרים.", c: [{ s: "EMB", p: 38, q: "requires a minimum of 2 to 7 hours" }] },
        { t: "בזמן הביוץ הם חוזרים לנוע, אולי בגלל חומרים מושכים מתאי הקומולוס, ושוחים לאמפולה.", c: [{ s: "EMB", p: 38, q: "perhaps because of chemoattractants produced by cumulus cells" }] },
        { t: "תאי זרע אינם יכולים להפרות מיד. קודם הם עוברים קפציטציה (capacitation) ותגובה אקרוזומלית (acrosome reaction).", c: [{ s: "EMB", p: 38, q: "must undergo (a) capacitation and" }] },
        { t: "קפציטציה היא תקופת הכשרה בדרכי המין של האישה, כ־7 שעות באדם, ובעיקר בחצוצרה. בזמן הזה מוסרים מעל האקרוזום ציפוי גליקופרוטאין וחלבוני נוזל הזרע. רק תאי זרע שעברו קפציטציה עוברים את תאי הקורונה.", c: [{ s: "EMB", p: 38, q: "Capacitation is a period of conditioning" }, { s: "EMB", p: 38, q: "Only capacitated sperm can" }] },
        { t: "התגובה האקרוזומלית קורית אחרי ההיקשרות לזונה פלוצידה, ובגלל חלבוני הזונה. היא משחררת אנזימים לחדירה דרך הזונה, ביניהם אקרוזין (acrosin) וחומרים דמויי טריפסין (trypsin).", c: [{ s: "EMB", p: 38, q: "The acrosome reaction, which occurs after binding to the zona pellucida" }] }
      ] },
      { h: "שלושת שלבי ההפריה", covers: ["PHASE 1: PENETRATION OF THE CORONA RADIATA", "PHASE 2: PENETRATION OF THE ZONA PELLUCIDA", "PHASE 3: FUSION OF THE OOCYTE AND SPERM CELL MEMBRANES"], pts: [
        { t: "שלב 1: חדירה דרך הקורונה רדיאטה. מ־200 עד 300 מיליון תאי זרע, רק 300 עד 500 מגיעים לאתר ההפריה, ורק אחד מפרה. לפי ההשערה, האחרים עוזרים לו לעבור את המחסומים.", c: [{ s: "EMB", p: 38, q: "only 300 to 500 reach the site of fertilization" }, { s: "EMB", p: 36, fig: "2.5" }] },
        { t: "שלב 2: חדירה דרך הזונה פלוצידה. הזונה היא מעטפת גליקופרוטאין סביב הביצית. ההיקשרות אליה והתגובה האקרוזומלית מתווכות בחלבון הזונה ZP3.", c: [{ s: "EMB", p: 38, q: "mediated by the ligand ZP3, a zona protein" }] },
        { t: "כשראש תא הזרע נוגע בקרום הביצית, הגרגירים הקורטיקליים (cortical granules) משחררים אנזימים ליזוזומליים. הם משנים את הזונה (zona reaction) כך שתאי זרע נוספים לא יחדרו.", c: [{ s: "EMB", p: 39, q: "alter properties of the zona pellucida (zona reaction)" }] },
        { t: "שלב 3: איחוי הקרומים. ההיצמדות מתווכת בחלקה באינטגרינים (integrins) של הביצית ובדיסאינטגרינים (disintegrins) של תא הזרע. האיחוי הוא עם הקרום שמכסה את החלק האחורי של ראש תא הזרע.", c: [{ s: "EMB", p: 39, q: "interaction of integrins on the oocyte and their ligands, disintegrins, on sperm" }] },
        { t: "באדם, גם הראש וגם הזנב של תא הזרע נכנסים לציטופלזמה של הביצית. הקרום שלו נשאר על פני הביצית.", c: [{ s: "EMB", p: 39, q: "both the head and tail of the spermatozoon enter the" }] },
        { t: "תגובה 1 של הביצית: תגובה קורטיקלית ותגובת הזונה. קרום הביצית נעשה אטום לתאי זרע אחרים, והזונה משנה את המבנה שלה. כך נמנעת פוליספרמיה (polyspermy), חדירה של יותר מתא זרע אחד.", c: [{ s: "EMB", p: 39, q: "These reactions prevent polyspermy" }] },
        { t: "תגובה 2: הביצית מסיימת את מיוזה II. תא בת אחד, כמעט בלי ציטופלזמה, הוא גופיף הקוטב השני (second polar body). בתא השני הכרומוזומים (22 ועוד X) יוצרים את הפרונוקלאוס הנקבי (female pronucleus).", c: [{ s: "EMB", p: 39, q: "known as the female pronucleus" }, { s: "EMB", p: 37, fig: "2.6" }] },
        { t: "תגובה 3: הפעלה מטבולית של הביצית. כנראה תא הזרע נושא את הגורם המפעיל.", c: [{ s: "EMB", p: 39, q: "Metabolic activation of the egg" }] },
        { t: "גרעין תא הזרע מתנפח ויוצר את הפרונוקלאוס הזכרי (male pronucleus). הזנב מתנתק ומתנוון. שני הפרונוקלאוסים זהים במראה.", c: [{ s: "EMB", p: 39, q: "forms the male pronucleus" }] },
        { t: "כל פרונוקלאוס משכפל את ה־DNA שלו. אחר כך 23 הכרומוזומים מהאם ו־23 מהאב מסתדרים על הכישור, והחלוקה המיטוטית הראשונה יוצרת את שלב שני התאים.", c: [{ s: "EMB", p: 39, q: "each pronucleus must replicate its DNA" }, { s: "EMB", p: 40, fig: "2.7" }] },
        { t: "תוצאות ההפריה: חזרה למספר הדיפלואידי, חצי מהאב וחצי מהאם, בצירוף חדש; קביעת המין הכרומוזומלי (תא זרע עם X: עובר XX, נקבה; תא זרע עם Y: עובר XY, זכר); ותחילת חלוקות הביקוע.", c: [{ s: "EMB", p: 40, q: "the chromosomal sex of the embryo is determined" }] },
        { t: "בלי הפריה, הביצית מתנוונת בדרך כלל 24 שעות אחרי הביוץ.", c: [{ s: "EMB", p: 40, q: "the oocyte usually degenerates 24 hours after ovulation" }] }
      ] },
      { h: "אמצעי מניעה", covers: ["Contraceptive Methods"], pts: [
        { t: "אמצעי מחסום (barrier): קונדום לגבר, מלטקס ולעתים עם קוטל זרע (spermicide); קונדום לאישה, מפוליאורתן, שמצפה את הנרתיק; וגם דיאפרגמה (diaphragm), כיפה צווארית (cervical cap) וספוג למניעת היריון.", c: [{ s: "EMB", p: 40, q: "Barrier techniques of contraception include the male condom" }] },
        { t: "הגלולה למניעת היריון משלבת אסטרוגן ופרוגסטין (progestin, אנלוג של פרוגסטרון). יחד הם מונעים ביוץ אבל מאפשרים וסת.", c: [{ s: "EMB", p: 40, q: "which together inhibit ovulation but permit menstruation" }] },
        { t: "שני ההורמונים מונעים את הפרשת FSH ו־LH מבלוטת יותרת המוח. לפי הספר, לוקחים את הגלולות 21 יום ומפסיקים כדי לאפשר וסת.", c: [{ s: "EMB", p: 41, q: "The pills are taken for 21 days" }] },
        { t: "דפו־פרוורה (Depo-Provera) היא תרכובת פרוגסטין. לפי הספר, שתל תת־עורי מונע ביוץ עד 5 שנים, וזריקה לשריר עד 23 חודשים.", c: [{ s: "EMB", p: 41, q: "prevent ovulation for up to 5 years or 23" }] },
        { t: "התקן תוך־רחמי (IUD, intrauterine device): לפי הספר, מנגנון הפעולה אינו ברור. אולי הוא פועל ישירות על תאי הזרע והביציות, או מעכב את השלבים שלפני ההשרשה.", c: [{ s: "EMB", p: 41, q: "The intrauterine device (IUD) is placed in the uterine cavity" }] },
        { t: "RU-486 (מיפפריסטון, mifepristone) גורם להפלה אם ניתן בתוך 8 שבועות מהווסת הקודמת. הוא כנראה פועל כנוגד פרוגסטרון.", c: [{ s: "EMB", p: 41, q: "within 8 weeks of the previous menses" }] },
        { t: "גלולה לגבר נבדקה בניסויים קליניים: אנדרוגן סינתטי שמונע הפרשת LH ו־FSH. הוא עוצר את ייצור הזרע (אצל 70% עד 90% מהגברים) או מוריד אותו לרמה של אי־פוריות.", c: [{ s: "EMB", p: 41, q: "A male “pill” has been developed" }] },
        { t: "כריתת צינור הזרע (vasectomy) וקשירת חצוצרות (tubal ligation) יעילות. לפי הספר, שתיהן הפיכות, אבל לא בכל מקרה.", c: [{ s: "EMB", p: 41, q: "Vasectomy and tubal ligation are effective means of contraception" }] }
      ] },
      { h: "אי־פוריות והפריה חוץ־גופית", covers: ["Infertility"], pts: [
        { t: "אי־פוריות (infertility) היא בעיה של 15% עד 30% מהזוגות.", c: [{ s: "EMB", p: 41, q: "Infertility is a problem for 15% to 30% of couples" }] },
        { t: "אצל הגבר: מעט מדי תאי זרע, תנועתיות חלשה, או שניהם. שפיכה תקינה: 3 עד 4 מ\"ל, כ־100 מיליון תאי זרע למ\"ל. גברים עם 20 מיליון למ\"ל, או 50 מיליון בכל השפיכה, בדרך כלל פוריים.", c: [{ s: "EMB", p: 41, q: "with approximately 100 million sperm per ml" }] },
        { t: "אצל האישה: חצוצרות חסומות (לרוב בגלל מחלה דלקתית של האגן, PID, pelvic inflammatory disease), ריר צוואר רחם עוין, חיסון (immunity) נגד תאי זרע, היעדר ביוץ וסיבות נוספות.", c: [{ s: "EMB", p: 41, q: "occluded oviducts (most commonly caused by pelvic" }] },
        { t: "הפריה חוץ־גופית (IVF, in vitro fertilization): מגרים גדילת זקיקים בגונדוטרופינים. שואבים ביציות בלפרוסקופיה (laparoscopy) מעט לפני הביוץ, כשהביצית בשלבים המאוחרים של מיוזה I.", c: [{ s: "EMB", p: 41, q: "Oocytes are recovered by laparoscopy" }] },
        { t: "מוסיפים תאי זרע לביצית בתווך גידול. עוקבים אחרי הביציות המופרות עד שלב שמונה התאים, ואז מחזירים אותן לרחם.", c: [{ s: "EMB", p: 41, q: "Fertilized eggs are monitored to the eight-cell stage" }] },
        { t: "עוברים בשלב שלפני ההשרשה עמידים לפגיעה טרטוגנית (teratogenic), ולכן לפי הספר הסיכון למומים בהפריה חוץ־גופית נמוך.", c: [{ s: "EMB", p: 41, q: "preimplantation-stage embryos are resistant to teratogenic insult" }] },
        { t: "חיסרון: שיעור הצלחה נמוך. לפי הספר, רק 20% מהביציות המופרות מושרשות ומתפתחות עד הלידה. לכן מפרים ומחזירים ארבע או חמש ביציות, ולפעמים זה מוביל ללידה מרובת עוברים.", c: [{ s: "EMB", p: 41, q: "only 20% of fertilized ova implant and develop to term" }] },
        { t: "GIFT (gamete intrafallopian transfer): ביציות ותאי זרע מוכנסים לאמפולה של החצוצרה, וההפריה קורית שם. ZIFT (zygote intrafallopian transfer): ביציות מופרות מוכנסות לאמפולה. שתי השיטות דורשות חצוצרות פתוחות.", c: [{ s: "EMB", p: 41, q: "gamete intrafallopian transfer (GIFT)" }, { s: "EMB", p: 42, q: "Both of these methods require patent uterine" }] },
        { t: "אי־פוריות קשה של הגבר: מעט מאוד תאי זרע חיים (oligozoospermia) או אף אחד (azoospermia). הפתרון: הזרקת תא זרע לציטופלזמה של הביצית (ICSI, intracytoplasmic sperm injection). אפשר לקחת את תא הזרע מכל נקודה בדרכי המין של הגבר.", c: [{ s: "EMB", p: 42, q: "intracytoplasmic sperm injection (ICSI)" }] },
        { t: "לפי הספר, ב־ICSI יש סיכון מוגבר לחסרים בכרומוזום Y בעובר, אבל לא לחריגות כרומוזומליות אחרות.", c: [{ s: "EMB", p: 42, q: "increased risk for fetuses to have Y chromosome deletions" }] }
      ] },
      { h: "חלוקות הביקוע", fig: "week1", covers: ["Cleavage"], pts: [
        { t: "משלב שני התאים, הזיגוטה עוברת סדרת חלוקות מיטוטיות: הביקוע (cleavage). התאים, הבלסטומרים (blastomeres), קטנים יותר בכל חלוקה.", c: [{ s: "EMB", p: 42, q: "are known as blastomeres" }, { s: "EMB", p: 42, fig: "2.8" }] },
        { t: "עד שלב שמונה התאים הם גוש רופף. אחרי החלוקה השלישית הם נצמדים זה לזה בחיבורים הדוקים (tight junctions) ויוצרים כדור צפוף. התהליך נקרא דחיסה (compaction).", c: [{ s: "EMB", p: 42, q: "This process, compaction" }, { s: "EMB", p: 43, fig: "2.9" }] },
        { t: "הדחיסה מפרידה בין תאים פנימיים, שמתקשרים זה עם זה בחיבורי פער (gap junctions), לבין תאים חיצוניים.", c: [{ s: "EMB", p: 42, q: "segregates inner cells" }] },
        { t: "כ־3 ימים אחרי ההפריה התאים מתחלקים שוב ויוצרים מורולה (morula) של 16 תאים.", c: [{ s: "EMB", p: 42, q: "divide again to form a 16-cell morula" }] },
        { t: "התאים הפנימיים של המורולה הם מסת התאים הפנימית (inner cell mass), וממנה נוצרות רקמות העובר עצמו. התאים החיצוניים הם מסת התאים החיצונית (outer cell mass), וממנה נוצר הטרופובלסט (trophoblast), שתורם בהמשך לשליה.", c: [{ s: "EMB", p: 43, q: "the outer cell mass forms the trophoblast" }] },
        { t: "לוח זמנים, מההפריה: שני תאים כ־30 שעות; ארבעה תאים כ־40 שעות; 12 עד 16 תאים כ־3 ימים; מורולה מאוחרת כ־4 ימים. כל הזמן הזה הבלסטומרים מוקפים בזונה פלוצידה, שנעלמת בסוף היום הרביעי.", c: [{ s: "EMB", p: 42, fig: "2.8" }] }
      ] },
      { h: "הבלסטוציסט ותחילת ההשרשה", covers: ["Blastocyst Formation"], pts: [
        { t: "בערך כשהמורולה נכנסת לחלל הרחם, נוזל חודר דרך הזונה פלוצידה לרווחים בין התאים. הרווחים מתאחדים לחלל אחד, הבלסטוצל (blastocele). מעכשיו העובר (embryo) הוא בלסטוציסט (blastocyst).", c: [{ s: "EMB", p: 43, q: "the blastocele, forms" }, { s: "EMB", p: 44, fig: "2.10" }] },
        { t: "תאי מסת התאים הפנימית נקראים עכשיו אמבריובלסט (embryoblast) ונמצאים בקוטב אחד. תאי הטרופובלסט משתטחים ויוצרים את הדופן האפיתליאלית של הבלסטוציסט.", c: [{ s: "EMB", p: 43, q: "now called the embryoblast" }] },
        { t: "הזונה פלוצידה נעלמה, וההשרשה (implantation) יכולה להתחיל.", c: [{ s: "EMB", p: 43, q: "has disappeared, allowing implantation to begin" }] },
        { t: "בערך ביום השישי, תאי הטרופובלסט שמעל האמבריובלסט מתחילים לחדור בין תאי האפיתל של רירית הרחם. הימים נספרים מההפריה.", c: [{ s: "EMB", p: 43, q: "about the sixth day" }] },
        { t: "ההיצמדות והחדירה מתווכות באינטגרינים של הטרופובלסט ובמולקולות התווך החוץ־תאי למינין (laminin) ופיברונקטין (fibronectin). קולטנים ללמינין מקדמים היצמדות, וקולטנים לפיברונקטין מגרים נדידה.", c: [{ s: "EMB", p: 43, q: "Integrin receptors for laminin promote attachment" }] },
        { t: "ההשרשה היא תוצאה של פעולה הדדית של הטרופובלסט ושל רירית הרחם.", c: [{ s: "EMB", p: 43, q: "implantation is the result of mutual trophoblastic and endometrial action" }] },
        { t: "בסוף השבוע הראשון הזיגוטה עברה את שלבי המורולה והבלסטוציסט, והתחילה להשתרש ברירית הרחם.", c: [{ s: "EMB", p: 43, q: "by the end of the first week of development" }] }
      ] },
      { h: "זיגוטות חריגות", covers: ["Abnormal Zygotes"], pts: [
        { t: "המספר המדויק של זיגוטות חריגות אינו ידוע. בדרך כלל הן אובדות 2 עד 3 שבועות אחרי ההפריה, לפני שהאישה יודעת שהיא בהיריון.", c: [{ s: "EMB", p: 44, q: "usually lost within 2 to 3 weeks of fertilization" }] },
        { t: "לפי ההערכה, עד 50% מההריונות מסתיימים בהפלה טבעית, וחצי מההפלות נובעות מחריגות כרומוזומליות.", c: [{ s: "EMB", p: 44, q: "as many as 50% of pregnancies end in spontaneous abortion" }] },
        { t: "ההפלות האלה הן סינון טבעי של עוברים עם פגמים. לפי הספר, בלעדיהן לכ־12% מהתינוקות היו פגמים מולדים, במקום 2% עד 3%.", c: [{ s: "EMB", p: 45, q: "approximately 12% instead of 2% to 3%" }] },
        { t: "בשילוב הפריה חוץ־גופית ותגובת שרשרת של פולימראז (PCR, polymerase chain reaction) בודקים עוברים לפגמים גנטיים: מוציאים בלסטומר אחד מעובר מוקדם ומגבירים את ה־DNA שלו לבדיקה.", c: [{ s: "EMB", p: 45, q: "Single blastomeres from early-stage embryos can be removed" }] }
      ] },
      { h: "הרחם בזמן ההשרשה", fig: "cycle", covers: ["Uterus at Time of Implantation"], pts: [
        { t: "לדופן הרחם שלוש שכבות: רירית הרחם (endometrium) מבפנים; שכבת השריר (myometrium), שכבה עבה של שריר חלק; והצפק שמכסה מבחוץ (perimetrium).", c: [{ s: "EMB", p: 45, q: "The wall of the uterus consists of three layers" }] },
        { t: "מגיל ההתבגרות (11 עד 13) ועד הבלות (menopause, 45 עד 50), רירית הרחם משתנה במחזור של כ־28 יום, בשליטה הורמונלית של השחלה.", c: [{ s: "EMB", p: 45, q: "From puberty (11–13 years) until menopause (45–50 years)" }] },
        { t: "במחזור הווסתי שלושה שלבים: השלב הזקיקי או השגשוגי (proliferative), שלב ההפרשה (secretory, progestational) והשלב הווסתי (menstrual).", c: [{ s: "EMB", p: 45, q: "the follicular or proliferative phase" }, { s: "EMB", p: 46, fig: "2.12" }] },
        { t: "השלב השגשוגי מתחיל בסוף הווסת, בהשפעת אסטרוגן, ובמקביל לגדילת הזקיקים בשחלה.", c: [{ s: "EMB", p: 46, q: "is under the influence of estrogen" }] },
        { t: "שלב ההפרשה מתחיל כ־2 עד 3 ימים אחרי הביוץ, בתגובה לפרוגסטרון מהגופיף הצהוב.", c: [{ s: "EMB", p: 46, q: "The secretory phase begins approximately 2 to 3 days after ovulation" }] },
        { t: "בזמן ההשרשה הרירית בשלב ההפרשה: הבלוטות והעורקים מתפתלים, והרקמה עסיסית. אפשר להבחין בשלוש שכבות: שכבה דחוסה (compact) בשטח, שכבה ספוגית (spongy) באמצע, ושכבה בסיסית (basal) דקה.", c: [{ s: "EMB", p: 46, q: "a superficial compact layer, an" }] },
        { t: "בדרך כלל הבלסטוציסט מושרש בדופן הקדמית או האחורית של גוף הרחם, בין פתחי הבלוטות.", c: [{ s: "EMB", p: 46, q: "along the anterior or posterior" }] },
        { t: "אם אין הפריה, הוורידונים והסינוסים מתמלאים בתאי דם, ודם דולף לרקמה. בתחילת הווסת דם יוצא מהעורקים השטחיים, וחלקי סטרומה ובלוטות מתנתקים.", c: [{ s: "EMB", p: 46, q: "When the menstrual phase begins, blood escapes from superficial arteries" }] },
        { t: "במשך 3 או 4 הימים הבאים השכבה הדחוסה והשכבה הספוגית נפלטות מהרחם. רק השכבה הבסיסית נשארת.", c: [{ s: "EMB", p: 46, q: "During the following 3 or 4 days" }, { s: "EMB", p: 47, q: "the basal layer is the only part of the endometrium that is retained" }] },
        { t: "לשכבה הבסיסית עורקים משלה, העורקים הבסיסיים (basal arteries). היא משמשת שכבת התחדשות, שממנה נבנים מחדש הבלוטות והעורקים בשלב השגשוגי.", c: [{ s: "EMB", p: 47, q: "functions as the regenerative layer" }, { s: "EMB", p: 47, fig: "2.13" }] }
      ] },
      { h: "סיכום השבוע הראשון ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "בכל מחזור כמה זקיקים מתחילים לגדול, ובדרך כלל רק ביצית אחת משתחררת. בביוץ הביצית נמצאת במטפאזה של מיוזה II, מוקפת זונה פלוצידה ותאי גרנולוזה.", c: [{ s: "EMB", p: 47, q: "At ovulation, the oocyte is in metaphase of the second" }] },
        { t: "לפני ההפריה תאי הזרע עוברים קפציטציה ותגובה אקרוזומלית. בהפריה הם חודרים את הקורונה רדיאטה, את הזונה פלוצידה ואת קרום הביצית.", c: [{ s: "EMB", p: 48, q: "During fertilization, the spermatozoon must penetrate" }] },
        { t: "תוצאות ההפריה: מספר דיפלואידי, קביעת המין הכרומוזומלי ותחילת הביקוע.", c: [{ s: "EMB", p: 48, q: "The results of fertilization are" }] },
        { t: "המורולה נכנסת לרחם ביום השלישי או הרביעי אחרי ההפריה, ונוצר בלסטוציסט. המסה הפנימית תהיה העובר; המסה החיצונית תהיה הטרופובלסט.", c: [{ s: "EMB", p: 48, q: "As the morula enters the uterus on the third or fourth day after fertilization" }] },
        { t: "בזמן ההשרשה הרחם בשלב ההפרשה. בלי הפריה השכבות הדחוסה והספוגית נושרות, והשכבה הבסיסית בונה אותן מחדש במחזור הבא.", c: [{ s: "EMB", p: 48, q: "The basal layer remains to regenerate" }] },
        { t: "שאלות התרגול בספר עוסקות בסיבות לאי־פוריות. התשובות בנספח, שאינו נמצא בעותק שלנו. שאלות דומות נמצאות בבוחן של הפרק.", c: [{ s: "EMB", p: 48, q: "What are the primary causes of infertility in men and women" }] }
      ] }
    ],
    quiz: [
      { sec: "המחזור השחלתי", q: "איזה הורמון מגרה 15 עד 20 זקיקים ראשוניים לגדול בתחילת כל מחזור?", o: ["FSH", "LH", "פרוגסטרון", "hCG"], a: 0,
        e: "FSH מגרה 15 עד 20 זקיקים ראשוניים לגדול. בלעדיו הם מתנוונים. עליית LH באמצע המחזור גורמת לביוץ.", c: [{ s: "EMB", p: 31, q: "15 to 20 primary (preantral) stage follicles are stimulated to grow" }] },
      { sec: "המחזור השחלתי", q: "מה מהבאים אינו תוצאה של העלייה החדה ב־LH באמצע המחזור?", o: ["דילול ריר צוואר הרחם", "סיום מיוזה I בביצית", "ייצור פרוגסטרון (לוטאיניזציה)", "קרע הזקיק וביוץ"], a: 0,
        e: "דילול ריר צוואר הרחם הוא פעולה של האסטרוגנים. עליית LH מסיימת את מיוזה I, מגרה ייצור פרוגסטרון וגורמת לביוץ.", c: [{ s: "EMB", p: 32, q: "At mid-cycle, there is an LH surge" }] },
      { sec: "ביוץ", q: "פי כמה גבוה הסיכון להיריון מרובה עוברים אצל נשים שמקבלות תכשיר לגירוי ביוץ, לפי הספר?", o: ["פי 10", "פי 2", "פי 100", "אין הבדל"], a: 0,
        e: "התכשירים גורמים לעתים קרובות לביוץ מרובה, והסיכון להיריון מרובה עוברים גבוה פי 10.", c: [{ s: "EMB", p: 33, q: "10 times higher in these women than in the general population" }] },
      { sec: "הגופיף הצהוב", q: "מה מונע את ניוון הגופיף הצהוב כשיש הפריה?", o: ["hCG מהסינציוטרופובלסט", "FSH מבלוטת יותרת המוח", "אסטרוגן מהזקיק", "LH מההיפותלמוס"], a: 0,
        e: "hCG, שמפריש הסינציוטרופובלסט של העובר, מונע את הניוון. הגופיף הופך לגופיף הצהוב של ההיריון.", c: [{ s: "EMB", p: 37, q: "human chorionic gonadotropin (hCG)" }] },
      { sec: "הגופיף הצהוב", q: "עד מתי מפרישים תאי הגופיף הצהוב של ההיריון פרוגסטרון?", o: ["עד סוף החודש הרביעי", "עד סוף השבוע השני", "עד הלידה", "עד סוף החודש השמיני"], a: 0,
        e: "עד סוף החודש הרביעי. אחר כך השליה מפרישה מספיק פרוגסטרון. הסרת הגופיף לפני החודש הרביעי מובילה בדרך כלל להפלה.", c: [{ s: "EMB", p: 37, q: "continue to secrete progesterone until the end of the fourth month" }] },
      { sec: "הדרך להפריה", q: "היכן קורית ההפריה בדרך כלל?", o: ["באמפולה של החצוצרה", "באיסתמוס של החצוצרה", "בחלל הרחם", "בצוואר הרחם"], a: 0,
        e: "באמפולה, החלק הרחב ביותר של החצוצרה, הקרוב לשחלה. באיסתמוס תאי הזרע מאטים עד הביוץ.", c: [{ s: "EMB", p: 37, q: "occurs in the ampullary region of the uterine tube" }] },
      { sec: "הדרך להפריה", q: "כמה זמן נמשכת הקפציטציה באדם?", o: ["כ־7 שעות", "כ־30 דקות", "כ־3 ימים", "כ־24 שעות"], a: 0,
        e: "כ־7 שעות, בעיקר בחצוצרה. רק תאי זרע שעברו קפציטציה עוברים את הקורונה ועוברים תגובה אקרוזומלית.", c: [{ s: "EMB", p: 38, q: "Capacitation is a period of conditioning" }] },
      { sec: "שלושת שלבי ההפריה", q: "מה מונע פוליספרמיה?", o: ["התגובה הקורטיקלית ותגובת הזונה", "התגובה האקרוזומלית", "הקפציטציה", "הקורונה רדיאטה"], a: 0,
        e: "אנזימים מהגרגירים הקורטיקליים הופכים את קרום הביצית לאטום ומשנים את הזונה, כך שתאי זרע נוספים לא נקשרים ולא חודרים.", c: [{ s: "EMB", p: 39, q: "These reactions prevent polyspermy" }] },
      { sec: "שלושת שלבי ההפריה", q: "מתי נקבע המין הכרומוזומלי של העובר?", o: ["בהפריה", "בהשרשה", "בשלב המורולה", "בשבוע השמיני"], a: 0,
        e: "בהפריה: תא זרע עם X נותן עובר XX, ותא זרע עם Y נותן עובר XY.", c: [{ s: "EMB", p: 40, q: "the chromosomal sex of the embryo is determined" }] },
      { sec: "אי־פוריות והפריה חוץ־גופית", q: "מה הסיבה השכיחה ביותר לחצוצרות חסומות, לפי הספר?", o: ["מחלה דלקתית של האגן (PID)", "אנדומטריוזיס", "ניתוח קיסרי", "התקן תוך־רחמי"], a: 0,
        e: "הספר מציין מחלה דלקתית של האגן כסיבה השכיחה. ל־GIFT ול־ZIFT צריך חצוצרות פתוחות, ולכן במצב כזה הם לא מתאימים.", c: [{ s: "EMB", p: 41, q: "occluded oviducts (most commonly caused by pelvic" }] },
      { sec: "חלוקות הביקוע", q: "כמה זמן אחרי ההפריה נוצרת מורולה של 16 תאים?", o: ["כ־3 ימים", "כ־30 שעות", "כ־6 ימים", "כ־12 שעות"], a: 0,
        e: "כ־3 ימים. שני תאים כ־30 שעות, ארבעה כ־40 שעות, מורולה מאוחרת כ־4 ימים.", c: [{ s: "EMB", p: 42, q: "divide again to form a 16-cell morula" }] },
      { sec: "הבלסטוציסט ותחילת ההשרשה", q: "מתי מתחילה ההשרשה, לפי הספר?", o: ["בערך ביום השישי אחרי ההפריה", "ביום הראשון", "בסוף השבוע השלישי", "ביום ה־14 למחזור"], a: 0,
        e: "בערך ביום השישי הטרופובלסט מתחיל לחדור לרירית הרחם, אחרי שהזונה פלוצידה נעלמה.", c: [{ s: "EMB", p: 43, q: "about the sixth day" }] },
      { sec: "הבלסטוציסט ותחילת ההשרשה", q: "מה מתפתח מהאמבריובלסט (מסת התאים הפנימית)?", o: ["העובר עצמו", "השליה בלבד", "הזונה פלוצידה", "הגופיף הצהוב"], a: 0,
        e: "מסת התאים הפנימית יוצרת את רקמות העובר. המסה החיצונית יוצרת את הטרופובלסט, שתורם לשליה.", c: [{ s: "EMB", p: 42, q: "The inner cell mass gives rise to tissues of the" }] },
      { sec: "הרחם בזמן ההשרשה", q: "איזו שכבה של רירית הרחם נשארת אחרי הווסת?", o: ["השכבה הבסיסית", "השכבה הדחוסה", "השכבה הספוגית", "אף שכבה"], a: 0,
        e: "השכבות הדחוסה והספוגית נפלטות. השכבה הבסיסית, עם העורקים הבסיסיים, בונה אותן מחדש בשלב השגשוגי.", c: [{ s: "EMB", p: 47, q: "the basal layer is the only part of the endometrium that is retained" }] }
    ]
  },
  {
    id: "week2", unit: 1, src: "EMB", draft: 1, title: "השבוע השני: הדיסקה הדו־שכבתית", pages: "EMB 51–62",
    concept: {
      what: "בשבוע השני הבלסטוציסט מסיים להשתרש ברירית הרחם. הטרופובלסט, האמבריובלסט והמזודרם שמחוץ לעובר מתפצלים כל אחד לשתי שכבות, ונוצרים שני חללים. לכן הספר קורא לו \"שבוע השתיים\".",
      why: "בשבוע הזה מתחילה זרימת הדם בין הרחם לשליה, מתחילה הפרשת hCG שעליה מבוססת בדיקת ההיריון, ויכולים להופיע דימום השרשה, היריון מחוץ לרחם והריון מולארי.",
      c: [{ s: "EMB", p: 62, q: "known as the week of twos" }, { s: "EMB", p: 58, q: "which serve as the basis for pregnancy testing" }]
    },
    lesson: [
      { h: "יום 8: שתי שכבות בטרופובלסט ובאמבריובלסט", covers: ["Second Week of Development: Bilaminar Germ Disc", "Day 8"], pts: [
        { t: "הספר מתאר את השבוע השני יום אחר יום. עוברים באותו גיל הפריה לא תמיד מתפתחים באותו קצב, וההבדלים ניכרים כבר בשלבים המוקדמים.", c: [{ s: "EMB", p: 51, q: "considerable differences in rate of growth" }] },
        { t: "ביום השמיני הבלסטוציסט שקוע בחלקו בסטרומה של רירית הרחם (endometrial stroma).", c: [{ s: "EMB", p: 51, q: "the blastocyst is partially embedded in the endometrial stroma" }, { s: "EMB", p: 52, fig: "3.1" }] },
        { t: "מעל האמבריובלסט הטרופובלסט מתמיין לשתי שכבות: פנימית, של תאים עם גרעין אחד, הציטוטרופובלסט (cytotrophoblast); וחיצונית, רב־גרעינית וללא גבולות בין תאים, הסינציוטרופובלסט (syncytiotrophoblast).", c: [{ s: "EMB", p: 51, q: "an inner layer of mononucleated cells, the cytotrophoblast" }] },
        { t: "חלוקות תאים נראות רק בציטוטרופובלסט. תאיו מתחלקים, נודדים לסינציוטרופובלסט, מתמזגים בו ומאבדים את קרומי התא שלהם.", c: [{ s: "EMB", p: 51, q: "Mitotic figures are found in the cytotrophoblast but not in the syncytiotrophoblast" }] },
        { t: "גם האמבריובלסט מתמיין לשתי שכבות: היפובלסט (hypoblast), תאים קוביים קטנים ליד חלל הבלסטוציסט; ואפיבלסט (epiblast), תאים גליליים גבוהים ליד חלל השפיר. יחד הן יוצרות דיסקה שטוחה.", c: [{ s: "EMB", p: 51, q: "known as the hypoblast layer" }, { s: "EMB", p: 52, fig: "3.2" }] },
        { t: "בתוך האפיבלסט מופיע חלל קטן, שגדל והופך לחלל השפיר (amniotic cavity). תאי האפיבלסט שליד הציטוטרופובלסט נקראים אמניובלסטים (amnioblasts), ויחד עם שאר האפיבלסט הם מרפדים את חלל השפיר.", c: [{ s: "EMB", p: 52, q: "Epiblast cells adjacent to the cytotrophoblast are called amnioblasts" }] },
        { t: "הסטרומה ליד אתר ההשרשה בצקתית ועשירה בכלי דם. הבלוטות הגדולות והמפותלות מפרישות הרבה גליקוגן (glycogen) וריר.", c: [{ s: "EMB", p: 52, q: "The endometrial stroma adjacent to the implantation site is edematous and highly vascular" }] }
      ] },
      { h: "יום 9: שלב הלקונות", covers: ["Day 9"], pts: [
        { t: "הבלסטוציסט שקוע עמוק יותר. הפתח שנוצר באפיתל השטחי נסגר בקריש פיברין (fibrin coagulum).", c: [{ s: "EMB", p: 53, q: "closed by a fibrin coagulum" }, { s: "EMB", p: 53, fig: "3.3" }] },
        { t: "בקוטב העוברי מופיעים חללים קטנים בסינציוטרופובלסט. הם מתאחדים ללקונות (lacunae) גדולות, ולכן השלב נקרא שלב הלקונות (lacunar stage).", c: [{ s: "EMB", p: 53, q: "is thus known as the lacunar stage" }] },
        { t: "בקוטב הנגדי (abembryonic pole) תאים שטוחים, כנראה מההיפובלסט, יוצרים קרום דק: הקרום האקסוצלומי (exocoelomic membrane, קרום הויזר). הוא מרפד את הציטוטרופובלסט מבפנים.", c: [{ s: "EMB", p: 53, q: "the exocoelomic (Heuser’s) membrane" }] },
        { t: "הקרום הזה וההיפובלסט מרפדים יחד את החלל האקסוצלומי, שהוא שק החלמון הראשוני (primitive yolk sac).", c: [{ s: "EMB", p: 53, q: "or primitive yolk sac" }] }
      ] },
      { h: "ימים 11–12: מחזור הדם בין הרחם לשליה", covers: ["Days 11 and 12"], pts: [
        { t: "בימים 11 עד 12 הבלסטוציסט שקוע כולו בסטרומה, והאפיתל כמעט מכסה את הפתח. הבלסטוציסט בולט מעט לחלל הרחם.", c: [{ s: "EMB", p: 53, q: "the blastocyst is completely embedded" }, { s: "EMB", p: 54, fig: "3.4" }] },
        { t: "הלקונות בסינציוטרופובלסט יוצרות רשת מחוברת, בעיקר בקוטב העוברי. בקוטב הנגדי הטרופובלסט עדיין בנוי בעיקר מציטוטרופובלסט.", c: [{ s: "EMB", p: 54, q: "This network is particularly evident at the embryonic pole" }] },
        { t: "הסינציוטרופובלסט חודר עמוק לסטרומה ומכרסם את דופן הנימים של האם. הנימים הגודשים והמורחבים נקראים סינוסואידים (sinusoids).", c: [{ s: "EMB", p: 54, q: "are known as sinusoids" }] },
        { t: "הלקונות מתחברות לסינוסואידים, ודם האם נכנס אליהן. כשהטרופובלסט מכרסם עוד סינוסואידים, דם האם מתחיל לזרום דרכו. כך נוצר מחזור הדם הרחמי־שלייתי (uteroplacental circulation).", c: [{ s: "EMB", p: 54, q: "establishing the uteroplacental circulation" }, { s: "EMB", p: 55, fig: "3.5" }] },
        { t: "בין הציטוטרופובלסט לקרום האקסוצלומי מופיעה רקמת חיבור רופפת, שמקורה בתאי שק החלמון: המזודרם שמחוץ לעובר (extraembryonic mesoderm).", c: [{ s: "EMB", p: 55, q: "the extraembryonic mesoderm" }] },
        { t: "במזודרם הזה נוצרים חללים שמתאחדים לחלל חדש: הצלום שמחוץ לעובר (extraembryonic coelom), או חלל הכוריון (chorionic cavity). הוא מקיף את שק החלמון ואת חלל השפיר, חוץ מהמקום שבו הגבעול המחבר (connecting stalk) מחבר את הדיסקה לטרופובלסט.", c: [{ s: "EMB", p: 55, q: "or chorionic cavity" }, { s: "EMB", p: 56, fig: "3.6" }] },
        { t: "המזודרם שמרפד את הציטוטרופובלסט ואת השפיר נקרא מזודרם סומטופלאורי (somatopleuric). המזודרם שמכסה את שק החלמון נקרא מזודרם ספלנכנופלאורי (splanchnopleuric).", c: [{ s: "EMB", p: 55, q: "extraembryonic somatopleuric mesoderm" }] },
        { t: "הדיסקה הדו־שכבתית גדלה לאט לעומת הטרופובלסט, ונשארת קטנה מאוד: 0.1 עד 0.2 מ\"מ.", c: [{ s: "EMB", p: 55, q: "the disc remains very small" }] },
        { t: "תאי רירית הרחם נעשים רב־תאוניים, עמוסים בגליקוגן ובשומנים, והרקמה בצקתית. זו תגובת הדצידואה (decidua reaction). בהתחלה היא סביב אתר ההשרשה, ובהמשך בכל הרירית.", c: [{ s: "EMB", p: 55, q: "known as the decidua reaction" }, { s: "EMB", p: 56, q: "but soon occur throughout" }] }
      ] },
      { h: "יום 13: דימום השרשה, סיסים ראשוניים ושק חלמון משני", covers: ["Day 13"], pts: [
        { t: "ביום ה־13 הפגם ברירית בדרך כלל נרפא. לפעמים יש דימום באתר ההשרשה, בגלל זרימת דם מוגברת ללקונות.", c: [{ s: "EMB", p: 56, q: "bleeding occurs at the implantation site" }] },
        { t: "הדימום קורה סמוך ליום ה־28 של המחזור, ולכן אפשר לטעות ולחשוב שהוא וסת רגילה. זה עלול לשבש את חישוב מועד הלידה.", c: [{ s: "EMB", p: 56, q: "near the 28th day of the menstrual cycle" }, { s: "EMB", p: 57, q: "cause inaccuracy in determining the expected delivery date" }] },
        { t: "תאי הציטוטרופובלסט מתרבים וחודרים לסינציוטרופובלסט, ויוצרים עמודים מוקפים סינציום. עמודים אלה הם הסיסים הראשוניים (primary villi).", c: [{ s: "EMB", p: 57, q: "are known as primary villi" }, { s: "EMB", p: 57, fig: "3.7" }] },
        { t: "תאים מההיפובלסט נודדים לאורך הקרום האקסוצלומי ויוצרים חלל חדש וקטן יותר: שק החלמון המשני (secondary yolk sac), או הסופי (definitive). חלקים מהחלל הישן נצבטים ונשארים כציסטות אקסוצלומיות (exocoelomic cysts) בחלל הכוריון.", c: [{ s: "EMB", p: 57, q: "known as the secondary yolk sac or definitive yolk sac" }] },
        { t: "המזודרם שמרפד את הציטוטרופובלסט מבפנים נקרא עכשיו לוחית הכוריון (chorionic plate).", c: [{ s: "EMB", p: 57, q: "is then known as the chorionic plate" }] },
        { t: "המזודרם חוצה את חלל הכוריון רק בגבעול המחבר. כשמתפתחים בו כלי דם, הגבעול הופך לחבל הטבור (umbilical cord).", c: [{ s: "EMB", p: 57, q: "the stalk becomes the umbilical cord" }] }
      ] },
      { h: "השרשה חריגה", covers: ["Abnormal Implantation"], pts: [
        { t: "הסינציוטרופובלסט מייצר הורמונים, ביניהם hCG. בסוף השבוע השני כמות ה־hCG מספיקה לזיהוי בבדיקה רדיואימונית (radioimmunoassay), וזה הבסיס לבדיקת ההיריון.", c: [{ s: "EMB", p: 58, q: "which serve as the basis for pregnancy testing" }] },
        { t: "50% מהגנום של העובר מגיעים מהאב, ולכן הוא \"גוף זר\" שמערכת החיסון של האם אמורה לדחות. לפי הספר, כמה גורמים מגינים עליו: ציטוקינים (cytokines) וחלבונים שמדכאים את מערכת החיסון, ומולקולת HLA-G שמונעת את זיהויו כרקמה זרה.", c: [{ s: "EMB", p: 58, q: "Because 50% of the implanting embryo’s genome is derived from the" }] },
        { t: "במחלה אוטואימונית של האם, למשל זאבת (SLE, systemic lupus erythematosus), נוגדנים עלולים לתקוף את העובר ולדחות אותו.", c: [{ s: "EMB", p: 58, q: "If the mother has autoimmune disease" }] },
        { t: "השרשה ליד הפתח הפנימי של צוואר הרחם (internal os) גורמת לכך שהשליה מכסה את הפתח: שליית פתח (placenta previa). היא גורמת לדימום קשה, ואף מסכן חיים, בחלק השני של ההיריון ובלידה.", c: [{ s: "EMB", p: 58, q: "Occasionally the blastocyst implants close to the internal" }, { s: "EMB", p: 59, q: "the placenta bridges the opening (placenta previa)" }, { s: "EMB", p: 58, fig: "3.8" }] },
        { t: "השרשה מחוץ לרחם היא היריון מחוץ לרחם (ectopic pregnancy). היא יכולה לקרות בחלל הבטן, בשחלה או בחצוצרה. 95% מההריונות מחוץ לרחם הם בחצוצרה, ורובם באמפולה.", c: [{ s: "EMB", p: 59, q: "95% of ectopic pregnancies occur in the uterine tube" }, { s: "EMB", p: 59, fig: "3.9" }] },
        { t: "בחלל הבטן הבלסטוציסט נצמד בדרך כלל לצפק של כיס דאגלס (rectouterine pouch, Douglas' pouch). הוא יכול להיצמד גם לצפק של המעי או לאומנטום (omentum). לפעמים הוא מתפתח בשחלה עצמה: היריון שחלתי ראשוני.", c: [{ s: "EMB", p: 59, q: "the peritoneal lining of the rectouterine cavity" }, { s: "EMB", p: 60, fig: "3.10" }] },
        { t: "ברוב ההריונות מחוץ לרחם העובר מת בערך בחודש השני להיריון, ואצל האם יש דימום קשה וכאבי בטן.", c: [{ s: "EMB", p: 59, q: "the embryo dies about the second month of gestation" }] },
        { t: "בלסטוציסטים חריגים שכיחים. בסדרה של 26 בלסטוציסטים מושרשים, בני 7.5 עד 17 יום, מנשים עם פוריות תקינה, תשעה (34.6%) היו חריגים.", c: [{ s: "EMB", p: 59, q: "nine (34.6%) were abnormal" }] },
        { t: "רוב הבלסטוציסטים החריגים כנראה לא היו נותנים סימן היריון: הטרופובלסט שלהם חלש מכדי לשמור על הגופיף הצהוב, והם היו נפלטים עם הווסת הבאה.", c: [{ s: "EMB", p: 59, q: "the corpus luteum could not have persisted" }] },
        { t: "לפעמים הטרופובלסט מתפתח ויוצר קרומי שליה, עם מעט רקמת עובר או בלי. זה הריון מולארי (hydatidiform mole). הוא מפריש רמות גבוהות של hCG ויכול לתת גידול שפיר או ממאיר (invasive mole, choriocarcinoma).", c: [{ s: "EMB", p: 60, q: "Such a condition is known as a hydatidiform mole" }] },
        { t: "תאי ההריון המולארי דיפלואידיים, אבל כל הגנום שלהם מהאב. רוב המקרים נובעים מהפריית ביצית ללא גרעין, ואחריה הכפלת הכרומוזומים של האב. לפי הספר, זה מרמז שגנים של האב מכוונים את רוב התפתחות הטרופובלסט.", c: [{ s: "EMB", p: 60, q: "their entire genome is paternal" }] },
        { t: "החתמה גנומית (genomic imprinting): שינוי או ביטוי שונה של אללים לפי ההורה שממנו הגיעו. דוגמה: חסר בכרומוזום 15 מהאב נותן תסמונת פראדר־וילי, ומהאם תסמונת אנג'למן. ההחתמה מווסתת במתילציה של DNA (methylation).", c: [{ s: "EMB", p: 61, q: "is known as genomic imprinting" }] },
        { t: "לפי הספר, גם מחלות נוספות קשורות בהחתמה, כמו כוריאה של הנטינגטון (Huntington's chorea), נוירופיברומטוזיס (neurofibromatosis), סרטן משפחתי (Wilms' tumor, רטינובלסטומה משפחתית) ודיסטרופיה מיוטונית (myotonic dystrophy). ייתכן שגם תסמונת X שביר.", c: [{ s: "EMB", p: 61, q: "Huntington’s chorea" }] },
        { t: "כשל רבייה לפני ההשרשה ואחריה שכיח. גם אצל נשים פוריות בתנאים מיטביים: 15% מהביציות אינן מופרות, ו־10% עד 15% מתחילות להתחלק אבל לא משתרשות.", c: [{ s: "EMB", p: 61, q: "15% of oocytes are not fertilized" }] },
        { t: "מתוך 70% עד 75% שמשתרשות, רק 58% שורדות עד השבוע השני, ו־16% מהן חריגות. לכן, כשהווסת הראשונה מאחרת, רק 42% מהביציות שנחשפו לזרע עדיין שורדות.", c: [{ s: "EMB", p: 61, q: "only 42% of the eggs exposed to sperm are surviving" }] }
      ] },
      { h: "סיכום: שבוע השתיים", fig: "twos", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "הטרופובלסט: ציטוטרופובלסט פנימי שמתרבה, וסינציוטרופובלסט חיצוני שמכרסם את רקמות האם.", c: [{ s: "EMB", p: 61, q: "an inner, actively proliferating layer, the cytotrophoblast" }] },
        { t: "ביום 9 מופיעות לקונות. דם האם נכנס אליהן, ובסוף השבוע השני מתחיל מחזור דם רחמי־שלייתי ראשוני. עמודי הציטוטרופובלסט הם הסיסים הראשוניים.", c: [{ s: "EMB", p: 61, q: "a primitive uteroplacental circulation begins" }] },
        { t: "\"שבוע השתיים\": שתי שכבות בטרופובלסט, שתי שכבות באמבריובלסט (אפיבלסט והיפובלסט), שתי שכבות במזודרם שמחוץ לעובר, ושני חללים (חלל השפיר ושק החלמון).", c: [{ s: "EMB", p: 62, q: "known as the week of twos" }] },
        { t: "לפי הסיכום, ההשרשה מתרחשת בסוף השבוע הראשון, בעזרת אנזימים מפרקי חלבון (proteolytic enzymes). היא יכולה לקרות גם מחוץ לרחם.", c: [{ s: "EMB", p: 62, q: "with the help of proteolytic enzymes" }] },
        { t: "שאלות התרגול בספר עוסקות בשבוע השתיים, בהגנה על העובר ממערכת החיסון, בהריון מולארי ובהיריון מחוץ לרחם. התשובות בנספח, שאינו בעותק שלנו.", c: [{ s: "EMB", p: 62, q: "Why is the conceptus not rejected by an immunologic response" }] }
      ] }
    ],
    quiz: [
      { sec: "יום 8: שתי שכבות בטרופובלסט ובאמבריובלסט", q: "באיזו שכבה של הטרופובלסט מתחלקים התאים?", o: ["ציטוטרופובלסט", "סינציוטרופובלסט", "אפיבלסט", "היפובלסט"], a: 0,
        e: "חלוקות נראות רק בציטוטרופובלסט. תאיו עוברים לסינציוטרופובלסט ומתמזגים בו.", c: [{ s: "EMB", p: 51, q: "Mitotic figures are found in the cytotrophoblast but not in the syncytiotrophoblast" }] },
      { sec: "יום 8: שתי שכבות בטרופובלסט ובאמבריובלסט", q: "איזו שכבה של הדיסקה פונה לחלל השפיר?", o: ["האפיבלסט", "ההיפובלסט", "הציטוטרופובלסט", "הקרום האקסוצלומי"], a: 0,
        e: "האפיבלסט, תאים גליליים גבוהים, פונה לחלל השפיר. ההיפובלסט פונה לחלל הבלסטוציסט.", c: [{ s: "EMB", p: 51, q: "known as the hypoblast layer" }] },
      { sec: "ימים 11–12: מחזור הדם בין הרחם לשליה", q: "איך נוצר מחזור הדם הרחמי־שלייתי?", o: ["הסינציוטרופובלסט מכרסם סינוסואידים של האם, ודם האם זורם בלקונות", "כלי הדם של העובר חודרים לרחם", "דם האם עובר דרך הגבעול המחבר", "הוא נוצר רק בחודש השלישי"], a: 0,
        e: "הלקונות מתחברות לסינוסואידים, ודם האם זורם דרך הטרופובלסט.", c: [{ s: "EMB", p: 54, q: "establishing the uteroplacental circulation" }] },
      { sec: "יום 13: דימום השרשה, סיסים ראשוניים ושק חלמון משני", q: "למה דימום השרשה עלול לשבש את חישוב מועד הלידה?", o: ["הוא קורה סמוך ליום ה־28 של המחזור ונראה כמו וסת", "הוא מקדים את הביוץ", "הוא מעיד על היריון מחוץ לרחם", "הוא משנה את אורך ההיריון"], a: 0,
        e: "הדימום קורה סמוך ליום ה־28 של המחזור, ואפשר לחשוב שזו וסת רגילה.", c: [{ s: "EMB", p: 56, q: "near the 28th day of the menstrual cycle" }] },
      { sec: "יום 13: דימום השרשה, סיסים ראשוניים ושק חלמון משני", q: "מה הופך לחבל הטבור?", o: ["הגבעול המחבר", "שק החלמון המשני", "לוחית הכוריון", "הקרום האקסוצלומי"], a: 0,
        e: "כשמתפתחים בגבעול המחבר כלי דם, הוא הופך לחבל הטבור.", c: [{ s: "EMB", p: 57, q: "the stalk becomes the umbilical cord" }] },
      { sec: "השרשה חריגה", q: "היכן נמצאים רוב ההריונות מחוץ לרחם?", o: ["בחצוצרה, בעיקר באמפולה", "בכיס דאגלס", "בשחלה", "בצוואר הרחם"], a: 0,
        e: "95% בחצוצרה, ורובם באמפולה. בחלל הבטן המקום השכיח הוא כיס דאגלס.", c: [{ s: "EMB", p: 59, q: "95% of ectopic pregnancies occur in the uterine tube" }] },
      { sec: "השרשה חריגה", q: "אישה עם hCG גבוה מאוד, רקמת שליה וללא עובר. מה האבחנה הסבירה לפי הספר?", o: ["הריון מולארי", "היריון מחוץ לרחם", "שליית פתח", "תאומים"], a: 0,
        e: "בהריון מולארי הטרופובלסט מתפתח עם מעט רקמת עובר או בלי, ומפריש רמות גבוהות של hCG.", c: [{ s: "EMB", p: 60, q: "Moles secrete high levels of" }] },
      { sec: "השרשה חריגה", q: "מה מקור הגנום ברוב ההריונות המולאריים?", o: ["כולו מהאב", "כולו מהאם", "חצי מכל הורה", "משלושה עותקים"], a: 0,
        e: "התאים דיפלואידיים אבל כל הגנום מהאב: ביצית ללא גרעין הופרתה, והכרומוזומים של האב הוכפלו.", c: [{ s: "EMB", p: 60, q: "their entire genome is paternal" }] },
      { sec: "השרשה חריגה", q: "השרשה ליד הפתח הפנימי של צוואר הרחם עלולה לגרום ל:", o: ["שליית פתח (placenta previa)", "הריון מולארי", "היריון שחלתי", "תסמונת טרנר"], a: 0,
        e: "השליה מכסה את הפתח וגורמת לדימום קשה בחלק השני של ההיריון ובלידה.", c: [{ s: "EMB", p: 59, q: "the placenta bridges the opening (placenta previa)" }] }
    ]
  },
  {
    id: "week3", unit: 1, src: "EMB", draft: 1, title: "השבוע השלישי: הדיסקה התלת־שכבתית", pages: "EMB 65–85",
    concept: {
      what: "בשבוע השלישי מתרחשת הגסטרולציה: מהאפיבלסט נוצרות שלוש שכבות הנבט, אקטודרם, מזודרם ואנדודרם. נוצרים המיתר (notochord) וצירי הגוף, ובטרופובלסט מתפתחים סיסים עם כלי דם.",
      why: "זה השלב הרגיש ביותר לפגיעה מחומרים מזיקים, והוא חל כ־4 שבועות מהווסת האחרונה, כשהאישה עוד לא יודעת שהיא בהיריון. מכאן חשיבות ההדרכה לפני ההיריון ובתחילתו.",
      c: [{ s: "EMB", p: 65, q: "establishes all three germ layers" }, { s: "EMB", p: 79, q: "is a highly sensitive stage for teratogenic insult" }]
    },
    lesson: [
      { h: "גסטרולציה: שלוש שכבות הנבט", covers: ["Third Week of Development: Trilaminar Germ Disc", "Gastrulation: Formation of Embryonic Mesoderm and Endoderm"], pts: [
        { t: "האירוע המרכזי של השבוע השלישי הוא הגסטרולציה (gastrulation): התהליך שיוצר בעובר את שלוש שכבות הנבט, אקטודרם (ectoderm), מזודרם (mesoderm) ואנדודרם (endoderm).", c: [{ s: "EMB", p: 65, q: "establishes all three germ layers" }] },
        { t: "הספר כותב כאן \"השבוע השלישי להיריון\" (third week of gestation), אבל מתכוון לשבוע השלישי להתפתחות, כלומר מההפריה. ראו את דוגמת \"השבוע הרגיש\" בהמשך.", c: [{ s: "EMB", p: 65, q: "the third week of gestation" }, { s: "EMB", p: 79, q: "this stage is reached 2 weeks after fertilization" }] },
        { t: "הגסטרולציה מתחילה ביצירת הפס הראשוני (primitive streak) על פני האפיבלסט. בעובר בן 15 עד 16 יום הוא נראה כחריץ צר עם בליטות קלות משני צדיו.", c: [{ s: "EMB", p: 65, q: "it is clearly visible as a narrow groove" }, { s: "EMB", p: 66, fig: "4.1" }, { s: "EMB", p: 67, fig: "4.2" }] },
        { t: "בקצה הראשי של הפס נמצא הקשר הראשוני (primitive node): אזור מורם מעט סביב הגומה הראשונית (primitive pit).", c: [{ s: "EMB", p: 65, q: "the primitive node, consists of a slightly elevated area" }] },
        { t: "תאי האפיבלסט נודדים אל הפס, מקבלים צורת בקבוק, מתנתקים מהאפיבלסט ומחליקים מתחתיו. התנועה פנימה נקראת אינווגינציה (invagination).", c: [{ s: "EMB", p: 65, q: "This inward movement is known as invagination" }, { s: "EMB", p: 68, fig: "4.3" }] },
        { t: "חלק מהתאים דוחקים את ההיפובלסט ויוצרים את האנדודרם העוברי. אחרים מתמקמים בין האפיבלסט לאנדודרם ויוצרים מזודרם. התאים שנשארים באפיבלסט יוצרים אקטודרם.", c: [{ s: "EMB", p: 65, q: "creating the embryonic endoderm" }] },
        { t: "לכן האפיבלסט הוא המקור של כל שכבות הנבט, וממנן נוצרים כל הרקמות והאיברים של העובר.", c: [{ s: "EMB", p: 65, q: "is the source of all of the germ layers" }] },
        { t: "תאי המזודרם מתפשטים הצידה וקדימה, עד שהם פוגשים את המזודרם שמחוץ לעובר שמכסה את שק החלמון ואת השפיר. קדימה הם עוברים משני צדי הלוחית הקדם־מיתרית (prechordal plate).", c: [{ s: "EMB", p: 66, q: "they pass on each side of the prechordal plate" }] },
        { t: "הלוחית הקדם־מיתרית נוצרת בין קצה המיתר לקרום הלוע־פה (buccopharyngeal membrane). בהמשך היא חשובה להשראת המוח הקדמי (forebrain).", c: [{ s: "EMB", p: 66, q: "the prechordal plate will be important for" }] },
        { t: "קרום הלוע־פה, בקצה הראשי של הדיסקה, בנוי מאקטודרם ואנדודרם צמודים. הוא מסמן את פתח חלל הפה העתידי.", c: [{ s: "EMB", p: 67, q: "represents the future opening of the oral cavity" }] }
      ] },
      { h: "המיתר, קרום הביב והאלנטואיס", covers: ["Formation of the Notochord"], pts: [
        { t: "תאים קדם־מיתריים (prenotochordal cells) נכנסים בגומה הראשונית ונעים קדימה עד הלוחית הקדם־מיתרית. הם משתלבים בהיפובלסט, ולזמן קצר יוצרים את לוחית המיתר (notochordal plate).", c: [{ s: "EMB", p: 67, q: "form the notochordal plate" }, { s: "EMB", p: 70, fig: "4.4" }] },
        { t: "כשהאנדודרם מחליף את ההיפובלסט, תאי הלוחית מתנתקים ממנו ויוצרים חבל תאים מלא: המיתר הסופי (definitive notochord). הוא שוכן מתחת לצינור העצבי ומשמש בסיס לשלד הצירי (axial skeleton).", c: [{ s: "EMB", p: 67, q: "serves as the basis for the axial skeleton" }] },
        { t: "המיתר מתארך מהראש לזנב: הקצה הראשי נוצר ראשון, וחלקים זנביים נוספים ככל שהפס הראשוני נסוג לאחור.", c: [{ s: "EMB", p: 67, q: "the cranial end forms first" }] },
        { t: "במקום הגומה הראשונית, התעלה הנוירואנטרית (neurenteric canal) מחברת זמנית בין חלל השפיר לשק החלמון.", c: [{ s: "EMB", p: 68, q: "the neurenteric canal temporarily connects the amniotic and" }] },
        { t: "בקצה הזנבי של הדיסקה נוצר קרום הביב (cloacal membrane): אקטודרם ואנדודרם צמודים בלי מזודרם ביניהם, כמו קרום הלוע־פה.", c: [{ s: "EMB", p: 68, q: "The cloacal membrane is formed at the caudal end" }] },
        { t: "בערך ביום ה־16 הדופן האחורית של שק החלמון יוצרת שקע קטן לתוך הגבעול המחבר: האלנטואיס (allantois). באדם הוא נשאר רודימנטרי, אבל ייתכן שהוא מעורב במומי שלפוחית השתן.", c: [{ s: "EMB", p: 72, q: "appears around the 16th day of development" }] }
      ] },
      { h: "צירי הגוף", covers: ["Establishment of the Body Axes"], pts: [
        { t: "צירי הגוף, ראש–זנב (anteroposterior), גב–בטן (dorsoventral) וימין–שמאל (left-right), נקבעים לפני הגסטרולציה ובמהלכה.", c: [{ s: "EMB", p: 72, q: "takes place before and during the period of gastrulation" }] },
        { t: "ציר הראש–זנב: תאי האנדודרם הקרביים הקדמיים (AVE, anterior visceral endoderm) בקצה הקדמי של הדיסקה מבטאים גנים חיוניים ליצירת הראש: OTX2, LIM1, HESX1 והגורם המופרש cerberus.", c: [{ s: "EMB", p: 72, q: "This area, the anterior visceral endoderm (AVE)" }, { s: "EMB", p: 72, fig: "4.5" }] },
        { t: "הגן Nodal, ממשפחת TGF-β, מתחיל את הפס הראשוני ושומר עליו.", c: [{ s: "EMB", p: 72, q: "initiated and maintained by expression of Nodal" }, { s: "EMB", p: 73, fig: "4.6" }] },
        { t: "ציר הגב–בטן: BMP-4 (bone morphogenetic protein-4) מופרש בכל הדיסקה. יחד עם FGF (fibroblast growth factor) הוא מכוון מזודרם \"בטני\": כליות (מזודרם ביניים), דם ודופן הגוף (מזודרם צדדי).", c: [{ s: "EMB", p: 72, q: "In the presence of this protein and fibroblast growth factor" }] },
        { t: "גנים בקשר הראשוני חוסמים את BMP-4, ולכן הקשר נקרא \"המארגן\" (organizer). chordin (שמופעל על ידי Goosecoid), noggin ו־follistatin הופכים את המזודרם הראשי ל\"גבי\": מיתר, סומיטים וסומיטומרים.", c: [{ s: "EMB", p: 72, q: "the node is the organizer" }, { s: "EMB", p: 73, q: "antagonize the activity of BMP-4" }] },
        { t: "HNF-3β שומר על הקשר ובהמשך מכוון את המוח הקדמי והמוח התיכון. Goosecoid מווסת את התפתחות הראש: עודף או חוסר שלו גורמים למומי ראש קשים, כולל הכפלה.", c: [{ s: "EMB", p: 73, q: "HNF-3β maintains the node" }, { s: "EMB", p: 74, fig: "4.7" }] },
        { t: "באזורים האמצעיים והזנביים, הגן Brachyury (T) מכוון יצירת מזודרם גבי. בהיעדרו הציר מתקצר (caudal dysgenesis), ומידת הקיצור תלויה בעיתוי החוסר.", c: [{ s: "EMB", p: 73, q: "controlled by the Brachyury (T) gene" }, { s: "EMB", p: 74, fig: "4.8" }] },
        { t: "ציר ימין–שמאל: FGF-8 מהקשר ומהפס משרה ביטוי של Nodal רק בצד שמאל. בהמשך Nodal ו־Lefty-2 מגבירים את PITX2, גורם שעתוק שקובע את הצד השמאלי.", c: [{ s: "EMB", p: 75, q: "induces expression of Nodal but only on the left side" }, { s: "EMB", p: 75, fig: "4.9" }] },
        { t: "Lefty-1 בצד שמאל של רצפת הצינור העצבי, ואולי גם SHH (sonic hedgehog), משמשים מחסום שמונע מאותות שמאליים לעבור לימין. NKX3.2 כנראה מכוון את הצד הימני.", c: [{ s: "EMB", p: 75, q: "may act as a barrier to prevent left-sided signals" }, { s: "EMB", p: 76, q: "restricted to the right lateral plate mesoderm" }] },
        { t: "למה המפל מתחיל בשמאל לא ידוע. ייתכן שריסים (cilia) על תאי הקשר מכים ויוצרים מפל ריכוז של FGF-8 לשמאל. פגמים בחלבוני ריסים גורמים לפגמי צדדיות.", c: [{ s: "EMB", p: 76, q: "may involve cilia on cells in the node" }, { s: "EMB", p: 76, fig: "4.10" }] }
      ] },
      { h: "מפת הגורל וגדילת הדיסקה", fig: "fatemap", covers: ["Fate Map Established During Gastrulation", "Growth of the Embryonic Disc"], pts: [
        { t: "אפשר למפות לאן הולך כל אזור באפיבלסט לפי המקום שבו הוא נכנס דרך הפס. זו מפת הגורל (fate map).", c: [{ s: "EMB", p: 76, q: "have been mapped and their ultimate fates determined" }, { s: "EMB", p: 77, fig: "4.11" }] },
        { t: "מהקצה הראשי של הקשר: מיתר. משולי הקשר ומהקצה הראשי של הפס: מזודרם צירי (paraxial). מאמצע הפס: מזודרם ביניים (intermediate). מהחלק הזנבי יותר: מזודרם צדדי (lateral plate). מהקצה הזנבי ביותר: מזודרם שמחוץ לעובר.", c: [{ s: "EMB", p: 76, q: "cells that ingress through the cranial region of the node become notochord" }] },
        { t: "הדיסקה, שטוחה ועגולה בהתחלה, מתארכת: רחבה בקצה הראשי וצרה בקצה הזנבי. היא גדלה בעיקר בחלק הראשי, בזכות נדידה מתמשכת של תאים מהפס.", c: [{ s: "EMB", p: 77, q: "Expansion of the embryonic disc occurs mainly in the cephalic region" }] },
        { t: "הפס ממשיך לספק תאים עד סוף השבוע הרביעי, ואז מצטמק ונעלם.", c: [{ s: "EMB", p: 77, q: "rapidly shrinks, and soon disappears" }] },
        { t: "בחלק הראשי שכבות הנבט מתחילות להתמיין באמצע השבוע השלישי, ובחלק הזנבי רק בסוף השבוע הרביעי. לכן העובר מתפתח מהראש לזנב (cephalocaudal).", c: [{ s: "EMB", p: 79, q: "causing the embryo to develop cephalocaudally" }, { s: "EMB", p: 78, fig: "4.12" }] }
      ] },
      { h: "פגיעה בעובר בזמן הגסטרולציה", covers: ["Teratogenesis Associated With Gastrulation", "Tumors Associated With Gastrulation"], pts: [
        { t: "תחילת השבוע השלישי, תחילת הגסטרולציה, היא שלב רגיש מאוד לחומרים טרטוגניים (teratogens), כי אוכלוסיות התאים של איברים כמו העיניים והמוח כבר ממופות.", c: [{ s: "EMB", p: 79, q: "is a highly sensitive stage for teratogenic insult" }] },
        { t: "דוגמה: מנות גבוהות של אלכוהול בשלב הזה הורגות תאים בקו האמצע הקדמי של הדיסקה. התוצאה: הולופרוזנצפליה (holoprosencephaly). המוח הקדמי קטן, שני החדרים הצדדיים מתאחדים לעתים לחדר אחד, והעיניים קרובות זו לזו (hypotelorism).", c: [{ s: "EMB", p: 79, q: "high doses of alcohol at this stage kill cells" }] },
        { t: "השלב הזה מגיע שבועיים אחרי ההפריה, כלומר כ־4 שבועות מהווסת האחרונה. האישה עלולה לא לדעת שהיא בהיריון, ולכן לא לנקוט זהירות.", c: [{ s: "EMB", p: 79, q: "it is approximately 4 weeks from the last menses" }] },
        { t: "דיסגנזיס זנבי (caudal dysgenesis, sirenomelia): נוצר מעט מדי מזודרם בקצה הזנבי. מכאן מומים בגפיים התחתונות, במערכת השתן והמין ובחוליות המותניות־עצתיות: גפיים מאוחות, היעדר כליות (renal agenesis), פי טבעת אטום ומומי איברי המין.", c: [{ s: "EMB", p: 79, q: "In caudal dysgenesis (sirenomelia)" }, { s: "EMB", p: 80, fig: "4.13" }] },
        { t: "באדם המצב קשור לסוכרת של האם ולסיבות נוספות.", c: [{ s: "EMB", p: 79, q: "the condition is associated with maternal diabetes" }] },
        { t: "היפוך איברים (situs inversus): האיברים בחזה ובבטן במיקום הפוך. מומים אחרים שכיחים רק מעט יותר. כ־20% מהחולים עם היפוך מלא סובלים גם מהרחבת סימפונות (bronchiectasis) ודלקת סינוסים כרונית בגלל ריסים פגומים (Kartagener syndrome).", c: [{ s: "EMB", p: 79, q: "Situs inversus is a condition" }] },
        { t: "רצפי צדדיות (laterality sequences): אין היפוך מלא, אבל הגוף \"שמאלי\" או \"ימני\" משני הצדדים. בשמאליות כפולה יש טחולים רבים (polysplenia); בימניות כפולה אין טחול או שהוא קטן (asplenia). לעתים קרובות יש גם מומים אחרים, בעיקר מומי לב.", c: [{ s: "EMB", p: 79, q: "those with left-sided bilaterality have polysplenia" }] },
        { t: "שרידי הפס הראשוני באזור העצה והעוקץ יכולים ליצור טרטומה עצתית־עוקצית (sacrococcygeal teratoma), עם רקמות משלוש שכבות הנבט. זה הגידול השכיח ביותר בילודים: 1 ל־37,000. היא יכולה לנבוע גם מתאי נבט ראשוניים שלא נדדו.", c: [{ s: "EMB", p: 80, q: "This is the most common tumor in newborns" }] },
        { t: "הגידולים האלה עלולים להפוך לממאירים, ושכיחים יותר בנקבות.", c: [{ s: "EMB", p: 81, fig: "4.14" }] }
      ] },
      { h: "הסיסים: ראשוני, משני, שלישוני", fig: "villi", covers: ["Further Development of the Trophoblast"], pts: [
        { t: "בתחילת השבוע השלישי יש בטרופובלסט סיסים ראשוניים: ליבה של ציטוטרופובלסט מכוסה סינציום.", c: [{ s: "EMB", p: 80, q: "that consist of a cytotrophoblastic core covered by a syncytial layer" }, { s: "EMB", p: 81, fig: "4.15" }] },
        { t: "תאי מזודרם חודרים לליבה וגדלים לכיוון הדצידואה. זה סיס משני (secondary villus).", c: [{ s: "EMB", p: 80, q: "is known as a secondary villus" }] },
        { t: "בסוף השבוע השלישי המזודרם בליבה מתמיין לתאי דם ולכלי דם קטנים: מערכת הנימים של הסיס. זה הסיס השלישוני (tertiary villus), או סיס השליה הסופי.", c: [{ s: "EMB", p: 80, q: "The villus is now known as a tertiary villus" }, { s: "EMB", p: 82, fig: "4.16" }] },
        { t: "הנימים בסיסים מתחברים לנימים בלוחית הכוריון ובגבעול המחבר, ודרכם למחזור הדם של העובר. לכן, כשהלב מתחיל לפעום בשבוע הרביעי, הסיסים מוכנים לספק לעובר מזון וחמצן.", c: [{ s: "EMB", p: 82, q: "when the heart begins to beat in the fourth week of development" }] },
        { t: "תאי הציטוטרופובלסט חודרים דרך הסינציום עד רירית הרחם ויוצרים מעטפת ציטוטרופובלסט חיצונית (cytotrophoblast shell). היא מקיפה את כל הטרופובלסט ומצמידה היטב את שק הכוריון לרקמת האם.", c: [{ s: "EMB", p: 82, q: "forming a thin outer cytotrophoblast shell" }, { s: "EMB", p: 83, fig: "4.17" }] },
        { t: "סיסים שנמתחים מלוחית הכוריון אל הדצידואה הבסיסית (decidua basalis, החלק שבו תיווצר השליה) נקראים סיסי גזע או סיסי עיגון (stem, anchoring villi). הענפים שיוצאים מהם הם סיסים חופשיים (terminal villi), ודרכם יתבצע חילוף החומרים.", c: [{ s: "EMB", p: 82, q: "are called stem or anchoring" }, { s: "EMB", p: 84, fig: "4.18" }] },
        { t: "חלל הכוריון גדל, וביום 19 או 20 העובר מחובר למעטפת הטרופובלסט רק בגבעול המחבר הצר, שיהפוך לחבל הטבור.", c: [{ s: "EMB", p: 82, q: "by the 19th or 20th" }] }
      ] },
      { h: "סיכום השבוע השלישי ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "הגסטרולציה מתחילה בהופעת הפס הראשוני והקשר. תאי אפיבלסט נכנסים פנימה ויוצרים אנדודרם ומזודרם, ולכן האפיבלסט נותן את כל שלוש שכבות הנבט.", c: [{ s: "EMB", p: 83, q: "epiblast gives rise to all three germ" }] },
        { t: "בסוף השבוע השלישי שלוש שכבות הנבט קיימות באזור הראש. התהליך ממשיך לכיוון הזנב עד סוף השבוע הרביעי, וההתמיינות מתקדמת מהראש לזנב.", c: [{ s: "EMB", p: 85, q: "until the end of the 4th week" }] },
        { t: "שאלות התרגול בספר עוסקות בשתייה מרובה בתחילת ההיריון, בגוש ליד העצה בעובר, בדיסגנזיס זנבי ובטחולים מרובים עם מיקום לב חריג. התשובות בנספח, שאינו בעותק שלנו.", c: [{ s: "EMB", p: 85, q: "consumes large quantities of alcohol at a party" }] }
      ] }
    ],
    quiz: [
      { sec: "גסטרולציה: שלוש שכבות הנבט", q: "מאיזו שכבה נוצרות כל שלוש שכבות הנבט של העובר?", o: ["האפיבלסט", "ההיפובלסט", "הטרופובלסט", "המזודרם שמחוץ לעובר"], a: 0,
        e: "בגסטרולציה תאי אפיבלסט נכנסים דרך הפס ויוצרים אנדודרם ומזודרם. התאים שנשארים יוצרים אקטודרם.", c: [{ s: "EMB", p: 65, q: "is the source of all of the germ layers" }] },
      { sec: "גסטרולציה: שלוש שכבות הנבט", q: "מה מסמן קרום הלוע־פה?", o: ["את פתח חלל הפה העתידי", "את פי הטבעת העתידי", "את מקום הלב", "את חבל הטבור"], a: 0,
        e: "קרום הלוע־פה, אקטודרם ואנדודרם צמודים בקצה הראשי, מסמן את פתח הפה העתידי. קרום הביב נמצא בקצה הזנבי.", c: [{ s: "EMB", p: 67, q: "represents the future opening of the oral cavity" }] },
      { sec: "המיתר, קרום הביב והאלנטואיס", q: "למה משמש המיתר (notochord)?", o: ["בסיס לשלד הצירי", "מקור תאי הדם", "דופן שק החלמון", "חלק מהשליה"], a: 0,
        e: "המיתר שוכן מתחת לצינור העצבי ומשמש בסיס לשלד הצירי.", c: [{ s: "EMB", p: 67, q: "serves as the basis for the axial skeleton" }] },
      { sec: "צירי הגוף", q: "איזה גן קובע את הצד השמאלי של הגוף, לפי הספר?", o: ["PITX2", "BMP-4", "OTX2", "HNF-3β"], a: 0,
        e: "FGF-8 משרה Nodal בצד שמאל. Nodal ו־Lefty-2 מגבירים את PITX2, שקובע את הצד השמאלי.", c: [{ s: "EMB", p: 75, q: "induces expression of Nodal but only on the left side" }] },
      { sec: "פגיעה בעובר בזמן הגסטרולציה", q: "השלב הרגיש של תחילת הגסטרולציה חל כמה זמן מהווסת האחרונה?", o: ["כ־4 שבועות", "כ־2 שבועות", "כ־8 שבועות", "כ־12 שבועות"], a: 0,
        e: "שבועיים אחרי ההפריה, כלומר כ־4 שבועות מהווסת האחרונה. האישה עלולה לא לדעת שהיא בהיריון.", c: [{ s: "EMB", p: 79, q: "it is approximately 4 weeks from the last menses" }] },
      { sec: "פגיעה בעובר בזמן הגסטרולציה", q: "איזה מום עלול להיגרם ממנות גבוהות של אלכוהול בתחילת הגסטרולציה?", o: ["הולופרוזנצפליה", "היפוך איברים", "שליית פתח", "תסמונת טרנר"], a: 0,
        e: "האלכוהול הורג תאים בקו האמצע הקדמי. המוח הקדמי קטן, החדרים מתאחדים והעיניים קרובות זו לזו.", c: [{ s: "EMB", p: 79, q: "high doses of alcohol at this stage kill cells" }] },
      { sec: "פגיעה בעובר בזמן הגסטרולציה", q: "באיזה מצב של האם קשור דיסגנזיס זנבי (sirenomelia)?", o: ["סוכרת", "יתר לחץ דם", "אנמיה", "עישון"], a: 0,
        e: "באדם המצב קשור לסוכרת של האם ולסיבות נוספות.", c: [{ s: "EMB", p: 79, q: "the condition is associated with maternal diabetes" }] },
      { sec: "פגיעה בעובר בזמן הגסטרולציה", q: "מהו הגידול השכיח ביותר בילודים, לפי הספר?", o: ["טרטומה עצתית־עוקצית", "רטינובלסטומה", "גידול וילמס", "לוקמיה"], a: 0,
        e: "טרטומה עצתית־עוקצית משרידי הפס הראשוני, 1 ל־37,000.", c: [{ s: "EMB", p: 80, q: "This is the most common tumor in newborns" }] },
      { sec: "הסיסים: ראשוני, משני, שלישוני", q: "מה מאפיין סיס שלישוני?", o: ["כלי דם בליבת המזודרם", "ליבה של ציטוטרופובלסט בלבד", "ליבה של מזודרם בלי כלי דם", "אין לו כיסוי סינציום"], a: 0,
        e: "ראשוני: ליבת ציטוטרופובלסט. משני: ליבת מזודרם. שלישוני: כלי דם בליבה, מסוף השבוע השלישי.", c: [{ s: "EMB", p: 80, q: "The villus is now known as a tertiary villus" }] }
    ]
  },
  {
    id: "organo", unit: 1, src: "EMB", draft: 1, title: "שבועות 3 עד 8: התקופה העוברית", pages: "EMB 87–114",
    concept: {
      what: "בשבועות 3 עד 8 להתפתחות כל שכבת נבט יוצרת רקמות ואיברים משלה. בסוף החודש השני מערכות האיברים העיקריות קיימות, וצורת הגוף החיצונית מזוהה.",
      why: "זו תקופת יצירת האיברים, ובה נגרמים רוב המומים המבניים הגסים. האם עלולה עוד לא לדעת שהיא בהיריון, במיוחד בשבועות 3 ו־4.",
      c: [{ s: "EMB", p: 87, q: "or period of organogenesis" }, { s: "EMB", p: 111, q: "this period is when most gross structural birth defects are induced" }]
    },
    lesson: [
      { h: "האקטודרם: לוחית העצבים והשראתה", covers: ["Third to Eighth Week: The Embryonic Period", "Derivatives of the Ectodermal Germ Layer", "MOLECULAR REGULATION OF NEURAL INDUCTION"], pts: [
        { t: "התקופה העוברית (embryonic period), או תקופת יצירת האיברים (organogenesis), נמשכת מהשבוע השלישי עד השמיני להתפתחות. בסופה מערכות האיברים העיקריות קיימות, וצורת הגוף מזוהה בסוף החודש השני.", c: [{ s: "EMB", p: 87, q: "or period of organogenesis" }] },
        { t: "בתחילת השבוע השלישי האקטודרם הוא דיסקה רחבה יותר בקצה הראשי.", c: [{ s: "EMB", p: 87, q: "has the shape of a disc that is broader in the cephalic" }, { s: "EMB", p: 88, fig: "5.1" }] },
        { t: "המיתר והמזודרם הקדם־מיתרי משרים את האקטודרם שמעליהם להתעבות וליצור את לוחית העצבים (neural plate). תאיה הם הנוירואקטודרם (neuroectoderm), וזו תחילת הנוירולציה (neurulation).", c: [{ s: "EMB", p: 87, q: "induces the overlying ectoderm to thicken and" }, { s: "EMB", p: 89, fig: "5.2" }] },
        { t: "BMP-4 הופך אקטודרם לעור (epidermis). כשחוסמים אותו, האקטודרם הופך לרקמת עצב. את החסימה עושים noggin, chordin ו־follistatin מהקשר, מהמיתר ומהמזודרם הקדם־מיתרי.", c: [{ s: "EMB", p: 90, q: "If BMP-4 is absent or inactivated, ectoderm becomes neuralized" }] },
        { t: "החומרים האלה משרים רק רקמות של המוח הקדמי והתיכון. המוח האחורי וחוט השדרה תלויים ב־WNT-3a וב־FGF. גם חומצה רטינואית (retinoic acid) משתתפת בארגון ציר הראש–זנב.", c: [{ s: "EMB", p: 90, q: "depends upon two secreted proteins, WNT-3a and FGF" }] }
      ] },
      { h: "נוירולציה: סגירת הצינור העצבי", covers: ["NEURULATION"], pts: [
        { t: "בסוף השבוע השלישי שולי לוחית העצבים מתרוממים לקפלי העצבים (neural folds), והאמצע השקוע הוא חריץ העצבים (neural groove).", c: [{ s: "EMB", p: 90, q: "lateral edges of the neural plate become more elevated" }] },
        { t: "הקפלים מתקרבים ומתאחים בקו האמצע. האיחוי מתחיל באזור הצוואר (הסומיט החמישי) ומתקדם לראש ולזנב. כך נוצר הצינור העצבי (neural tube).", c: [{ s: "EMB", p: 90, q: "Fusion begins in the cervical region" }, { s: "EMB", p: 93, fig: "5.5" }] },
        { t: "עד שהאיחוי מסתיים, קצות הצינור פתוחים לחלל השפיר דרך הנקבובית הראשית (cranial neuropore) והנקבובית הזנבית (caudal neuropore).", c: [{ s: "EMB", p: 90, q: "by way of the cranial and caudal neuropores" }] },
        { t: "הנקבובית הראשית נסגרת בערך ביום 25 (18 עד 20 סומיטים). הנקבובית האחורית נסגרת ביום 27 (25 סומיטים). הימים נספרים מההפריה.", c: [{ s: "EMB", p: 90, q: "Closure of the cranial neuropore occurs at approximately day 25" }] },
        { t: "בסוף הנוירולציה מערכת העצבים המרכזית היא צינור סגור: חלק זנבי צר, חוט השדרה (spinal cord), וחלק ראשי רחב עם התרחבויות, שלפוחיות המוח (brain vesicles).", c: [{ s: "EMB", p: 90, q: "the brain vesicles" }] }
      ] },
      { h: "ציצת העצבים והפלקודות", covers: [], pts: [
        { t: "כשהקפלים מתרוממים ומתאחים, תאים בשוליהם מתנתקים: אלה תאי ציצת העצבים (neural crest). הם עוברים מעבר מאפיתל למזנכים (epithelial-to-mesenchymal transition) ונודדים לתוך המזודרם.", c: [{ s: "EMB", p: 90, q: "the neural crest" }, { s: "EMB", p: 91, fig: "5.3" }] },
        { t: "הבחנה במונחים: מזודרם הוא תאים שמקורם באפיבלסט וברקמות שמחוץ לעובר. מזנכים (mesenchyme) הוא רקמת חיבור עוברית רופפת, מכל מקור.", c: [{ s: "EMB", p: 90, q: "Mesenchyme refers to loosely organized" }] },
        { t: "בגו, תאי הציצה יוצאים אחרי סגירת הצינור. במסלול הגבי הם הופכים למלנוציטים (melanocytes) בעור ובזקיקי השיער. במסלול הבטני הם הופכים לגנגליונים תחושתיים, לנוירונים סימפתטיים ונוירוני המעי, לתאי שוואן (Schwann cells) ולתאי לשד האדרנל (adrenal medulla).", c: [{ s: "EMB", p: 90, q: "a dorsal pathway through the dermis" }, { s: "EMB", p: 91, q: "Schwann cells, and cells of the adrenal medulla" }] },
        { t: "בראש, תאי הציצה יוצאים לפני סגירת הצינור. הם תורמים לשלד הגולגולת והפנים, לנוירונים בגנגליונים של עצבי הגולגולת, לתאי גליה, למלנוציטים ועוד.", c: [{ s: "EMB", p: 91, q: "These cells contribute to the craniofacial" }, { s: "EMB", p: 92, fig: "5.4" }] },
        { t: "השראת תאי הציצה דורשת מגע בין רקמת העצב לאקטודרם שמעליה. BMPs מהאקטודרם שאינו עצבי כנראה מתחילים את התהליך.", c: [{ s: "EMB", p: 91, q: "Induction of neural crest cells requires an interaction" }] },
        { t: "תוצרי ציצת העצבים (טבלה 5.1) כוללים: רקמת חיבור ועצמות של הפנים והגולגולת; גנגליונים של עצבי גולגולת ושל חוט השדרה; תאי C בבלוטת התריס; מחיצת הקונוטרונקוס בלב; אודונטובלסטים; דרמיס בפנים ובצוואר; גנגליונים סימפתטיים ופרה־סימפתטיים של מערכת העיכול; לשד האדרנל; תאי שוואן ותאי גליה; קרומי המוח הרכים (arachnoid, pia mater); ומלנוציטים.", c: [{ s: "EMB", p: 95, tab: "5.1" }] },
        { t: "כשהצינור נסגר נראות בראש שתי עיבויות: פלקודות האוזן (otic placodes), שיהפכו לשלפוחיות האוזן ולמבני השמיעה ושיווי המשקל, ופלקודות העדשה (lens placodes), שיוצרות את עדשות העיניים בשבוע החמישי.", c: [{ s: "EMB", p: 92, q: "the otic placodes and the lens placodes" }] },
        { t: "באופן כללי, האקטודרם יוצר איברים שבקשר עם העולם החיצון: מערכת העצבים המרכזית וההיקפית; האפיתל החושי של האוזן, האף והעין; העור, כולל שיער וציפורניים. וגם: בלוטות תת־עוריות, בלוטות החלב, בלוטת יותרת המוח ואמייל השיניים.", c: [{ s: "EMB", p: 92, q: "maintain contact with the outside world" }, { s: "EMB", p: 93, q: "In addition, it gives rise to subcutaneous glands" }] }
      ] },
      { h: "המזודרם הצירי: סומיטים", fig: "somites", covers: ["Derivatives of the Mesodermal Germ Layer", "PARAXIAL MESODERM", "Molecular Regulation of Somite Differentiation"], pts: [
        { t: "בערך ביום 17 המזודרם ליד קו האמצע מתעבה למזודרם צירי (paraxial mesoderm). בצד הוא נשאר דק: הלוחית הצדדית (lateral plate). מזודרם הביניים (intermediate) מחבר ביניהם.", c: [{ s: "EMB", p: 93, q: "known as paraxial mesoderm" }, { s: "EMB", p: 96, fig: "5.9" }] },
        { t: "הלוחית הצדדית מתפצלת לשכבה סומטית או פריאטלית (somatic, parietal), שממשיכה את המזודרם שעל השפיר, ולשכבה ספלנכנית או ויסצרלית (splanchnic, visceral), שממשיכה את המזודרם שעל שק החלמון. ביניהן החלל התוך־עוברי (intraembryonic cavity).", c: [{ s: "EMB", p: 93, q: "known as the somatic or" }] },
        { t: "המזודרם הצירי מתחלק למקטעים, סומיטומרים (somitomeres), מהראש לזנב. בראש הם תורמים למזנכים של הראש. מאזור העורף ולמטה הם מתארגנים לסומיטים (somites).", c: [{ s: "EMB", p: 95, q: "known as somitomeres" }, { s: "EMB", p: 97, q: "somitomeres further organize into somites" }] },
        { t: "זוג הסומיטים הראשון מופיע באזור העורף בערך ביום 20. נוספים כשלושה זוגות ביום, עד 42 עד 44 זוגות בסוף השבוע החמישי: 4 עורפיים, 8 צוואריים, 12 חזיים, 5 מותניים, 5 עצתיים ו־8 עד 10 עוקציים.", c: [{ s: "EMB", p: 97, q: "approximately three pairs per day" }] },
        { t: "בתקופה הזאת מבטאים את גיל העובר במספר הסומיטים. לפי טבלה 5.2: יום 20, 1 עד 4 סומיטים; יום 25, 17 עד 20; יום 30, 34 עד 35.", c: [{ s: "EMB", p: 97, q: "the age of the embryo is expressed in number of somites" }, { s: "EMB", p: 97, tab: "5.2" }] },
        { t: "בתחילת השבוע הרביעי התאים בדופן הבטנית־פנימית של הסומיט עוטפים את המיתר ויוצרים את הסקלרוטום (sclerotome). הוא יקיף את חוט השדרה ויצור את עמוד השדרה.", c: [{ s: "EMB", p: 97, q: "collectively known as the sclerotome" }, { s: "EMB", p: 98, fig: "5.11" }] },
        { t: "תאים מהחלק הגבי־צדדי נודדים כמבשרי שרירי הגפיים ודופן הגוף. תאים גביים־פנימיים יוצרים את המיוטום (myotome), לשרירי הגב. האפיתל הגבי שנשאר הוא הדרמטום (dermatome), שיוצר את הדרמיס והרקמה התת־עורית.", c: [{ s: "EMB", p: 97, q: "the myotome" }, { s: "EMB", p: 97, q: "forms the dermatome" }] },
        { t: "כל מיוטום ודרמטום שומרים על העצבוב מהמקטע שממנו באו, לאן שלא נדדו. לכן לכל סומיט יש סקלרוטום, מיוטום ודרמטום משלו, ולכל אחד מרכיב עצבי מקטעי משלו.", c: [{ s: "EMB", p: 97, q: "retains its innervation from its segment of" }] },
        { t: "ויסות: SHH מהמיתר ומרצפת הצינור העצבי משרה סקלרוטום, שמבטא PAX1. חלבוני WNT מהצינור הגבי מסמנים את הדרמומיוטום (PAX3) ומכוונים שרירי גב (MYF5). BMP-4 ו־WNT מכוונים שרירי גפיים ודופן (MYOD). NT-3 מכוון יצירת דרמיס.", c: [{ s: "EMB", p: 99, q: "induces the ventromedial portion of the somite to become sclerotome" }, { s: "EMB", p: 99, fig: "5.12" }] }
      ] },
      { h: "מזודרם הביניים, הלוחית הצדדית וכלי הדם", covers: ["INTERMEDIATE MESODERM", "LATERAL PLATE MESODERM", "BLOOD AND BLOOD VESSELS"], pts: [
        { t: "מזודרם הביניים יוצר את מבני השתן והמין: בצוואר ובחזה העליון מקבצים מקטעיים (נפרוטומים עתידיים), ובהמשך חבל לא מקוטע (nephrogenic cord). מהם מתפתחות יחידות ההפרשה של הכליה ובלוטות המין.", c: [{ s: "EMB", p: 100, q: "the nephrogenic cord" }] },
        { t: "השכבה הפריאטלית של הלוחית הצדדית, עם האקטודרם, יוצרת את דופן הגוף הצדדית והבטנית. השכבה הוויסצרלית, עם האנדודרם, יוצרת את דופן המעי.", c: [{ s: "EMB", p: 100, q: "will form the lateral and ventral body wall" }, { s: "EMB", p: 100, fig: "5.13" }] },
        { t: "מהשכבה הפריאטלית נוצרים קרומים סרוזיים (serous membranes) שמרפדים את חללי הצפק, הצדר וקרום הלב. מהשכבה הוויסצרלית נוצר קרום סרוזי דק סביב כל איבר.", c: [{ s: "EMB", p: 101, q: "the mesothelial membranes, or serous membranes" }] },
        { t: "כלי דם נוצרים בשתי דרכים: וסקולוגנזה (vasculogenesis), מאיי דם (blood islands); ואנגיוגנזה (angiogenesis), הנצה מכלי דם קיימים.", c: [{ s: "EMB", p: 101, q: "Blood vessels form in two ways" }, { s: "EMB", p: 101, fig: "5.14" }] },
        { t: "איי הדם הראשונים מופיעים במזודרם סביב שק החלמון בשבוע השלישי. FGF-2 משרה המנגיובלסטים (hemangioblasts), מבשר משותף לכלי דם ולתאי דם.", c: [{ s: "EMB", p: 102, q: "The first blood islands appear in mesoderm surrounding the" }, { s: "EMB", p: 102, fig: "5.15" }] },
        { t: "במרכז האי נוצרים תאי גזע המטופויטיים (hematopoietic stem cells), מבשרי כל תאי הדם. בשוליים נוצרים אנגיובלסטים, מבשרי כלי הדם. VEGF (vascular endothelial growth factor) הופך אותם לתאי אנדותל ומאחד אותם לכלי דם.", c: [{ s: "EMB", p: 102, q: "the precursors of all blood cells" }] },
        { t: "אנגיוגנזה מתווכת גם היא ב־VEGF. הבשלת כלי הדם מווסתת ב־PDGF וב־TGF-β.", c: [{ s: "EMB", p: 102, q: "This process is also mediated by VEGF" }] },
        { t: "תאי הדם של שק החלמון הם אוכלוסייה זמנית. תאי הגזע ההמטופויטיים הסופיים נוצרים במזודרם סביב אבי העורקים, באזור AGM (aorta-gonad-mesonephros). הם מאכלסים את הכבד, איבר יצירת הדם העיקרי של העובר, ומשם את מח העצם.", c: [{ s: "EMB", p: 103, q: "aorta-gonad-mesonephros region (AGM)" }] }
      ] },
      { h: "האנדודרם וקיפול העובר", covers: ["Derivatives of the Endodermal Germ Layer"], pts: [
        { t: "מערכת העיכול היא המערכת העיקרית שנוצרת מהאנדודרם. בהתחלה האנדודרם מכסה את הצד הבטני של העובר ויוצר את גג שק החלמון.", c: [{ s: "EMB", p: 103, q: "The gastrointestinal tract is the main organ system" }] },
        { t: "עם גדילת שלפוחיות המוח, הדיסקה בולטת לחלל השפיר ומתקפלת בכיוון ראש–זנב: קפל הראש וקפל הזנב. חלק גדל והולך מהחלל המרופד אנדודרם נכלל בגוף העובר.", c: [{ s: "EMB", p: 103, q: "where the head fold and tail fold are formed" }, { s: "EMB", p: 103, fig: "5.16" }] },
        { t: "בקדמת העובר האנדודרם יוצר את המעי הקדמי (foregut), בזנב את המעי האחורי (hindgut), וביניהם את המעי האמצעי (midgut). המעי האמצעי מחובר לשק החלמון בצינור החלמון (vitelline duct), שבהמשך נעשה צר וארוך.", c: [{ s: "EMB", p: 104, q: "the vitelline duct" }] },
        { t: "קרום הלוע־פה נקרע בשבוע הרביעי ופותח את המעי הקדום לחלל השפיר. קרום הביב נפרץ בשבוע השביעי ויוצר את פתח פי הטבעת.", c: [{ s: "EMB", p: 104, q: "breaks down in the seventh week to create the opening for the anus" }] },
        { t: "גדילת הסומיטים מקפלת את הדיסקה גם לצדדים, והעובר מקבל צורה מעוגלת. דופן הבטן נסגרת, חוץ מאזור קטן שבו מחוברים צינור החלמון והגבעול המחבר.", c: [{ s: "EMB", p: 104, q: "the embryo obtains a round appearance" }, { s: "EMB", p: 104, fig: "5.17" }] },
        { t: "חלק מהאלנטואיס נכלל בגוף ויוצר את הביב (cloaca). בשבוע החמישי צינור החלמון, האלנטואיס וכלי הטבור מוגבלים לאזור טבעת הטבור.", c: [{ s: "EMB", p: 104, q: "incorporation of the allantois into the body" }, { s: "EMB", p: 105, q: "restricted to the region of the umbilical ring" }] },
        { t: "באדם שק החלמון שרידי (vestigial), וכנראה יש לו תפקיד תזונתי רק בשלבים מוקדמים. בחודש השני הוא נמצא בחלל הכוריון.", c: [{ s: "EMB", p: 105, q: "the yolk sac is vestigial" }] },
        { t: "האנדודרם יוצר: את האפיתל של דרכי הנשימה; את הפרנכימה של בלוטת התריס, יותרת התריס, הכבד והלבלב; את סטרומת השקדים והתימוס; את אפיתל שלפוחית השתן והשופכה; ואת אפיתל חלל התוף וחצוצרת השמע.", c: [{ s: "EMB", p: 105, q: "the epithelial lining of the respiratory tract" }, { s: "EMB", p: 105, fig: "5.18" }] }
      ] },
      { h: "גני ההומאובוקס וציר הראש–זנב", covers: ["Patterning of the Anteroposterior Axis: Regulation"], pts: [
        { t: "גני הומאובוקס (homeobox genes) מקודדים לגורמי שעתוק שמפעילים מפלי גנים, למשל בחלוקה למקטעים וביצירת צירים.", c: [{ s: "EMB", p: 105, q: "Homeobox genes are known for their homeodomain" }] },
        { t: "באדם יש ארבעה אשכולות, HOXA, HOXB, HOXC ו־HOXD, כל אחד על כרומוזום אחר, עם גנים ממוספרים 1 עד 13. הגנים בקצה ה־3' מכוונים מבנים ראשיים יותר ומתבטאים קודם; הגנים לכיוון קצה ה־5' מכוונים מבנים אחוריים.", c: [{ s: "EMB", p: 106, q: "HOXA, HOXB, HOXC, and HOXD" }, { s: "EMB", p: 109, fig: "5.22" }] },
        { t: "גנים עם אותו מספר באשכולות שונים יוצרים קבוצה פרלוגית (paralogous group), כמו HOXA4, HOXB4, HOXC4 ו־HOXD4. הם מכוונים את דפוס הראש–זנב בתוצרי כל שלוש שכבות הנבט.", c: [{ s: "EMB", p: 106, q: "form a paralogous group" }] }
      ] },
      { h: "המראה החיצוני בחודש השני", fig: "crl", covers: ["External Appearance During the Second Month"], pts: [
        { t: "בסוף השבוע הרביעי, בכ־28 סומיטים, הסימנים החיצוניים העיקריים הם הסומיטים וקשתות הלוע (pharyngeal arches).", c: [{ s: "EMB", p: 107, q: "the main external features are the somites and pharyngeal arches" }, { s: "EMB", p: 107, fig: "5.20" }] },
        { t: "בחודש השני קשה לספור סומיטים, ולכן את הגיל מבטאים באורך קודקוד–עכוז (CRL), במילימטרים: מקודקוד הגולגולת עד נקודת האמצע בין קצות העכוזים.", c: [{ s: "EMB", p: 107, q: "the age of the embryo is then indicated as the crown-rump" }] },
        { t: "לפי טבלה 5.3: CRL של 5 עד 8 מ\"מ, כ־5 שבועות; 10 עד 14 מ\"מ, כ־6 שבועות; 17 עד 22 מ\"מ, כ־7 שבועות; 28 עד 30 מ\"מ, כ־8 שבועות. השבועות הם שבועות התפתחות, מההפריה.", c: [{ s: "EMB", p: 110, tab: "5.3" }] },
        { t: "בחודש השני הראש גדל, ונוצרים הגפיים, הפנים, האוזניים, האף והעיניים.", c: [{ s: "EMB", p: 107, q: "changed by an increase in head size" }] },
        { t: "בתחילת השבוע החמישי ניצני הגפיים נראים כמשוטים. הגפה העליונה נמצאת בגובה הסומיטים הצוואריים הרביעי עד החזי הראשון, ולכן היא מעוצבבת ממקלעת הזרוע (brachial plexus). הגפה התחתונה מופיעה מעט מאוחר יותר.", c: [{ s: "EMB", p: 107, q: "which explains their innervation by the brachial plexus" }, { s: "EMB", p: 106, fig: "5.19" }] },
        { t: "ארבעה חריצים על קצה הניצן מסמנים את האצבעות (rays). הם מופיעים קודם ביד ומעט אחר כך ברגל, כי הגפה העליונה מקדימה מעט את התחתונה.", c: [{ s: "EMB", p: 108, q: "These grooves, known as rays, appear in the hand region first" }, { s: "EMB", p: 108, fig: "5.21" }] },
        { t: "סיכום אירועים לפי טבלה 5.4: ימים 22 עד 23, איחוי קפלי העצבים מתחיל וצינור הלב מתחיל להתקפל; ימים 26 עד 27, ניצני הגפיים העליונות; ימים 36 עד 42, קרני אצבעות ובקע טבורי (umbilical herniation) מתחיל; ימים 50 עד 56, אצבעות נפרדות, הזנב נעלם, והבקע הטבורי נמשך עד סוף החודש השלישי.", c: [{ s: "EMB", p: 113, tab: "5.4" }, { s: "EMB", p: 111, fig: "5.24" }] }
      ] },
      { h: "מומים בתקופה העוברית", covers: ["Birth Defects"], pts: [
        { t: "רוב האיברים העיקריים נוצרים בשבועות 3 עד 8. לכן זו תקופה קריטית, ובה נגרמים רוב המומים המבניים הגסים.", c: [{ s: "EMB", p: 111, q: "this period is when most gross structural birth defects are induced" }] },
        { t: "האם עלולה לא לדעת שהיא בהיריון בתקופה הזאת, במיוחד בשבועות 3 ו־4, הפגיעים במיוחד. לכן היא עלולה לא להימנע מגורמים מזיקים כמו עישון ואלכוהול.", c: [{ s: "EMB", p: 111, q: "such as cigarette smoking and alcohol" }] },
        { t: "הכרת אירועי יצירת האיברים עוזרת לזהות מתי נגרם מום, ומכאן את סיבותיו האפשריות.", c: [{ s: "EMB", p: 111, q: "identifying the time that a particular defect" }] }
      ] },
      { h: "סיכום שכבות הנבט ושאלות לתרגול", fig: "layers", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "המזודרם יוצר גם את מערכת כלי הדם (לב, עורקים, ורידים, כלי לימפה, תאי דם ולימפה), את מערכת השתן והמין (כליות, בלוטות מין וצינוריהן, אבל לא שלפוחית השתן), את הטחול ואת קליפת האדרנל.", c: [{ s: "EMB", p: 112, q: "Mesoderm also gives rise to the vascular system" }] },
        { t: "האנדודרם יוצר את אפיתל מערכת העיכול, דרכי הנשימה ושלפוחית השתן, ואת הפרנכימה של התריס, יותרת התריס, הכבד והלבלב.", c: [{ s: "EMB", p: 112, q: "The endodermal germ layer provides the epithelial lining" }] },
        { t: "הקיפול בכיוון ראש–זנב ולצדדים נותן לעובר צורה מעוגלת. הקשר לשק החלמון ולשליה נשמר דרך צינור החלמון וחבל הטבור.", c: [{ s: "EMB", p: 114, q: "Connection with the yolk sac and placenta is maintained" }] },
        { t: "שאלת התרגול בספר: למה שבועות 3 עד 8 חשובים כל כך, והרגישים ביותר למומים מבניים. התשובה בנספח, שאינו בעותק שלנו.", c: [{ s: "EMB", p: 114, q: "Why are the third to eighth weeks of embryogenesis so important" }] }
      ] }
    ],
    quiz: [
      { sec: "נוירולציה: סגירת הצינור העצבי", q: "מתי נסגרת הנקבובית הראשית של הצינור העצבי?", o: ["בערך ביום 25 מההפריה", "בערך ביום 15", "בסוף השבוע השמיני", "בערך ביום 40"], a: 0,
        e: "הנקבובית הראשית נסגרת בערך ביום 25, והאחורית ביום 27.", c: [{ s: "EMB", p: 90, q: "Closure of the cranial neuropore occurs at approximately day 25" }] },
      { sec: "נוירולציה: סגירת הצינור העצבי", q: "היכן מתחיל איחוי קפלי העצבים?", o: ["באזור הצוואר", "בקצה הראשי", "בקצה הזנבי", "בכל האורך בבת אחת"], a: 0,
        e: "האיחוי מתחיל באזור הצוואר (הסומיט החמישי) ומתקדם לראש ולזנב.", c: [{ s: "EMB", p: 90, q: "Fusion begins in the cervical region" }] },
      { sec: "ציצת העצבים והפלקודות", q: "מה מהבאים אינו נוצר מתאי ציצת העצבים?", o: ["חוט השדרה", "מלנוציטים", "לשד האדרנל", "תאי שוואן"], a: 0,
        e: "חוט השדרה נוצר מהצינור העצבי. מלנוציטים, לשד האדרנל ותאי שוואן נוצרים מתאי הציצה.", c: [{ s: "EMB", p: 95, tab: "5.1" }] },
      { sec: "המזודרם הצירי: סומיטים", q: "כמה זוגות סומיטים יש בסוף השבוע החמישי?", o: ["42 עד 44", "12", "28", "60"], a: 0,
        e: "כשלושה זוגות ביום מיום 20, עד 42 עד 44 זוגות בסוף השבוע החמישי.", c: [{ s: "EMB", p: 97, q: "approximately three pairs per day" }] },
      { sec: "המזודרם הצירי: סומיטים", q: "מה יוצר הסקלרוטום?", o: ["את עמוד השדרה", "את שרירי הגב", "את הדרמיס", "את הכליות"], a: 0,
        e: "הסקלרוטום יוצר סחוס ועצם, ומקיף את חוט השדרה ליצירת עמוד השדרה. המיוטום יוצר שריר, והדרמטום דרמיס.", c: [{ s: "EMB", p: 97, q: "collectively known as the sclerotome" }] },
      { sec: "מזודרם הביניים, הלוחית הצדדית וכלי הדם", q: "מהו איבר יצירת הדם העיקרי של העובר, לפי הספר?", o: ["הכבד", "שק החלמון", "מח העצם", "הטחול"], a: 0,
        e: "תאי הדם של שק החלמון זמניים. תאי הגזע הסופיים מאזור AGM מאכלסים את הכבד, ומשם את מח העצם.", c: [{ s: "EMB", p: 103, q: "aorta-gonad-mesonephros region (AGM)" }] },
      { sec: "האנדודרם וקיפול העובר", q: "מתי נפרץ קרום הביב ויוצר את פתח פי הטבעת?", o: ["בשבוע השביעי", "בשבוע הרביעי", "בשבוע השלישי", "בחודש החמישי"], a: 0,
        e: "קרום הלוע־פה נקרע בשבוע הרביעי, וקרום הביב בשבוע השביעי.", c: [{ s: "EMB", p: 104, q: "breaks down in the seventh week to create the opening for the anus" }] },
      { sec: "המראה החיצוני בחודש השני", q: "לפי טבלה 5.3, לאיזה גיל מתאים CRL של 10 עד 14 מ\"מ?", o: ["כ־6 שבועות התפתחות", "כ־8 שבועות", "כ־4 שבועות", "כ־12 שבועות"], a: 0,
        e: "5 עד 8 מ\"מ: 5 שבועות; 10 עד 14: 6; 17 עד 22: 7; 28 עד 30: 8.", c: [{ s: "EMB", p: 110, tab: "5.3" }] },
      { sec: "מומים בתקופה העוברית", q: "למה שבועות 3 עד 8 רגישים במיוחד למומים מבניים?", o: ["כי בהם נוצרים רוב האיברים", "כי העובר גדל בהם הכי מהר במשקל", "כי השליה עוד לא קיימת", "כי אין בהם חלוקות תאים"], a: 0,
        e: "בשבועות האלה נוצרים רוב האיברים העיקריים, והאינטראקציות בין התאים רגישות לגורמים גנטיים וסביבתיים.", c: [{ s: "EMB", p: 111, q: "this period is when most gross structural birth defects are induced" }] },
      { sec: "סיכום שכבות הנבט ושאלות לתרגול", q: "מאיזו שכבת נבט נוצרות הכליות?", o: ["מזודרם", "אקטודרם", "אנדודרם", "ציצת העצבים"], a: 0,
        e: "הכליות, בלוטות המין וצינוריהן נוצרים מהמזודרם. אפיתל שלפוחית השתן נוצר מהאנדודרם.", c: [{ s: "EMB", p: 112, q: "Mesoderm also gives rise to the vascular system" }] }
    ]
  },
  {
    id: "fetus", unit: 1, src: "EMB", draft: 1, title: "מהחודש השלישי עד הלידה: התקופה הפטלית", pages: "EMB 117–125",
    concept: {
      what: "בפרק זה סופרים את זמן ההיריון בשני שעונים: מתחילת הווסת התקינה האחרונה, ומההפריה. הספר מסביר למה מועד ההפריה קשה לקביעה, ואיך מעריכים את גיל העובר.",
      why: "מיילדת מתעדת ומחשבת את גיל ההיריון ואת מועד הלידה. היא צריכה לדעת לפי איזה שעון נספר כל מספר, ומה מגביל את דיוק החישוב.",
      c: [{ s: "EMB", p: 117, q: "length of pregnancy is considered to be 280 days" }, { s: "EMB", p: 123, q: "accurate determination of fetal size and age is important for managing pregnancy" }]
    },
    lesson: [
      { h: "התקופה הפטלית וקצב הגדילה", fig: "fgrowth", covers: ["Third Month to Birth: The Fetus and Placenta", "Development of the Fetus"], pts: [
        { t: "התקופה הפטלית (fetal period) נמשכת מתחילת השבוע התשיעי להתפתחות ועד הלידה.", c: [{ s: "EMB", p: 117, q: "The period from the beginning of the ninth week" }] },
        { t: "בתקופה זו הרקמות והאיברים מבשילים, והגוף גדל במהירות.", c: [{ s: "EMB", p: 117, q: "maturation of tissues and organs and rapid" }] },
        { t: "את אורך העובר (fetus) מודדים כאורך קודקוד–עכוז (CRL, crown-rump length), אורך בישיבה, או כאורך קודקוד–עקב (CHL, crown-heel length), אורך בעמידה. המדידות בסנטימטרים, ומתאימות לגיל בשבועות או בחודשים.", c: [{ s: "EMB", p: 117, q: "crown-heel length (CHL)" }, { s: "EMB", p: 118, tab: "6.1" }] },
        { t: "הגדילה באורך בולטת במיוחד בחודשים השלישי, הרביעי והחמישי: כ־5 ס\"מ בחודש.", c: [{ s: "EMB", p: 117, q: "Growth in length is particularly striking" }, { s: "EMB", p: 146, q: "approximately 5 cm per month" }] },
        { t: "העלייה במשקל בולטת במיוחד בחודשיים האחרונים של ההיריון: כ־700 גרם בחודש.", c: [{ s: "EMB", p: 117, q: "increase in weight is most striking during the last 2 months" }, { s: "EMB", p: 146, q: "approximately 700 g per month" }] },
        { t: "טבלה 6.1: בשבועות 9 עד 12 ה־CRL הוא 5 עד 8 ס\"מ והמשקל 10 עד 45 גרם. בשבועות 37 עד 38 ה־CRL הוא 35 עד 36 ס\"מ והמשקל 3000 עד 3400 גרם. הגיל בטבלה נספר מההפריה.", c: [{ s: "EMB", p: 118, tab: "6.1" }, { s: "EMB", p: 117, q: "age is calculated from the time of fertilization" }] }
      ] },
      { h: "החודש השלישי: הראש, הפנים והאיברים", fig: "fhead", covers: ["MONTHLY CHANGES"], pts: [
        { t: "אחד השינויים הבולטים בחיי העובר: הראש גדל לאט יותר משאר הגוף.", c: [{ s: "EMB", p: 117, q: "relative slowdown in growth of the head" }] },
        { t: "בתחילת החודש השלישי הראש הוא כמחצית מה־CRL. בתחילת החודש החמישי הוא כשליש מה־CHL. בלידה הוא כרבע מה־CHL.", c: [{ s: "EMB", p: 118, q: "approximately half of the CRL" }, { s: "EMB", p: 119, fig: "6.2" }] },
        { t: "בחודש השלישי הפנים נראות אנושיות יותר. העיניים, שפנו תחילה הצידה, עוברות לחזית הפנים. האוזניים מתקרבות למקומן הסופי בצד הראש.", c: [{ s: "EMB", p: 118, q: "During the third month the face becomes more human looking" }, { s: "EMB", p: 119, q: "ears come to lie close to their definitive position" }] },
        { t: "הגפיים מגיעות לאורכן היחסי לגוף. הגפיים התחתונות עדיין קצרות מעט ומפותחות פחות מהעליונות.", c: [{ s: "EMB", p: 119, q: "The limbs reach their relative length" }] },
        { t: "עד השבוע ה־12 יש מרכזי הגרמה ראשוניים (primary ossification centers) בעצמות הארוכות ובגולגולת.", c: [{ s: "EMB", p: 119, q: "Primary ossification centers are present" }] },
        { t: "עד השבוע ה־12 איברי המין החיצוניים מפותחים מספיק כדי לקבוע את מין העובר בבדיקה חיצונית (אולטרסאונד).", c: [{ s: "EMB", p: 119, q: "sex of the fetus can be determined" }] },
        { t: "בשבוע השישי לולאות המעי יוצרות בליטה גדולה (בקע, herniation) בחבל הטבור. עד השבוע ה־12 הן חוזרות לחלל הבטן.", c: [{ s: "EMB", p: 119, q: "week the loops withdraw into the abdominal cavity" }] },
        { t: "בסוף החודש השלישי אפשר לעורר פעילות רפלקסית בעוברים שהופלו. זה מעיד על פעילות שרירים.", c: [{ s: "EMB", p: 119, q: "reflex activity can be evoked in aborted fetuses" }] },
        { t: "בשבוע ה־12 העור דק מאוד. התנועות מתחילות, אבל האם בדרך כלל אינה מרגישה אותן.", c: [{ s: "EMB", p: 121, fig: "6.4" }] }
      ] },
      { h: "החודשים הרביעי עד התשיעי", fig: "fhorizons", pts: [
        { t: "בחודשים הרביעי והחמישי העובר מתארך מהר. בסוף מחצית החיים התוך־רחמיים ה־CRL כ־15 ס\"מ, כמחצית מאורך היילוד.", c: [{ s: "EMB", p: 119, q: "its CRL is approximately 15 cm" }] },
        { t: "המשקל עולה מעט בתקופה זו. בסוף החודש החמישי הוא עדיין פחות מ־500 גרם.", c: [{ s: "EMB", p: 119, q: "fifth month is still less than 500 g" }] },
        { t: "העובר מכוסה שיער דק, שיער לנוגו (lanugo hair). רואים גם גבות ושיער ראש.", c: [{ s: "EMB", p: 119, q: "called lanugo hair" }] },
        { t: "בחודש החמישי האם מרגישה את תנועות העובר.", c: [{ s: "EMB", p: 119, q: "During the fifth month movements of the fetus can be felt by the mother" }] },
        { t: "במחצית השנייה של ההיריון המשקל עולה הרבה, בעיקר ב־2.5 החודשים האחרונים. אז מתווספים 50% ממשקל הלידה במועד (כ־3200 גרם).", c: [{ s: "EMB", p: 119, q: "when 50% of the full-term weight" }] },
        { t: "בחודש השישי העור אדמדם ומקומט, כי חסרה מתחתיו רקמת חיבור.", c: [{ s: "EMB", p: 119, q: "is reddish and has a wrinkled appearance" }] },
        { t: "עובר שנולד בתחילת החודש השישי מתקשה מאוד לשרוד. מערכת הנשימה ומערכת העצבים המרכזית אינן ממוינות מספיק, והתיאום ביניהן עוד לא התבסס.", c: [{ s: "EMB", p: 120, q: "respiratory system and the central nervous system have not differentiated sufficiently" }] },
        { t: "ב־6.5 עד 7 חודשים אורך העובר כ־25 ס\"מ ומשקלו כ־1100 גרם. אם ייוולד אז, סיכויי ההישרדות שלו 90%.", c: [{ s: "EMB", p: 120, q: "infant has a 90% chance of surviving" }] },
        { t: "בסיכום הפרק כתוב שעובר שנולד בחודש השישי או בתחילת השביעי מתקשה לשרוד. זה שונה מעט מנתון 90% ההישרדות ב־6.5 עד 7 חודשים בגוף הפרק. שני הנתונים מהספר.", c: [{ s: "EMB", p: 146, q: "beginning of the seventh month has" }, { s: "EMB", p: 120, q: "By 6.5 to 7 months" }] },
        { t: "טבלה 6.2 (שבועות): בלוטות טעם בשבוע 7, בליעה ב־10, תנועות נשימה ב־14 עד 16, תנועות מציצה ב־24, שמיעת קולות מסוימים ב־24 עד 26, רגישות העיניים לאור ב־28. זיהוי צורה וצבע מתרחש רק אחרי הלידה.", c: [{ s: "EMB", p: 122, tab: "6.2" }] },
        { t: "בחודשיים האחרונים העובר מקבל קווי מתאר מעוגלים בזכות שקיעת שומן תת־עורי.", c: [{ s: "EMB", p: 120, q: "deposition of subcutaneous fat" }] },
        { t: "בסוף ההיריון העור מכוסה בחומר לבנבן ושומני, ורניקס (vernix caseosa), מהפרשות בלוטות החלב של העור (sebaceous glands).", c: [{ s: "EMB", p: 120, q: "vernix caseosa" }] },
        { t: "בסוף החודש התשיעי היקף הגולגולת הגדול מכל חלקי הגוף. זה חשוב למעבר בתעלת הלידה.", c: [{ s: "EMB", p: 121, q: "skull has the largest circumference" }] },
        { t: "בלידה משקל עובר תקין 3000 עד 3400 גרם, ה־CRL כ־36 ס\"מ וה־CHL כ־50 ס\"מ. סימני המין בולטים, והאשכים אמורים להיות בשק האשכים.", c: [{ s: "EMB", p: 121, q: "weight of a normal fetus is 3000 to 3400 g" }] }
      ] },
      { h: "שני שעוני ההיריון", fig: "clocks", pts: [
        { t: "בדרך כלל מחשבים את משך ההיריון כ־280 יום, שהם 40 שבועות, מתחילת הווסת התקינה האחרונה (LNMP, last normal menstrual period).", c: [{ s: "EMB", p: 117, q: "length of pregnancy is considered to be 280 days or 40 weeks after the onset of the last normal menstrual period" }] },
        { t: "חישוב מדויק יותר: 266 יום, שהם 38 שבועות, מההפריה (fertilization).", c: [{ s: "EMB", p: 117, q: "more accurately 266 days or 38 weeks after fertilization" }, { s: "EMB", p: 122, q: "date of birth is most accurately indicated as 266 days" }] },
        { t: "ההפרש בין שני החישובים הוא 14 יום (280 פחות 266).", c: [{ s: "EMB", p: 117, q: "280 days 266 days" }] },
        { t: "בפרקי ההתפתחות בספר, הגיל נספר מההפריה, בשבועות או בחודשים קלנדריים.", c: [{ s: "EMB", p: 117, q: "age is calculated from the time of fertilization" }] },
        { t: "הביצית (oocyte) מופרית בדרך כלל בתוך 12 שעות מהביוץ (ovulation).", c: [{ s: "EMB", p: 122, q: "oocyte is usually fertilized within 12 hours of ovulation" }] },
        { t: "תאי זרע (sperm) שהגיעו לדרכי המין עד 6 ימים לפני הביוץ יכולים לשרוד ולהפרות את הביצית.", c: [{ s: "EMB", p: 122, q: "sperm deposited in the reproductive tract up to 6 days prior to ovulation" }] },
        { t: "לכן רוב ההריונות נוצרים מקיום יחסי מין בחלון של 6 ימים, שמסתיים ביום הביוץ.", c: [{ s: "EMB", p: 122, q: "6-day period that ends on the day of ovulation" }] }
      ] },
      { h: "חישוב מועד הלידה וקביעת גיל העובר", covers: ["TIME OF BIRTH"], pts: [
        { t: "את יום ההפריה קשה לקבוע. אישה הרה פונה לרופא בדרך כלל אחרי שתי וסתות שלא הגיעו, ואז זיכרונה לגבי מועד קיום יחסי המין לרוב אינו ברור.", c: [{ s: "EMB", p: 123, q: "missed two successive menstrual bleeds recollection about coitus is usually vague" }] },
        { t: "הרופא המיילד מחשב את מועד הלידה כ־280 יום (40 שבועות) מהיום הראשון של הווסת התקינה האחרונה (LNMP, last normal menstrual period).", c: [{ s: "EMB", p: 123, q: "obstetrician calculates the date of birth as 280 days or 40 weeks from the first day of the LNMP" }] },
        { t: "אצל נשים עם מחזור סדיר של 28 יום, השיטה מדויקת למדי.", c: [{ s: "EMB", p: 123, q: "regular 28-day menstrual periods the method is fairly accurate" }] },
        { t: "כשהמחזור אינו סדיר, החישוב עלול לטעות במידה ניכרת.", c: [{ s: "EMB", p: 123, q: "when cycles are irregular, substantial miscalculations may be made" }] },
        { t: "גורם נוסף שמסבך את החישוב: דימום כ־14 יום אחרי ההפריה. הדימום נגרם מפעילות כרסום (erosive activity) של הבלסטוציסט (blastocyst) בזמן ההשרשה (implantation).", c: [{ s: "EMB", p: 123, q: "bleeding about 14 days after fertilization as a result of erosive activity by the implanting blastocyst" }] },
        { t: "רוב העוברים (fetuses) נולדים בטווח של 10 עד 14 יום מהמועד המחושב.", c: [{ s: "EMB", p: 123, q: "born within 10 to 14 days of the calculated delivery date" }] },
        { t: "עובר שנולד מוקדם בהרבה מהמועד מוגדר פג (premature). עובר שנולד מאוחר בהרבה מוגדר לאחר המועד (postmature). הספר אינו מגדיר כאן גבול במספר ימים.", c: [{ s: "EMB", p: 123, q: "much earlier they are categorized as premature if born later they are considered postmature" }] },
        { t: "להערכת גיל העובר משלבים את מועד תחילת הווסת האחרונה עם אורך העובר, משקלו ומאפיינים מורפולוגיים האופייניים לכל חודש התפתחות.", c: [{ s: "EMB", p: 123, q: "combining data on the onset of the last menstrual period with fetal length weight" }] },
        { t: "אולטרסאונד (ultrasound) מודד את אורך קודקוד–עכוז (CRL, crown-rump length) בדיוק של 1 עד 2 ימים, בשבועות 7 עד 14.", c: [{ s: "EMB", p: 123, q: "ultrasound accurate (1 to 2 days) measurement of CRL during the 7th to 14th weeks" }] },
        { t: "בשבועות 16 עד 30 מודדים בדרך כלל קוטר דו־קודקודי (BPD, biparietal diameter), היקף ראש, היקף בטן ואורך עצם הירך.", c: [{ s: "EMB", p: 123, q: "16th to 30th weeks are biparietal diameter (BPD), head and abdominal circumference, and femur length" }] },
        { t: "בשני טווחי השבועות האלה הספר אינו מציין אם השבועות נספרים מההפריה או מתחילת הווסת האחרונה.", c: [{ s: "EMB", p: 123, q: "7th to 14th weeks 16th to 30th weeks" }] },
        { t: "קביעה מדויקת של גודל העובר וגילו חשובה לניהול ההיריון. היא חשובה במיוחד כשלאם אגן קטן, או כשלעובר יש מום מולד.", c: [{ s: "EMB", p: 123, q: "important for managing pregnancy, especially if the mother has a small pelvis or the baby has a birth defect" }] }
      ] },
      { h: "משקל לידה נמוך והאטת גדילה תוך־רחמית", covers: ["Low Birth Weight"], pts: [
        { t: "אורך העובר ומשקלו משתנים הרבה, ולפעמים אינם מתאימים לגיל המחושב. רוב הגורמים גנטיים, אבל גם לסביבה תפקיד חשוב.", c: [{ s: "EMB", p: 123, q: "Most factors influencing length and weight are genetically" }] },
        { t: "האטת גדילה תוך־רחמית (IUGR, intrauterine growth restriction): משקל באחוזון ה־10 או מתחתיו למשקל הצפוי בגיל ההיריון. שמות נוספים: קטן לגיל ההיריון (SGA, small for gestational age), small for dates, תת־תזונה עוברית (fetally malnourished) ודיסמטורי (dysmature).", c: [{ s: "EMB", p: 123, q: "at or below the 10th percentile" }] },
        { t: "כ־1 מכל 10 תינוקות עם IUGR. הם בסיכון מוגבר לליקויים נוירולוגיים, מומים מולדים, שאיפת מקוניום (meconium aspiration), היפוגליקמיה, היפוקלצמיה ותסמונת מצוקה נשימתית (RDS, respiratory distress syndrome).", c: [{ s: "EMB", p: 123, q: "Approximately 1 in 10 babies have IUGR" }] },
        { t: "גורמים: חריגות כרומוזומליות (10%); טרטוגנים; זיהומים מולדים (אדמת, CMV, טוקסופלזמה, עגבת); בריאות אם ירודה (יתר לחץ דם, מחלת כליות ולב); תזונת האם ומצבה החברתי־כלכלי; עישון, אלכוהול וסמים; אי־ספיקת שליה (placental insufficiency); וריבוי עוברים.", c: [{ s: "EMB", p: 123, q: "Causative factors include chromosomal abnormalities" }] },
        { t: "עוברים שמשקלם פחות מ־500 גרם שורדים לעתים רחוקות. במשקל 500 עד 1000 גרם הם עשויים לחיות עם טיפול מומחה. כ־50% מהשורדים שנולדו מתחת ל־1000 גרם יסבלו מליקויים נוירולוגיים קשים.", c: [{ s: "EMB", p: 124, q: "seldom survive" }, { s: "EMB", p: 124, q: "severe neurological deficits" }] },
        { t: "תינוק יכול להיות קטן כי נולד במועד עם IUGR, או כי נולד מוקדם.", c: [{ s: "EMB", p: 124, q: "Infants may be full term, but small because of IUGR" }] },
        { t: "לפני הלידה ואחריה, גורם הגדילה העיקרי הוא IGF-I (insulinlike growth factor-I). רקמות העובר מייצרות אותו, ורמתו בדם מתאימה לגדילת העובר. מוטציות בגן שלו גורמות ל־IUGR, והאטת הגדילה נמשכת אחרי הלידה.", c: [{ s: "EMB", p: 125, q: "insulinlike growth factor-I (IGF-I)" }] },
        { t: "אחרי הלידה הגדילה תלויה בהורמון גדילה (GH, growth hormone), שמפעיל את ייצור IGF-I. מוטציות בקולטן שלו (GHR) גורמות לגמדות לרון (Laron dwarfism). אצלם כמעט אין IUGR, כי לפני הלידה ייצור IGF-I אינו תלוי ב־GH.", c: [{ s: "EMB", p: 125, q: "Mutations in the GHR result in Laron dwarfism" }, { s: "EMB", p: 125, q: "These individuals show little or no IUGR" }] }
      ] }
    ],
    quiz: [
      { sec: "חישוב מועד הלידה וקביעת גיל העובר", q: "ממתי סופרים את 280 הימים בחישוב מועד הלידה של הרופא המיילד?",
        o: ["מהיום הראשון של הווסת התקינה האחרונה", "מיום ההפריה", "מיום הביוץ", "מיום ההשרשה"], a: 0,
        e: "הרופא המיילד מחשב 280 יום (40 שבועות) מהיום הראשון של הווסת התקינה האחרונה (LNMP).", c: [{ s: "EMB", p: 123, q: "obstetrician calculates the date of birth as 280 days or 40 weeks from the first day of the LNMP" }] },
      { sec: "שני שעוני ההיריון", q: "לפי הספר, כמה ימים עוברים מההפריה עד הלידה?", o: ["266", "280", "252", "294"], a: 0,
        e: "266 יום, שהם 38 שבועות, מההפריה. 280 יום נספרים מתחילת הווסת התקינה האחרונה.", c: [{ s: "EMB", p: 122, q: "date of birth is most accurately indicated as 266 days" }] },
      { sec: "שני שעוני ההיריון", q: "בתוך כמה זמן מהביוץ מופרית הביצית בדרך כלל?", o: ["12 שעות", "3 ימים", "6 ימים", "24 עד 48 שעות"], a: 0,
        e: "הביצית מופרית בדרך כלל בתוך 12 שעות מהביוץ.", c: [{ s: "EMB", p: 122, q: "oocyte is usually fertilized within 12 hours of ovulation" }] },
      { sec: "שני שעוני ההיריון", q: "לפי הספר, עד כמה ימים לפני הביוץ יכולים תאי זרע לשרוד ולהפרות?", o: ["6", "2", "10", "14"], a: 0,
        e: "תאי זרע שהגיעו לדרכי המין עד 6 ימים לפני הביוץ יכולים לשרוד ולהפרות. לכן חלון ההפריה הוא 6 ימים שמסתיימים ביום הביוץ.", c: [{ s: "EMB", p: 122, q: "sperm deposited in the reproductive tract up to 6 days prior to ovulation" }] },
      { sec: "חישוב מועד הלידה וקביעת גיל העובר", q: "איזה מדד אולטרסאונד מדויק ב־1 עד 2 ימים בשבועות 7 עד 14?",
        o: ["אורך קודקוד–עכוז (CRL)", "קוטר דו־קודקודי (BPD)", "אורך עצם הירך", "היקף בטן"], a: 0,
        e: "מדידת CRL באולטרסאונד מדויקת ב־1 עד 2 ימים בשבועות 7 עד 14. BPD, היקפי ראש ובטן ואורך עצם הירך משמשים בשבועות 16 עד 30.", c: [{ s: "EMB", p: 123, q: "ultrasound accurate (1 to 2 days) measurement of CRL during the 7th to 14th weeks" }] },
      { sec: "חישוב מועד הלידה וקביעת גיל העובר", q: "מה מהבאים מוזכר בספר כגורם שמסבך את חישוב מועד הלידה?",
        o: ["דימום כ־14 יום אחרי ההפריה, בזמן ההשרשה", "גיל האם", "מספר ההריונות הקודמים", "משקל האם לפני ההיריון"], a: 0,
        e: "הספר מזכיר מחזור לא סדיר, וגם דימום כ־14 יום אחרי ההפריה שנגרם מפעילות הכרסום של הבלסטוציסט בזמן ההשרשה.", c: [{ s: "EMB", p: 123, q: "bleeding about 14 days after fertilization as a result of erosive activity by the implanting blastocyst" }] },
      { sec: "חישוב מועד הלידה וקביעת גיל העובר", q: "רוב העוברים נולדים בטווח של כמה ימים מהמועד המחושב?", o: ["10 עד 14 יום", "3 עד 5 ימים", "21 עד 28 יום", "30 יום"], a: 0,
        e: "רוב העוברים נולדים בטווח של 10 עד 14 יום מהמועד המחושב.", c: [{ s: "EMB", p: 123, q: "born within 10 to 14 days of the calculated delivery date" }] },
      { sec: "התקופה הפטלית וקצב הגדילה", q: "מתי בולטת במיוחד העלייה במשקל העובר?", o: ["בחודשיים האחרונים של ההיריון", "בחודשים השלישי עד החמישי", "בחודש השני", "באופן שווה לאורך כל ההיריון"], a: 0,
        e: "באורך העובר גדל מהר בחודשים 3 עד 5. במשקל העלייה בולטת בחודשיים האחרונים, כ־700 גרם בחודש.", c: [{ s: "EMB", p: 117, q: "increase in weight is most striking during the last 2 months" }] },
      { sec: "החודש השלישי: הראש, הפנים והאיברים", q: "איזה חלק מאורך הגוף (CHL) הוא הראש בלידה?", o: ["כרבע", "כמחצית", "כשליש", "כשמינית"], a: 0,
        e: "בתחילת החודש השלישי הראש כמחצית מה־CRL, בתחילת החודש החמישי כשליש מה־CHL, ובלידה כרבע מה־CHL.", c: [{ s: "EMB", p: 118, q: "approximately one-fourth of the CHL" }] },
      { sec: "החודש השלישי: הראש, הפנים והאיברים", q: "עד איזה שבוע לולאות המעי חוזרות מחבל הטבור לחלל הבטן?", o: ["השבוע ה־12", "השבוע השישי", "השבוע ה־20", "רק אחרי הלידה"], a: 0,
        e: "בשבוע השישי הלולאות יוצרות בקע בחבל הטבור. עד השבוע ה־12 הן חוזרות לבטן.", c: [{ s: "EMB", p: 119, q: "week the loops withdraw into the abdominal cavity" }] },
      { sec: "החודשים הרביעי עד התשיעי", q: "באיזה חודש האם מרגישה את תנועות העובר, לפי הספר?", o: ["החודש החמישי", "החודש השלישי", "החודש השביעי", "החודש התשיעי"], a: 0,
        e: "בחודש החמישי האם מרגישה את התנועות. בשבוע ה־12 התנועות מתחילות, אבל בדרך כלל אינן מורגשות.", c: [{ s: "EMB", p: 119, q: "During the fifth month movements of the fetus can be felt by the mother" }] },
      { sec: "החודשים הרביעי עד התשיעי", q: "מהו ורניקס (vernix caseosa)?", o: ["חומר לבנבן ושומני על העור, מהפרשות בלוטות החלב של העור", "שיער דק שמכסה את העובר", "שומן תת־עורי", "הפרשה של השליה"], a: 0,
        e: "ורניקס מכסה את העור בסוף ההיריון. השיער הדק הוא לנוגו.", c: [{ s: "EMB", p: 120, q: "vernix caseosa" }] },
      { sec: "משקל לידה נמוך והאטת גדילה תוך־רחמית", q: "מהי ההגדרה של IUGR בספר?", o: ["משקל באחוזון ה־10 או מתחתיו למשקל הצפוי בגיל ההיריון", "משקל לידה מתחת ל־2500 גרם", "לידה לפני שבוע 34", "משקל מתחת לאחוזון ה־3"], a: 0,
        e: "IUGR: באחוזון ה־10 או מתחתיו למשקל הצפוי בגיל ההיריון. שם נוסף הוא SGA.", c: [{ s: "EMB", p: 123, q: "at or below the 10th percentile" }] },
      { sec: "משקל לידה נמוך והאטת גדילה תוך־רחמית", q: "מהו גורם הגדילה העיקרי של העובר לפני הלידה?", o: ["IGF-I", "הורמון גדילה (GH)", "hCG", "פרוגסטרון"], a: 0,
        e: "לפני הלידה הגדילה תלויה ב־IGF-I. אחרי הלידה היא תלויה בהורמון גדילה, שמפעיל את ייצור IGF-I.", c: [{ s: "EMB", p: 125, q: "insulinlike growth factor-I (IGF-I)" }] }
    ]
  },
  {
    id: "placenta", unit: 1, src: "EMB", draft: 1, title: "השליה: מבנה, מחזור דם ותפקידים", pages: "EMB 125–138",
    concept: {
      what: "השליה (placenta) בנויה מחלק עוברי, הכוריון הסיסי, ומחלק אימהי, הדצידואה הבסיסית. דם האם שוטף את הסיסים, ודרכם עוברים גזים, מזון, נוגדנים והורמונים.",
      why: "מיילדת בודקת את השליה אחרי הלידה, מזהה סימני אי־ספיקה, ומבינה מה עובר מהאם לעובר: נוגדנים, תרופות ונגיפים.",
      c: [{ s: "EMB", p: 127, q: "By the beginning of the fourth month, the placenta has two components" }, { s: "EMB", p: 133, q: "Main functions of the placenta are" }]
    },
    lesson: [
      { h: "הטרופובלסט בחודשים 2 עד 4", fig: "pbarrier", covers: ["Fetal Membranes and Placenta", "CHANGES IN THE TROPHOBLAST"], pts: [
        { t: "ככל שהעובר גדל, השליה משתנה. השינוי העיקרי: גידול שטח המגע בין החלק האימהי לחלק העוברי, כדי להקל על החילוף.", c: [{ s: "EMB", p: 125, q: "Foremost among these is an increase in surface area" }] },
        { t: "בתחילת החודש השני לטרופובלסט (trophoblast) סיסים משניים ושלישוניים רבים, שנותנים לו מראה קרני.", c: [{ s: "EMB", p: 125, q: "great number of secondary and tertiary villi" }, { s: "EMB", p: 126, fig: "6.7" }] },
        { t: "הסיסים מעוגנים במזודרם של הלוחית הכוריונית (chorionic plate), ומחוברים בהיקפם לדצידואה של האם דרך מעטפת הציטוטרופובלסט החיצונית.", c: [{ s: "EMB", p: 125, q: "The villi are anchored in the mesoderm of the chorionic plate" }] },
        { t: "פני הסיס עשויים סינציום (syncytium). מתחתיו שכבת ציטוטרופובלסט (cytotrophoblast), ובמרכז ליבה של מזודרם עם כלי דם.", c: [{ s: "EMB", p: 125, q: "The surface of the villi is formed by the syncytium" }] },
        { t: "הנימים בליבת הסיסים מתחברים לנימי הלוחית הכוריונית ולגבעול המחבר, וכך נוצרת מערכת כלי הדם שמחוץ לעובר.", c: [{ s: "EMB", p: 125, q: "giving rise to the extraembryonic vascular system" }] },
        { t: "בחודשים הבאים יוצאים מהגזעים סיסים קטנים רבים אל המרווחים הבין־סיסיים (intervillous spaces).", c: [{ s: "EMB", p: 125, q: "numerous small extensions sprout from existing villous stems" }] },
        { t: "מתחילת החודש הרביעי תאי הציטוטרופובלסט וחלק מתאי רקמת החיבור נעלמים. רק הסינציום ודופן האנדותל של כלי הדם מפרידים בין מחזור הדם של האם לזה של העובר.", c: [{ s: "EMB", p: 125, q: "The syncytium and endothelial wall of the blood vessels are then the only" }, { s: "EMB", p: 127, fig: "6.8" }] },
        { t: "הסינציום נעשה לעתים דק מאוד. חתיכות גדולות עם כמה גרעינים, קשרים סינציאליים (syncytial knots), ניתקות ונכנסות למחזור הדם של האם. בדרך כלל הן מתפרקות בלי תסמינים.", c: [{ s: "EMB", p: 125, q: "known as syncytial knots" }] },
        { t: "הציטוטרופובלסט נעלם קודם מהסיסים הקטנים ואחר כך מהגדולים. בסיסים הגדולים נשארים תמיד תאים, אבל הם אינם משתתפים בחילוף.", c: [{ s: "EMB", p: 125, q: "Disappearance of cytotrophoblastic cells" }] }
      ] },
      { h: "הכוריון הסיסי והדצידואה", covers: ["CHORION FRONDOSUM AND DECIDUA BASALIS"], pts: [
        { t: "בשבועות הראשונים סיסים מכסים את כל פני הכוריון (chorion).", c: [{ s: "EMB", p: 126, q: "villi cover the entire surface of the chorion" }] },
        { t: "בקוטב העוברי הסיסים ממשיכים לגדול ויוצרים את הכוריון הסיסי (chorion frondosum, \"הכוריון השיחי\").", c: [{ s: "EMB", p: 126, q: "chorion frondosum (bushy chorion)" }] },
        { t: "בקוטב הנגדי הסיסים מתנוונים. עד החודש השלישי הצד הזה חלק, ונקרא הכוריון החלק (chorion laeve).", c: [{ s: "EMB", p: 126, q: "now known as the chorion laeve, is smooth" }] },
        { t: "הדצידואה (decidua) היא השכבה התפקודית של רירית הרחם (endometrium), שנושרת בלידה.", c: [{ s: "EMB", p: 126, q: "the functional layer of the endometrium, which is shed during parturition" }] },
        { t: "הדצידואה הבסיסית (decidua basalis) נמצאת מעל הכוריון הסיסי. היא שכבה צפופה של תאים גדולים, תאי דצידואה, עשירים בשומנים ובגליקוגן. שכבה זו, הלוחית הדצידואלית (decidual plate), צמודה לכוריון.", c: [{ s: "EMB", p: 126, q: "consists of a compact layer of large cells" }] },
        { t: "הדצידואה המכסה (decidua capsularis) נמצאת מעל הקוטב הנגדי. כשהשק גדל היא נמתחת ומתנוונת.", c: [{ s: "EMB", p: 126, q: "this layer becomes stretched and degenerates" }] },
        { t: "אחר כך הכוריון החלק נוגע בדופן הרחם בצד הנגדי, בדצידואה הקירית (decidua parietalis), והשניים מתאחים. חלל הרחם נסגר.", c: [{ s: "EMB", p: 127, q: "obliterating the uterine lumen" }, { s: "EMB", p: 129, fig: "6.10" }] },
        { t: "לכן רק הכוריון הסיסי משתתף בחילוף. יחד עם הדצידואה הבסיסית הוא יוצר את השליה (placenta).", c: [{ s: "EMB", p: 127, q: "together with the decidua basalis, makes up the placenta" }] },
        { t: "גם השפיר (amnion) והכוריון מתאחים לקרום השפיר־כוריון (amniochorionic membrane), וחלל הכוריון נסגר. קרום זה נקרע בלידה (\"ירידת המים\").", c: [{ s: "EMB", p: 127, q: "amniochorionic membrane" }] }
      ] },
      { h: "מבנה השליה", covers: ["Structure of the Placenta"], pts: [
        { t: "מתחילת החודש הרביעי לשליה שני חלקים: חלק עוברי מהכוריון הסיסי, וחלק אימהי מהדצידואה הבסיסית.", c: [{ s: "EMB", p: 127, q: "a fetal portion, formed by the chorion frondosum" }] },
        { t: "בצד העוברי השליה תחומה בלוחית הכוריונית. בצד האימהי היא תחומה בדצידואה הבסיסית.", c: [{ s: "EMB", p: 127, q: "On the fetal side, the placenta is bordered by the chorionic plate" }] },
        { t: "באזור המפגש (junctional zone) תאי טרופובלסט ותאי דצידואה מתערבבים. יש בו תאי ענק ומעט חומר חוץ־תאי אמורפי. עד אז רוב תאי הציטוטרופובלסט התנוונו.", c: [{ s: "EMB", p: 129, q: "In the junctional zone, trophoblast and decidua cells intermingle" }] },
        { t: "בין הלוחית הכוריונית ללוחית הדצידואלית נמצאים המרווחים הבין־סיסיים, מלאים בדם האם. מקורם בלקונות (lacunae) שבסינציוטרופובלסט, והם מצופים בסינציום ממקור עוברי. עצי הסיסים צומחים לתוך \"אגמי הדם\" האלה.", c: [{ s: "EMB", p: 129, q: "which are filled with maternal blood" }] },
        { t: "בחודשים הרביעי והחמישי הדצידואה יוצרת מחיצות (decidual septa) שבולטות למרווחים הבין־סיסיים אך אינן מגיעות ללוחית הכוריונית.", c: [{ s: "EMB", p: 129, q: "decidua forms a number of decidual septa" }] },
        { t: "ליבת המחיצות רקמה אימהית, ופניהן מצופים סינציום. כך תמיד מפרידה שכבת סינציום בין דם האם לרקמת העובר.", c: [{ s: "EMB", p: 129, q: "at all times a syncytial layer separates" }] },
        { t: "המחיצות מחלקות את השליה למדורים, קוטילדונים (cotyledons). כיוון שהמחיצות אינן מגיעות ללוחית הכוריונית, המרווחים של הקוטילדונים השונים נשארים מחוברים.", c: [{ s: "EMB", p: 129, q: "the placenta is divided into a number of compartments, or" }] },
        { t: "השליה גדלה יחד עם הרחם. לאורך ההיריון היא מכסה כ־15% עד 30% משטח פנים הרחם.", c: [{ s: "EMB", p: 129, q: "15 to 30% of the internal surface of the uterus" }] },
        { t: "השליה מתעבה בגלל הסתעפות הסיסים הקיימים, לא בגלל חדירה נוספת לרקמת האם.", c: [{ s: "EMB", p: 129, q: "not caused by further penetration into maternal tissues" }] }
      ] },
      { h: "השליה במועד הלידה", covers: ["FULL-TERM PLACENTA"], pts: [
        { t: "במועד הלידה השליה דיסקית, בקוטר 15 עד 25 ס\"מ, בעובי כ־3 ס\"מ, ובמשקל כ־500 עד 600 גרם.", c: [{ s: "EMB", p: 130, q: "discoid with a diameter of 15 to 25 cm" }] },
        { t: "בלידה השליה נקרעת מדופן הרחם, ונפלטת כ־30 דקות אחרי לידת הילד.", c: [{ s: "EMB", p: 130, q: "approximately 30 minutes after birth of the child" }] },
        { t: "בצד האימהי רואים 15 עד 20 אזורים בולטים מעט, הקוטילדונים, מכוסים שכבה דקה של דצידואה בסיסית. החריצים ביניהם נוצרו מהמחיצות.", c: [{ s: "EMB", p: 130, q: "15 to 20 slightly bulging areas" }, { s: "EMB", p: 132, fig: "6.14" }] },
        { t: "את הצד האימהי בודקים תמיד בקפידה בלידה. לעתים קרובות קוטילדון אחד או יותר לבנבן, בגלל עודף פיברינואיד (fibrinoid) ואוטם (infarction) של אגמים בין־סיסיים.", c: [{ s: "EMB", p: 132, fig: "6.14" }] },
        { t: "הצד העוברי מכוסה כולו בלוחית הכוריונית. עורקים וורידים גדולים, כלי הכוריון, מתכנסים אל חבל הטבור. הכוריון מכוסה בשפיר.", c: [{ s: "EMB", p: 131, q: "The fetal surface of the placenta is covered entirely by the chorionic plate" }] },
        { t: "חבל הטבור מתחבר לשליה בדרך כלל לא במרכז, ולעתים אף בשוליים. לעתים רחוקות הוא מתחבר לקרומים מחוץ לשליה: חיבור קרומי (velamentous insertion).", c: [{ s: "EMB", p: 131, q: "velamentous insertion" }] }
      ] },
      { h: "מחזור הדם בשליה", fig: "pflow", covers: ["CIRCULATION OF THE PLACENTA"], pts: [
        { t: "הקוטילדונים מקבלים דם מ־80 עד 100 עורקים ספירליים (spiral arteries), שחודרים את הלוחית הדצידואלית.", c: [{ s: "EMB", p: 131, q: "80 to 100 spiral arteries" }] },
        { t: "חלל העורק הספירלי צר, ולכן לחץ הדם במרווח הבין־סיסי גבוה. הלחץ דוחף את הדם עמוק פנימה ושוטף את הסיסים בדם מחומצן.", c: [{ s: "EMB", p: 132, q: "The lumen of the spiral artery is narrow" }] },
        { t: "כשהלחץ יורד, הדם זורם חזרה מהלוחית הכוריונית אל הדצידואה, ונכנס לוורידי רירית הרחם (endometrial veins). חלק קטן עובר לקוטילדונים שכנים.", c: [{ s: "EMB", p: 132, q: "where it enters the endometrial veins" }, { s: "EMB", p: 132, fig: "6.13" }] },
        { t: "במרווחים הבין־סיסיים של שליה בוגרת כ־150 מ\"ל דם. הוא מתחלף כ־3 עד 4 פעמים בדקה.", c: [{ s: "EMB", p: 132, q: "which is replenished about 3 or 4 times per minute" }] },
        { t: "שטח הסיסים 4 עד 14 מ\"ר. החילוף מתרחש רק בסיסים שכלי הדם העובריים בהם צמודים לקרום הסינציאלי. שם יש לסינציום לעתים קרובות גבול מברשת של מיקרוווילי (microvilli), שמגדיל את שטח החילוף.", c: [{ s: "EMB", p: 133, q: "surface area of 4 to 14 m" }, { s: "EMB", p: 133, q: "brush border consisting of numerous" }] },
        { t: "קרום השליה (placental membrane) מפריד בין דם האם לדם העובר. בהתחלה יש בו 4 שכבות: אנדותל כלי העובר, רקמת החיבור בליבת הסיס, שכבת הציטוטרופובלסט והסינציום.", c: [{ s: "EMB", p: 133, q: "is initially composed of four layers" }] },
        { t: "מהחודש הרביעי הקרום מתדלדל: האנדותל נצמד לסינציום, וקצב החילוף עולה מאוד.", c: [{ s: "EMB", p: 133, q: "From the fourth month on, however, the placental membrane thins" }] },
        { t: "הקרום נקרא לפעמים מחסום השליה (placental barrier), אבל הוא אינו מחסום אמיתי. חומרים רבים עוברים בו בחופשיות.", c: [{ s: "EMB", p: 133, q: "is not a true barrier" }] },
        { t: "דם האם מופרד מדם העובר בנגזרת של הכוריון. לכן השליה של האדם היא מהסוג ההמוכוריאלי (hemochorial).", c: [{ s: "EMB", p: 133, q: "the human placenta is considered to be of the hemochorial type" }] }
      ] },
      { h: "תפקידי השליה: גזים, מזון ונוגדנים", covers: ["FUNCTION OF THE PLACENTA", "Exchange of Gases", "Exchange of Nutrients and Electrolytes", "Transmission of Maternal Antibodies"], pts: [
        { t: "שני תפקידים עיקריים: חילוף חומרי חילוף וגזים בין דם האם לדם העובר, וייצור הורמונים.", c: [{ s: "EMB", p: 133, q: "Main functions of the placenta are" }] },
        { t: "חמצן, פחמן דו־חמצני ופחמן חד־חמצני עוברים בדיפוזיה פשוטה (simple diffusion).", c: [{ s: "EMB", p: 133, q: "is accomplished by simple diffusion" }] },
        { t: "במועד הלידה העובר מוציא 20 עד 30 מ\"ל חמצן בדקה מדם האם. גם הפסקה קצרה באספקת החמצן קטלנית לעובר.", c: [{ s: "EMB", p: 133, q: "the fetus extracts 20 to 30 ml" }] },
        { t: "כמות החמצן שמגיעה לעובר תלויה בעיקר באספקה, כלומר בזרימת הדם בשליה, ולא בדיפוזיה.", c: [{ s: "EMB", p: 133, q: "primarily depends on delivery, not diffusion" }] },
        { t: "חילוף חומרי מזון ואלקטרוליטים (חומצות אמינו, חומצות שומן חופשיות, פחמימות וויטמינים) מהיר, ועולה ככל שההיריון מתקדם.", c: [{ s: "EMB", p: 133, q: "is rapid and increases as pregnancy advances" }] },
        { t: "יכולת חיסונית מתחילה להתפתח בסוף השליש הראשון. עד אז העובר מייצר את כל מרכיבי המשלים (complement).", c: [{ s: "EMB", p: 133, q: "Immunological competence begins to develop late in the first trimester" }] },
        { t: "הנוגדנים של העובר הם כמעט כולם IgG (immunoglobulin G) של האם. ההעברה מתחילה בערך בשבוע 14. כך העובר מקבל חיסון סביל (passive immunity) נגד מחלות זיהומיות.", c: [{ s: "EMB", p: 133, q: "begins to be transported from mother to fetus at approximately 14 weeks" }] },
        { t: "יילודים מתחילים לייצר IgG בעצמם, אבל רמת מבוגר מושגת רק בגיל 3 שנים.", c: [{ s: "EMB", p: 133, q: "adult levels are not attained until the age of 3 years" }] },
        { t: "בסיכום הפרק מופיע תפקיד נוסף: פירוק רעלים (detoxification) של חלק מהתרופות.", c: [{ s: "EMB", p: 146, q: "detoxification of some drugs" }] }
      ] },
      { h: "מחלה המוליטית של העובר", covers: ["Erythroblastosis Fetalis and Fetal Hydrops"], pts: [
        { t: "זוהו יותר מ־400 אנטיגנים של תאי דם אדומים. רובם אינם גורמים בעיה בהיריון, אבל חלקם מעוררים בגוף האם נוגדנים נגד תאי הדם של העובר. זו חיסון־איזו (isoimmunization).", c: [{ s: "EMB", p: 134, q: "Over 400 red blood cell antigens have been identified" }] },
        { t: "אם התגובה חזקה מספיק, הנוגדנים מפרקים את תאי הדם האדומים של העובר: מחלה המוליטית של היילוד (erythroblastosis fetalis).", c: [{ s: "EMB", p: 134, q: "hemolytic disease of the newborn" }] },
        { t: "האנמיה עלולה להיות קשה עד כדי הידרופס עוברי (fetal hydrops): בצקת ותפליטים בחללי הגוף, שמובילים למות העובר.", c: [{ s: "EMB", p: 134, q: "edema and effusions into the body cavities" }] },
        { t: "רוב המקרים הקשים נגרמים מאנטיגנים של מערכת CDE (Rhesus). אנטיגן D (Rh) המסוכן מכולם: חשיפה אחת מספיקה, והתגובה מוקדמת וחמורה יותר בכל היריון נוסף.", c: [{ s: "EMB", p: 134, q: "The D or Rh antigen is the most dangerous" }] },
        { t: "התגובה מתרחשת כשהעובר D(Rh) חיובי והאם D(Rh) שלילית. היא מתעוררת כשתאי דם של העובר נכנסים לדם האם, בדימומים קטנים על פני הסיסים או בלידה.", c: [{ s: "EMB", p: 134, q: "the fetus is D(Rh) positive and the mother is D(Rh) negative" }] },
        { t: "בדיקת בילירובין (bilirubin) במי השפיר משקפת את מידת פירוק תאי הדם.", c: [{ s: "EMB", p: 134, q: "Analysis of amniotic fluid for bilirubin" }] },
        { t: "הטיפול בעובר הוא עירויי דם בתוך הרחם או אחרי הלידה. את המחלה מונעים: מזהים נשים בסיכון בבדיקת סקר נוגדנים, ומטפלים בהן באימונוגלובולין אנטי־D (anti-D immunoglobulin).", c: [{ s: "EMB", p: 134, q: "the disease is prevented by identifying women at risk" }] },
        { t: "גם אנטיגנים של מערכת ABO מעוררים נוגדנים, אבל ההשפעה קלה בהרבה. בכ־20% מהתינוקות יש אי־התאמת ABO עם האם, ורק 5% מושפעים קלינית. אפשר לטפל בהם ביעילות אחרי הלידה.", c: [{ s: "EMB", p: 134, q: "About 20% of all infants have an ABO maternal incompatibility" }] }
      ] },
      { h: "הורמוני השליה", covers: ["Hormone Production"], pts: [
        { t: "בסוף החודש הרביעי השליה מייצרת מספיק פרוגסטרון (progesterone) כדי לשמור על ההיריון, גם אם הגופיף הצהוב (corpus luteum) הוסר או אינו מתפקד.", c: [{ s: "EMB", p: 134, q: "sufficient amounts to maintain pregnancy if the corpus luteum is removed" }] },
        { t: "ככל הנראה כל ההורמונים מיוצרים בסינציוטרופובלסט (syncytiotrophoblast).", c: [{ s: "EMB", p: 134, q: "all hormones are synthesized in the syncytial trophoblast" }] },
        { t: "השליה מייצרת גם כמויות עולות של אסטרוגנים, בעיקר אסטריול (estriol), עד שיא מעט לפני סוף ההיריון. הם מגרים את גדילת הרחם ואת התפתחות בלוטות החלב.", c: [{ s: "EMB", p: 134, q: "predominantly estriol" }] },
        { t: "בחודשיים הראשונים הסינציוטרופובלסט מייצר hCG (human chorionic gonadotropin), ששומר על הגופיף הצהוב. האם מפרישה אותו בשתן, ונוכחותו משמשת סימן להיריון.", c: [{ s: "EMB", p: 134, q: "human chorionic gonadotropin (hCG), which maintains the corpus" }] },
        { t: "סומטומאמוטרופין (somatomammotropin, בעבר placental lactogen) דומה להורמון גדילה. הוא נותן לעובר עדיפות על הסוכר בדם האם, והופך את האם לנוטה מעט לסוכרת (diabetogenic). הוא גם מקדם התפתחות השדיים לייצור חלב.", c: [{ s: "EMB", p: 134, q: "somatomammotropin (formerly placental lactogen)" }] }
      ] },
      { h: "מה עובר דרך השליה", covers: ["The Placental Barrier"], pts: [
        { t: "רוב ההורמונים של האם אינם עוברים את השליה. אלה שעוברים, כמו תירוקסין (thyroxine), עוברים לאט.", c: [{ s: "EMB", p: 135, q: "Most maternal hormones do not cross the placenta" }] },
        { t: "פרוגסטינים סינתטיים מסוימים עוברים מהר ועלולים לגרום להזכרה (masculinization) של עוברות.", c: [{ s: "EMB", p: 135, q: "may masculinize female fetuses" }] },
        { t: "מסוכן עוד יותר היה האסטרוגן הסינתטי דיאתילסטילבסטרול (DES, diethylstilbestrol), שעובר בקלות. הוא גרם לסרטן הנרתיק ולחריגות באשכים אצל מי שנחשפו אליו ברחם.", c: [{ s: "EMB", p: 135, q: "diethylstilbestrol" }] },
        { t: "נגיפים רבים עוברים את השליה בלי קושי: אדמת, CMV (cytomegalovirus), קוקסקי, אבעבועות שחורות (variola), אבעבועות רוח (varicella), חצבת ופוליו. בעובר חלקם גורמים זיהום, מות תאים ומומים.", c: [{ s: "EMB", p: 135, q: "traverse the placenta without difficulty" }] },
        { t: "רוב התרופות ותוצרי הפירוק שלהן עוברים את השליה בלי קושי, ורבות מהן פוגעות קשות בעובר. שימוש האם בהרואין ובקוקאין עלול לגרום התמכרות (habituation) של העובר.", c: [{ s: "EMB", p: 135, q: "most drugs and drug metabolites traverse the placenta" }] }
      ] },
      { h: "השליה בסוף ההיריון", covers: ["Placental Changes at the End of Pregnancy"], pts: [
        { t: "בסוף ההיריון חלים בשליה שינויים שעשויים להעיד על חילוף מופחת בין שני מחזורי הדם.", c: [{ s: "EMB", p: 137, q: "may indicate reduced exchange between the two circulations" }] },
        { t: "השינויים: עלייה ברקמה סיבית בליבת הסיס; עיבוי קרום הבסיס של נימי העובר; סגירת נימים קטנים בסיסים; ושקיעת פיברינואיד (fibrinoid) על פני הסיסים באזור המפגש ובלוחית הכוריונית.", c: [{ s: "EMB", p: 138, q: "an increase in fibrous tissue in the core of the villus" }] },
        { t: "עודף פיברינואיד גורם לעתים קרובות לאוטם (infarction) של אגם בין־סיסי, ולפעמים של קוטילדון שלם. הקוטילדון נראה אז לבנבן.", c: [{ s: "EMB", p: 138, q: "The cotyledon then assumes a whitish appearance" }] }
      ] }
    ],
    quiz: [
      { sec: "הכוריון הסיסי והדצידואה", q: "מאילו שני חלקים בנויה השליה?", o: ["הכוריון הסיסי והדצידואה הבסיסית", "הכוריון החלק והדצידואה המכסה", "השפיר והכוריון", "הדצידואה הקירית והדצידואה הבסיסית"], a: 0,
        e: "החלק העוברי הוא הכוריון הסיסי (chorion frondosum). החלק האימהי הוא הדצידואה הבסיסית.", c: [{ s: "EMB", p: 127, q: "together with the decidua basalis, makes up the placenta" }] },
      { sec: "הכוריון הסיסי והדצידואה", q: "איזה קרום נקרע בלידה (\"ירידת המים\")?", o: ["קרום השפיר־כוריון", "הדצידואה הבסיסית", "הלוחית הכוריונית", "הדצידואה המכסה"], a: 0,
        e: "השפיר והכוריון מתאחים לקרום השפיר־כוריון, וזה הקרום שנקרע בלידה.", c: [{ s: "EMB", p: 127, q: "amniochorionic membrane" }] },
      { sec: "הטרופובלסט בחודשים 2 עד 4", q: "מהחודש הרביעי, אילו שכבות מפרידות בסיסים הקטנים בין דם האם לדם העובר?", o: ["סינציום ואנדותל כלי הדם", "סינציום, ציטוטרופובלסט, רקמת חיבור ואנדותל", "ציטוטרופובלסט בלבד", "דצידואה וסינציום"], a: 0,
        e: "בהתחלה 4 שכבות. מהחודש הרביעי הציטוטרופובלסט וחלק מרקמת החיבור נעלמים, ונשארים סינציום ואנדותל.", c: [{ s: "EMB", p: 125, q: "The syncytium and endothelial wall of the blood vessels are then the only" }, { s: "EMB", p: 127, fig: "6.8" }] },
      { sec: "השליה במועד הלידה", q: "מהו משקל השליה במועד הלידה, לפי הספר?", o: ["כ־500 עד 600 גרם", "כ־200 גרם", "כ־1000 עד 1200 גרם", "כ־3000 גרם"], a: 0,
        e: "השליה במועד: קוטר 15 עד 25 ס\"מ, עובי כ־3 ס\"מ, משקל כ־500 עד 600 גרם.", c: [{ s: "EMB", p: 130, q: "discoid with a diameter of 15 to 25 cm" }] },
      { sec: "השליה במועד הלידה", q: "מהו חיבור קרומי (velamentous insertion) של חבל הטבור?", o: ["חבל הטבור מתחבר לקרומים מחוץ לשליה", "חבל הטבור מתחבר במרכז השליה", "חבל הטבור מתחבר בשולי השליה", "בחבל הטבור עורק אחד בלבד"], a: 0,
        e: "בדרך כלל החיבור לא במרכז, ולעתים בשוליים. לעתים רחוקות הוא בקרומים מחוץ לשליה: חיבור קרומי.", c: [{ s: "EMB", p: 131, q: "velamentous insertion" }] },
      { sec: "מחזור הדם בשליה", q: "כמה דם יש במרווחים הבין־סיסיים של שליה בוגרת?", o: ["כ־150 מ\"ל, מתחלף 3 עד 4 פעמים בדקה", "כ־500 מ\"ל, מתחלף פעם בדקה", "כ־50 מ\"ל, מתחלף פעם בשעה", "כ־1000 מ\"ל"], a: 0,
        e: "כ־150 מ\"ל דם אימהי, שמתחלף כ־3 עד 4 פעמים בדקה.", c: [{ s: "EMB", p: 132, q: "which is replenished about 3 or 4 times per minute" }] },
      { sec: "תפקידי השליה: גזים, מזון ונוגדנים", q: "במה תלויה בעיקר כמות החמצן שמגיעה לעובר?", o: ["בזרימת הדם בשליה (אספקה)", "בקצב הדיפוזיה", "בכמות ה־IgG", "בעובי הלוחית הכוריונית"], a: 0,
        e: "הגזים עוברים בדיפוזיה פשוטה, אבל כמות החמצן תלויה בעיקר באספקה, כלומר בזרימת הדם.", c: [{ s: "EMB", p: 133, q: "primarily depends on delivery, not diffusion" }] },
      { sec: "תפקידי השליה: גזים, מזון ונוגדנים", q: "בערך מאיזה שבוע מתחילה העברת IgG מהאם לעובר?", o: ["שבוע 14", "שבוע 4", "שבוע 30", "רק בלידה"], a: 0,
        e: "IgG של האם מתחיל לעבור בערך בשבוע 14, וכך העובר מקבל חיסון סביל.", c: [{ s: "EMB", p: 133, q: "begins to be transported from mother to fetus at approximately 14 weeks" }] },
      { sec: "מחלה המוליטית של העובר", q: "באיזה מצב מתעוררת תגובת נוגדנים נגד אנטיגן D (Rh)?", o: ["העובר D חיובי והאם D שלילית", "העובר D שלילי והאם D חיובית", "שניהם D חיוביים", "שניהם D שליליים"], a: 0,
        e: "התגובה מתרחשת כשהעובר D(Rh) חיובי והאם D(Rh) שלילית, ותאי דם של העובר נכנסים לדם האם.", c: [{ s: "EMB", p: 134, q: "the fetus is D(Rh) positive and the mother is D(Rh) negative" }] },
      { sec: "הורמוני השליה", q: "מאיזה שלב השליה מייצרת מספיק פרוגסטרון לשמירת ההיריון גם בלי הגופיף הצהוב?", o: ["סוף החודש הרביעי", "סוף השבוע השני", "החודש השמיני", "מיד אחרי ההשרשה"], a: 0,
        e: "בסוף החודש הרביעי השליה מייצרת מספיק פרוגסטרון.", c: [{ s: "EMB", p: 134, q: "sufficient amounts to maintain pregnancy if the corpus luteum is removed" }] },
      { sec: "מה עובר דרך השליה", q: "האם השליה מגינה על העובר מנגיפים ומתרופות?", o: ["לא. נגיפים רבים ורוב התרופות עוברים בלי קושי", "כן, היא חוסמת את כל הנגיפים", "היא חוסמת תרופות אבל לא נגיפים", "היא חוסמת נגיפים אבל לא תרופות"], a: 0,
        e: "הקרום אינו מחסום אמיתי. אדמת, CMV ונגיפים נוספים עוברים, וגם רוב התרופות.", c: [{ s: "EMB", p: 135, q: "traverse the placenta without difficulty" }, { s: "EMB", p: 135, q: "most drugs and drug metabolites traverse the placenta" }] }
    ]
  },
  {
    id: "amnion", unit: 1, src: "EMB", draft: 1, title: "השפיר, חבל הטבור, תאומים והלידה", pages: "EMB 135–147",
    concept: {
      what: "השפיר הוא שק מלא נוזל שבו העובר תלוי על חבל הטבור. הפרק מסביר את מבנה חבל הטבור ומי השפיר, את קרומי התאומים, ואת שלבי הלידה.",
      why: "מיילדת מעריכה את כמות מי השפיר, בודקת את חבל הטבור, מזהה סוג קרומים בתאומים, ומלווה את שלושת שלבי הלידה.",
      c: [{ s: "EMB", p: 146, q: "The amnion is a large sac containing amniotic fluid" }, { s: "EMB", p: 144, q: "Labor itself is divided into three stages" }]
    },
    lesson: [
      { h: "השפיר וחבל הטבור", fig: "cord", covers: ["Amnion and Umbilical Cord"], pts: [
        { t: "קו ההחזרה הסגלגל בין השפיר (amnion) לאקטודרם של העובר הוא טבעת הטבור הראשונית (primitive umbilical ring).", c: [{ s: "EMB", p: 135, q: "is the primitive umbilical ring" }] },
        { t: "בשבוע החמישי להתפתחות עוברים בטבעת: הגבעול המחבר (connecting stalk) עם האלנטואיס (allantois) וכלי הטבור, שני עורקים ווריד אחד; גבעול החלמון (vitelline duct) עם כלי החלמון; והתעלה שמחברת את החלל שבתוך העובר לחלל שמחוצה לו.", c: [{ s: "EMB", p: 135, q: "consisting of two arteries and one vein" }, { s: "EMB", p: 136, fig: "6.15" }] },
        { t: "חלל השפיר גדל מהר על חשבון חלל הכוריון. השפיר עוטף את הגבעול המחבר ואת גבעול החלמון, וכך נוצר חבל הטבור הראשוני (primitive umbilical cord).", c: [{ s: "EMB", p: 135, q: "giving rise to the primitive umbilical cord" }] },
        { t: "בסוף החודש השלישי השפיר נוגע בכוריון, וחלל הכוריון נסגר. שק החלמון (yolk sac) מתכווץ בדרך כלל ונעלם בהדרגה.", c: [{ s: "EMB", p: 135, q: "The yolk sac then usually shrinks" }] },
        { t: "חלל הבטן קטן זמנית מדי ללולאות המעי, וחלקן נדחקות לחבל הטבור. זה בקע טבורי פיזיולוגי (physiological umbilical hernia). בערך בסוף החודש השלישי הן חוזרות לגוף.", c: [{ s: "EMB", p: 136, q: "umbilical hernia" }] },
        { t: "כשהאלנטואיס, צינור החלמון וכלי החלמון נסגרים, נשארים בחבל רק כלי הטבור, מוקפים ג'לי וורטון (Wharton's jelly). הרקמה עשירה בפרוטאוגליקנים ומגינה על כלי הדם.", c: [{ s: "EMB", p: 136, q: "jelly of Wharton" }] },
        { t: "דופן העורקים שרירית ועשירה בסיבים אלסטיים. היא תורמת להתכווצות מהירה של כלי הטבור אחרי קשירת החבל.", c: [{ s: "EMB", p: 136, q: "after the cord is tied off" }] }
      ] },
      { h: "מומים בחבל הטבור ופסי שפיר", covers: ["Umbilical Cord Abnormalities", "Amniotic Bands"], pts: [
        { t: "בלידה קוטר חבל הטבור כ־2 ס\"מ ואורכו 50 עד 60 ס\"מ. הוא מפותל, ולכן נוצרים קשרים מדומים (false knots).", c: [{ s: "EMB", p: 136, q: "approximately 2 cm in diameter and 50 to 60 cm" }] },
        { t: "חבל ארוך מאוד עלול להיכרך סביב צוואר העובר, בדרך כלל בלי סיכון מוגבר. חבל קצר עלול להקשות בלידה, כי הוא מושך את השליה ממקום חיבורה ברחם.", c: [{ s: "EMB", p: 137, q: "usually without increased risk" }] },
        { t: "בחבל תקין שני עורקים ווריד אחד. ב־1 מכל 200 יילודים יש עורק אחד בלבד, ולהם סיכוי של כ־20% למומי לב וכלי דם.", c: [{ s: "EMB", p: 137, q: "only one artery is present" }] },
        { t: "העורק החסר לא נוצר (agenesis) או התנוון מוקדם.", c: [{ s: "EMB", p: 137, q: "either fails to form (agenesis)" }] },
        { t: "קרעים בשפיר יוצרים לעתים פסי שפיר (amniotic bands) שנכרכים סביב חלקי העובר, בעיקר גפיים ואצבעות. התוצאה: קטיעות, טבעות היצרות ומומים נוספים, כולל עיוותי גולגולת ופנים.", c: [{ s: "EMB", p: 137, q: "amniotic bands that may encircle" }, { s: "EMB", p: 137, fig: "6.16" }] },
        { t: "מקור הפסים הוא ככל הנראה זיהום או פגיעה רעילה בעובר, בקרומים או בשניהם. הפסים נוצרים מהשפיר כמו רקמת צלקת, ומהדקים את איברי העובר.", c: [{ s: "EMB", p: 137, q: "Origin of the bands is probably from infection" }] }
      ] },
      { h: "מי השפיר", fig: "fluid", covers: ["Amniotic Fluid"], pts: [
        { t: "חלל השפיר מלא בנוזל צלול ומימי. חלקו מיוצר בתאי השפיר, אבל מקורו העיקרי בדם האם.", c: [{ s: "EMB", p: 138, q: "derived primarily from maternal blood" }] },
        { t: "הכמות עולה מכ־30 מ\"ל בשבוע 10 להיריון ל־450 מ\"ל בשבוע 20 ול־800 עד 1000 מ\"ל בשבוע 37. הספר כותב \"weeks of gestation\" ואינו מפרט מאיזה מועד נספר.", c: [{ s: "EMB", p: 138, q: "approximately 30 ml at 10 weeks of gestation" }] },
        { t: "הנוזל משמש כרית מגן. הוא בולם זעזועים, מונע הידבקות העובר לשפיר, ומאפשר תנועות עובר.", c: [{ s: "EMB", p: 138, q: "absorbs jolts" }] },
        { t: "נפח מי השפיר מתחלף כל 3 שעות.", c: [{ s: "EMB", p: 138, q: "replaced every 3 hours" }] },
        { t: "מתחילת החודש החמישי העובר בולע מי שפיר, כ־400 מ\"ל ביום, כמחצית מהכמות.", c: [{ s: "EMB", p: 138, q: "it drinks about" }] },
        { t: "בחודש החמישי העובר מוסיף שתן למי השפיר מדי יום. השתן הוא בעיקר מים, כי השליה מפנה את הפסולת.", c: [{ s: "EMB", p: 138, q: "this urine is mostly water" }] },
        { t: "בלידה קרום השפיר־כוריון יוצר טריז הידרוסטטי (hydrostatic wedge) שעוזר לפתוח את תעלת צוואר הרחם.", c: [{ s: "EMB", p: 138, q: "hydrostatic wedge" }] },
        { t: "ריבוי מי שפיר (hydramnios, polyhydramnios): 1500 עד 2000 מ\"ל. מיעוט מי שפיר (oligohydramnios): פחות מ־400 מ\"ל. שני המצבים קשורים לעלייה בשכיחות מומים מולדים.", c: [{ s: "EMB", p: 138, q: "oligohydramnios refers to a decreased" }] },
        { t: "סיבות לריבוי מי שפיר: ללא סיבה ידועה (idiopathic, 35%), סוכרת אימהית (25%), ומומים שמונעים בליעה: מומי מערכת העצבים (למשל אננצפליה, anencephaly) ומומי מערכת העיכול (למשל אטרזיה של הוושט, esophageal atresia).", c: [{ s: "EMB", p: 138, q: "Primary causes of hydramnios include" }] },
        { t: "מיעוט מי שפיר נדיר, ועשוי לנבוע מהיעדר כליות (renal agenesis).", c: [{ s: "EMB", p: 138, q: "may result from renal agenesis" }] },
        { t: "קרע מוקדם של השפיר (premature rupture of the amnion) הוא הסיבה השכיחה ביותר ללידה מוקדמת, ומתרחש ב־10% מההריונות. מיעוט מי שפיר אחרי קרע עלול לגרום לכף רגל קלובה (clubfoot) ולתת־פיתוח של הריאות (lung hypoplasia). הסיבות לקרע לרוב אינן ידועות; לפעמים יש תפקיד לחבלה.", c: [{ s: "EMB", p: 138, q: "the most common cause of preterm" }] }
      ] },
      { h: "תאומים דו־ביציים", fig: "twins", covers: ["Fetal Membranes in Twins", "DIZYGOTIC TWINS"], pts: [
        { t: "סידור הקרומים בתאומים משתנה לפי סוג התאומים, ובתאומים זהים גם לפי מועד ההיפרדות.", c: [{ s: "EMB", p: 139, q: "depending on the type of twins and on the time of separation" }] },
        { t: "כשני שלישים מהתאומים הם דו־ביציים (dizygotic), \"תאומים אחים\" (fraternal). שכיחותם 7 עד 11 ל־1000 לידות, ועולה עם גיל האם.", c: [{ s: "EMB", p: 139, q: "Approximately two-thirds of twins are dizygotic" }] },
        { t: "הם נוצרים משחרור בו־זמני של שתי ביציות והפריה בשני תאי זרע שונים. הדמיון ביניהם אינו גדול מזה של אחים אחרים, והם יכולים להיות מאותו מין או ממין שונה.", c: [{ s: "EMB", p: 139, q: "simultaneous shedding of two oocytes" }] },
        { t: "כל זיגוטה משתרשת לחוד. בדרך כלל לכל אחד שליה, שפיר ושק כוריון משלו.", c: [{ s: "EMB", p: 139, q: "usually each develops its own placenta, amnion, and chorionic sac" }] },
        { t: "לפעמים שתי השליות קרובות כל כך שהן מתאחות. גם דפנות שקי הכוריון יכולות להתאחות.", c: [{ s: "EMB", p: 139, q: "the two placentas are so close together that they fuse" }, { s: "EMB", p: 140, fig: "6.17" }] },
        { t: "לעתים לכל תאום דו־ביצי שני סוגי תאי דם אדומים (erythrocyte mosaicism). זה מעיד שהשליות התאחו כך שתאי דם עברו ביניהן.", c: [{ s: "EMB", p: 139, q: "erythrocyte mosaicism" }] }
      ] },
      { h: "תאומים חד־ביציים", covers: ["MONOZYGOTIC TWINS"], pts: [
        { t: "תאומים חד־ביציים (monozygotic), \"זהים\", מתפתחים מביצית מופרית אחת. שכיחותם 3 עד 4 ל־1000. הם נוצרים מהתפצלות הזיגוטה בשלבים שונים.", c: [{ s: "EMB", p: 139, q: "The rate for monozygotic twins is 3 to 4 per" }] },
        { t: "ההיפרדות המוקדמת ביותר כנראה בשלב שני התאים. כל בלסטוציסט משתרש לחוד, ולכל עובר שליה ושק כוריון משלו.", c: [{ s: "EMB", p: 139, q: "The earliest separation is believed to occur at the two-cell stage" }] },
        { t: "סידור הקרומים כאן דומה לזה של תאומים דו־ביציים. מזהים אותם כזוג חד־ביצי לפי דמיון רב בסוגי דם, טביעות אצבע, מין ומראה (צבע עיניים ושיער).", c: [{ s: "EMB", p: 139, q: "strong resemblance in blood groups" }] },
        { t: "בדרך כלל ההתפצלות בשלב הבלסטוציסט המוקדם: מסת התאים הפנימית מתחלקת לשתי קבוצות באותו חלל. לעוברים שליה משותפת וחלל כוריון משותף, אבל חללי שפיר נפרדים.", c: [{ s: "EMB", p: 139, q: "Splitting of the zygote usually occurs at the early blastocyst stage" }, { s: "EMB", p: 141, fig: "6.18" }] },
        { t: "לעתים רחוקות ההיפרדות בשלב הדיסקה הדו־שכבתית, מעט לפני הופעת הפס הראשוני. אז לתאומים שליה אחת, ושק כוריון ושק שפיר משותפים.", c: [{ s: "EMB", p: 139, q: "In rare cases the separation occurs at the bilaminar germ disc stage" }] },
        { t: "למרות השליה המשותפת, אספקת הדם בדרך כלל מאוזנת.", c: [{ s: "EMB", p: 139, q: "blood supply is usually well" }] },
        { t: "שלישיות נדירות (כ־1 ל־7600 הריונות), וריבוי גדול יותר נדיר עוד יותר. בשנים האחרונות לידות מרובות שכיחות יותר אצל נשים שקיבלו גונדוטרופינים (תרופות פוריות) בגלל כשל ביוץ.", c: [{ s: "EMB", p: 139, q: "triplets are rare" }] }
      ] },
      { h: "סיבוכים בהיריון תאומים", covers: ["Twin Defects"], pts: [
        { t: "בהיריון תאומים שיעור גבוה של תמותה ותחלואה סב־לידתיות (perinatal), ונטייה ללידה מוקדמת. כ־12% מהפגים הם תאומים, ותאומים בדרך כלל קטנים בלידה.", c: [{ s: "EMB", p: 142, q: "Approximately 12% of prema" }] },
        { t: "כ־10% עד 20% מתינוקות של היריון תאומים מתים, לעומת 2% בלבד בהיריון יחיד.", c: [{ s: "EMB", p: 142, q: "compared with only 2% of infants from single" }] },
        { t: "תאומים נוצרים יותר משהם נולדים. לפי מחקרים מסוימים, רק 29% מהנשים ההרות לתאומים יולדות שני תינוקות.", c: [{ s: "EMB", p: 142, q: "only 29% of women pregnant with twins" }] },
        { t: "תאום נעלם (vanishing twin): מות אחד העוברים בשליש הראשון או בתחילת השני. הוא נספג, או הופך לעובר מיובש ושטוח (fetus papyraceus).", c: [{ s: "EMB", p: 142, q: "vanishing twin" }, { s: "EMB", p: 142, fig: "6.19" }] },
        { t: "תסמונת העברת דם בין תאומים (twin transfusion syndrome) מופיעה ב־5% עד 15% מההריונות החד־ביציים החד־כוריוניים. החיבורים בין כלי הדם בשליה אינם מאוזנים, ותאום אחד מקבל את רוב הדם. תאום אחד גדול מהשני.", c: [{ s: "EMB", p: 142, q: "twin transfusion syndrome" }, { s: "EMB", p: 143, q: "one twin receives most of the blood" }] },
        { t: "הפרוגנוזה גרועה: שני התאומים מתים ב־60% עד 100% מהמקרים.", c: [{ s: "EMB", p: 143, q: "60 to 100% of cases" }] },
        { t: "התפצלות חלקית של הקשר והפס הראשוני בשלב מאוחר יוצרת תאומים מחוברים (conjoined twins). הם מסווגים לפי מקום החיבור: בחזה (thoracopagus), בעכוז (pygopagus) ובראש (craniopagus). לפעמים החיבור הוא רק גשר עור או גשר כבד.", c: [{ s: "EMB", p: 143, q: "conjoined (Siamese) twins" }, { s: "EMB", p: 145, fig: "6.22" }] },
        { t: "סוג התאומים תלוי במועד ובהיקף החריגות בקשר ובפס. גם ביטוי שגוי של גנים כמו Goosecoid עלול לגרום לתאומים מחוברים. אפשר להפריד אותם רק אם אין להם איברים חיוניים משותפים.", c: [{ s: "EMB", p: 143, q: "Goosecoid" }, { s: "EMB", p: 144, fig: "6.21" }] },
        { t: "רבים מהתאומים המחוברים שרדו. הזוג המפורסם, צ'אנג ואנג (Chang and Eng), היו מחוברים בבטן, הופיעו בתערוכות במאה ה־19, והקימו משפחות.", c: [{ s: "EMB", p: 143, q: "Chang and Eng" }] }
      ] },
      { h: "הלידה", fig: "labor", covers: ["Parturition (Birth)"], pts: [
        { t: "ב־34 עד 38 השבועות הראשונים של ההיריון שריר הרחם (myometrium) אינו מגיב לאותות הלידה (parturition).", c: [{ s: "EMB", p: 144, q: "the uterine myometrium does not respond to signals for parturition" }] },
        { t: "ב־2 עד 4 השבועות האחרונים הרקמה עוברת שלב מעבר לקראת הלידה. בסופו שריר הרחם מתעבה בחלק העליון, והחלק התחתון וצוואר הרחם מתרככים ומתדלדלים.", c: [{ s: "EMB", p: 144, q: "softening and thinning of the lower region" }] },
        { t: "הלידה מחולקת לשלושה שלבים: 1. מחיקה (effacement: הידלדלות והתקצרות) ופתיחה (dilatation) של צוואר הרחם, עד פתיחה מלאה. 2. לידת העובר. 3. לידת השליה והקרומים.", c: [{ s: "EMB", p: 144, q: "Labor itself is divided into three stages" }] },
        { t: "שלב 1: צירי הרחם דוחפים את שק השפיר לתעלת הצוואר כמו טריז. אם הקרומים נקרעו, הלחץ מגיע מהחלק המציג של העובר, בדרך כלל הראש.", c: [{ s: "EMB", p: 144, q: "force the amniotic sac against the cervical canal like a wedge" }] },
        { t: "שלב 2: הצירים עוזרים, אבל הכוח החשוב ביותר הוא עליית הלחץ התוך־בטני מכיווץ שרירי הבטן.", c: [{ s: "EMB", p: 144, q: "the most important force is provided by increased intra-abdominal pressure" }] },
        { t: "שלב 3: נדרשים צירי רחם, ועליית הלחץ התוך־בטני עוזרת.", c: [{ s: "EMB", p: 144, q: "Stage 3 requires uterine contractions" }] },
        { t: "כשהרחם מתכווץ, החלק העליון נסוג והחלל קטן, והחלק התחתון מתרחב. כך הכוח מקבל כיוון.", c: [{ s: "EMB", p: 144, q: "thereby producing direction to the" }] },
        { t: "בהתחלה הצירים בהפרש של כ־10 דקות. בשלב השני הם עשויים להופיע בהפרש של פחות מדקה ולהימשך 30 עד 90 שניות.", c: [{ s: "EMB", p: 144, q: "Contractions usually begin about 10 minutes apart" }] },
        { t: "חשוב שהצירים יבואו בגלים: כוחם מספיק כדי לפגוע בזרימת הדם מהרחם לשליה ולעובר.", c: [{ s: "EMB", p: 144, q: "Their occurrence in pulses is essential to fetal survival" }] }
      ] },
      { h: "לידה מוקדמת", covers: ["Preterm Birth"], pts: [
        { t: "הגורמים שמתחילים את הלידה אינם ידועים. ייתכן שזו \"נסיגה משמירת ההיריון\" (גורמים תומכים, כמו הורמונים, נסוגים), או השראה פעילה בגורמים שמגרים את הרחם. כנראה שניהם מעורבים.", c: [{ s: "EMB", p: 144, q: "Factors initiating labor are not known" }, { s: "EMB", p: 145, q: "Probably, components of both phenomena are involved" }] },
        { t: "חוסר הידע על הגורמים האלה הגביל את ההתקדמות במניעת לידה מוקדמת.", c: [{ s: "EMB", p: 145, q: "has restricted progress in preventing preterm birth" }] },
        { t: "הספר מגדיר לידה מוקדמת (preterm birth) כלידה לפני שבוע 34. בארצות הברית היא הסיבה השנייה בשכיחותה לתמותת תינוקות, ותורמת הרבה לתחלואה.", c: [{ s: "EMB", p: 145, q: "delivery before 34 weeks" }] },
        { t: "הסיבות: קרע מוקדם של הקרומים, התחלה מוקדמת של צירים, או סיבוכי היריון שמחייבים ילוד מוקדם.", c: [{ s: "EMB", p: 146, q: "rupture of the membranes, premature onset of labor" }] },
        { t: "גורמי סיכון: יתר לחץ דם וסוכרת אצל האם, היפרדות שליה (abruptio placenta), וזיהומים אימהיים, כולל וגינוזיס חיידקי (bacterial vaginosis).", c: [{ s: "EMB", p: 146, q: "Maternal hypertension and diabetes" }] }
      ] },
      { h: "סיכום פרק 6 ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "קרומי תאומים בקיצור: תאומים דו־ביציים: שני שקי שפיר, שני כוריונים ושתי שליות, שלפעמים מתאחות. חד־ביציים: בדרך כלל שני שקי שפיר, כוריון אחד ושליה אחת. מחוברים: שפיר אחד, כוריון אחד ושליה אחת.", c: [{ s: "EMB", p: 147, q: "Monozygotic twins usually have two amnions, one chorion, and one placenta" }] },
        { t: "חבל הטבור, מוקף השפיר, מכיל שני עורקי טבור, וריד טבור אחד וג'לי וורטון.", c: [{ s: "EMB", p: 147, q: "two umbili" }] },
        { t: "ההכנה ללידה מתחילה בדרך כלל בין שבוע 34 ל־38.", c: [{ s: "EMB", p: 147, q: "preparation for labor usually begins between 34 and 38 weeks" }] },
        { t: "שאלה לתרגול 1: באולטרסאונד בחודש 7 להיריון יש יותר מדי נוזל בחלל השפיר. איך נקרא המצב, ומה סיבותיו?", c: [{ s: "EMB", p: 147, q: "too much space" }] },
        { t: "שאלה לתרגול 2: אישה נחשפה לטולואן (toluene) בעבודה בשבוע השלישי, ואומרת שהשליה מגינה על התינוק כמחסום. האם היא צודקת?", c: [{ s: "EMB", p: 147, q: "exposed to toluene in the workplace" }] },
        { t: "התשובות אינן בעותק הספר שבידינו. רמזים מהפרק: ריבוי מי שפיר וסיבותיו בעמוד 138; ומה עובר דרך השליה בעמוד 135.", c: [{ s: "EMB", p: 138, q: "Primary causes of hydramnios include" }, { s: "EMB", p: 135, q: "most drugs and drug metabolites traverse the placenta" }] }
      ] }
    ],
    quiz: [
      { sec: "השפיר וחבל הטבור", q: "אילו כלי דם יש בחבל טבור תקין?", o: ["שני עורקים ווריד אחד", "עורק אחד ושני ורידים", "שני עורקים ושני ורידים", "עורק אחד ווריד אחד"], a: 0,
        e: "שני עורקי טבור ווריד טבור אחד, מוקפים ג'לי וורטון.", c: [{ s: "EMB", p: 135, q: "consisting of two arteries and one vein" }, { s: "EMB", p: 147, q: "two umbili" }] },
      { sec: "השפיר וחבל הטבור", q: "מה תפקיד ג'לי וורטון?", o: ["שכבת הגנה לכלי הטבור", "ייצור מי שפיר", "חילוף גזים", "ייצור תאי דם"], a: 0,
        e: "ג'לי וורטון עשיר בפרוטאוגליקנים ומגן על כלי הדם בחבל.", c: [{ s: "EMB", p: 136, q: "jelly of Wharton" }] },
      { sec: "מומים בחבל הטבור ופסי שפיר", q: "בחבל הטבור של יילוד יש עורק אחד בלבד. מה הסיכון לפי הספר?", o: ["כ־20% למומי לב וכלי דם", "אין סיכון נוסף", "כ־90% למומי לב", "סיכון למיעוט מי שפיר בלבד"], a: 0,
        e: "ב־1 מכל 200 יילודים יש עורק אחד, ולהם סיכוי של כ־20% למומי לב וכלי דם.", c: [{ s: "EMB", p: 137, q: "only one artery is present" }] },
      { sec: "מי השפיר", q: "מהי ההגדרה של מיעוט מי שפיר (oligohydramnios) בספר?", o: ["פחות מ־400 מ\"ל", "פחות מ־1500 מ\"ל", "פחות מ־30 מ\"ל", "פחות מ־800 מ\"ל"], a: 0,
        e: "מיעוט: פחות מ־400 מ\"ל. ריבוי: 1500 עד 2000 מ\"ל.", c: [{ s: "EMB", p: 138, q: "oligohydramnios refers to a decreased" }] },
      { sec: "מי השפיר", q: "איזה מום עלול לגרום לריבוי מי שפיר?", o: ["אטרזיה של הוושט", "היעדר כליות", "עורק טבור יחיד", "פסי שפיר"], a: 0,
        e: "מומים שמונעים מהעובר לבלוע (אננצפליה, אטרזיה של הוושט) גורמים לריבוי. היעדר כליות קשור למיעוט.", c: [{ s: "EMB", p: 138, q: "Primary causes of hydramnios include" }, { s: "EMB", p: 138, q: "may result from renal agenesis" }] },
      { sec: "מי השפיר", q: "מהי הסיבה השכיחה ביותר ללידה מוקדמת לפי הספר?", o: ["קרע מוקדם של השפיר", "ריבוי מי שפיר", "עורק טבור יחיד", "שליה גדולה"], a: 0,
        e: "קרע מוקדם של השפיר הוא הסיבה השכיחה ביותר, ומתרחש ב־10% מההריונות.", c: [{ s: "EMB", p: 138, q: "the most common cause of preterm" }] },
      { sec: "תאומים חד־ביציים", q: "הזיגוטה מתפצלת בשלב הבלסטוציסט המוקדם. אילו קרומים יהיו לתאומים?", o: ["שליה וכוריון משותפים, שני שקי שפיר", "שתי שליות, שני כוריונים ושני שקי שפיר", "שליה, כוריון ושפיר משותפים", "שתי שליות וכוריון משותף"], a: 0,
        e: "בהתפצלות מסת התאים הפנימית יש שליה וחלל כוריון משותפים, וחללי שפיר נפרדים.", c: [{ s: "EMB", p: 139, q: "Splitting of the zygote usually occurs at the early blastocyst stage" }] },
      { sec: "תאומים דו־ביציים", q: "איזה חלק מהתאומים הם דו־ביציים?", o: ["כשני שלישים", "כשליש", "כמחצית", "כעשירית"], a: 0,
        e: "כשני שלישים מהתאומים הם דו־ביציים, ושכיחותם עולה עם גיל האם.", c: [{ s: "EMB", p: 139, q: "Approximately two-thirds of twins are dizygotic" }] },
      { sec: "סיבוכים בהיריון תאומים", q: "באילו הריונות מופיעה תסמונת העברת דם בין תאומים?", o: ["הריונות חד־ביציים חד־כוריוניים", "הריונות דו־ביציים עם שליות נפרדות", "בכל היריון תאומים באותה מידה", "רק בשלישיות"], a: 0,
        e: "היא מופיעה ב־5% עד 15% מההריונות החד־ביציים החד־כוריוניים, בגלל חיבורי כלי דם לא מאוזנים בשליה.", c: [{ s: "EMB", p: 142, q: "twin transfusion syndrome" }] },
      { sec: "הלידה", q: "מהו הכוח החשוב ביותר בשלב השני של הלידה?", o: ["לחץ תוך־בטני מכיווץ שרירי הבטן", "צירי הרחם בלבד", "הטריז ההידרוסטטי של שק השפיר", "כובד העובר"], a: 0,
        e: "הצירים עוזרים, אבל הכוח החשוב ביותר בשלב השני הוא הלחץ התוך־בטני.", c: [{ s: "EMB", p: 144, q: "the most important force is provided by increased intra-abdominal pressure" }] },
      { sec: "הלידה", q: "מה קורה בשלב השלישי של הלידה?", o: ["לידת השליה והקרומים", "פתיחת צוואר הרחם", "לידת העובר", "קרע הקרומים"], a: 0,
        e: "שלב 1: מחיקה ופתיחה. שלב 2: לידת העובר. שלב 3: לידת השליה והקרומים.", c: [{ s: "EMB", p: 144, q: "Labor itself is divided into three stages" }] }
    ]
  },
  {
    id: "terato", unit: 1, src: "EMB", draft: 1, title: "מומים מולדים וטרטוגנים", pages: "EMB 149–160",
    concept: {
      what: "מומים מולדים הם הפרעות מבניות, התנהגותיות, תפקודיות ומטבוליות שקיימות בלידה. חלקם נגרמים מגורמים סביבתיים, טרטוגנים: זיהומים, קרינה, תרופות, הורמונים ומחלות של האם.",
      why: "מיילדת מייעצת לפני היריון ובמהלכו: חומצה פולית, הימנעות מאלכוהול ומתרופות מסוכנות, איזון סוכרת וטיפול בחום. רוב המניעה חייבת להתחיל לפני ההתעברות.",
      c: [{ s: "EMB", p: 149, q: "are synonymous terms used to" }, { s: "EMB", p: 160, q: "A common denominator for all prevention strategies" }]
    },
    lesson: [
      { h: "מהם מומים מולדים ומה גורם להם", fig: "dcauses", covers: ["Birth Defects and Prenatal Diagnosis", "Birth Defects"], pts: [
        { t: "מום מולד (birth defect), congenital malformation ו־congenital anomaly הם מונחים נרדפים: הפרעות מבניות, התנהגותיות, תפקודיות ומטבוליות שקיימות בלידה. המדע שחוקר אותן הוא טרטולוגיה (teratology).", c: [{ s: "EMB", p: 149, q: "are synonymous terms used to" }] },
        { t: "מומים מבניים גדולים מופיעים ב־2% עד 3% מהיילודים החיים. עוד 2% עד 3% מתגלים עד גיל 5. בסך הכול 4% עד 6%.", c: [{ s: "EMB", p: 149, q: "for a total of 4 to 6%" }] },
        { t: "מומים מולדים הם הסיבה המובילה לתמותת תינוקות, כ־21% ממקרי המוות. הם גם גורם מרכזי לנכות. שיעורי התמותה מהם זהים בכל הקבוצות האתניות שהספר בדק.", c: [{ s: "EMB", p: 149, q: "accounting for approximately 21% of infant deaths" }, { s: "EMB", p: 149, q: "They are also nondiscrimina" }] },
        { t: "הגורמים: לא ידוע ב־40% עד 60%; גנטי (כרומוזומים וגנים) כ־15%; סביבתי כ־10%; שילוב גנטי וסביבתי (multifactorial inheritance) 20% עד 25%; תאומות 0.5% עד 1%.", c: [{ s: "EMB", p: 149, q: "In 40 to 60% of persons with birth defects, the cause is unknown" }] },
        { t: "מומים קטנים (minor anomalies) מופיעים בכ־15% מהיילודים, למשל אוזניים קטנות (microtia), כתמי פיגמנט וסדקי עפעפיים קצרים. הם עצמם אינם מזיקים לבריאות.", c: [{ s: "EMB", p: 149, q: "Minor anomalies occur in approximately 15% of newborns" }] },
        { t: "מומים קטנים הם רמז למום גדול: עם מום קטן אחד הסיכוי למום גדול 3%, עם שניים 10%, ועם שלושה או יותר 20%.", c: [{ s: "EMB", p: 150, q: "those with two minor anomalies have a 10% chance" }] },
        { t: "מומים באוזניים קלים לזיהוי, ומופיעים כמעט בכל הילדים עם תסמונות של מומים.", c: [{ s: "EMB", p: 150, q: "ear anomalies are easily recognizable indicators" }] }
      ] },
      { h: "סוגי מומים", fig: "dtypes", covers: ["TYPES OF ABNORMALITIES"], pts: [
        { t: "מום התפתחותי (malformation) נוצר בזמן היווצרות המבנה, למשל ביצירת האיברים. התוצאה: היעדר מלא או חלקי של מבנה, או שינוי בצורתו. רוב המומים האלה מקורם בשבועות 3 עד 8.", c: [{ s: "EMB", p: 150, q: "Malformations occur during formation of structures" }] },
        { t: "שיבוש (disruption) הוא שינוי צורה של מבנה שכבר נוצר, בגלל תהליך הורס. דוגמאות: אירוע בכלי דם שגורם לאטרזיה של המעי, ומומים מפסי שפיר.", c: [{ s: "EMB", p: 150, q: "Disruptions result in morphological alterations" }] },
        { t: "עיוות (deformation) נגרם מכוחות מכניים שמעצבים חלק מהעובר לאורך זמן. למשל כף רגל קלובה (clubfoot) מלחץ בחלל השפיר. עיוותים פוגעים לרוב במערכת השלד והשרירים, ולעתים חולפים אחרי הלידה.", c: [{ s: "EMB", p: 150, q: "Deformations are due to mechanical forces" }] },
        { t: "תסמונת (syndrome): קבוצת מומים עם סיבה משותפת ידועה. המונח מציין שנקבעה אבחנה ושסיכון החזרה ידוע.", c: [{ s: "EMB", p: 150, q: "A syndrome is a group of anomalies occurring together" }] },
        { t: "אסוציאציה (association): שני מומים או יותר שמופיעים יחד יותר מהמקרה, בלי סיבה ידועה. דוגמאות: CHARGE ו־VACTERL. זו אינה אבחנה, אבל זיהוי רכיב אחד מוביל לחיפוש האחרים.", c: [{ s: "EMB", p: 150, q: "association is the nonrandom" }] }
      ] },
      { h: "עקרונות הטרטולוגיה", fig: "dwindow", covers: ["ENVIRONMENTAL FACTORS", "Principles of Teratology"], pts: [
        { t: "עד תחילת שנות ה־40 חשבו שמומים מולדים נגרמים בעיקר מתורשה. גרג (Gregg) גילה שאדמת (German measles) של האם בתחילת ההיריון גורמת למומים, וכך התברר שגם גורמים סביבתיים גורמים למומים.", c: [{ s: "EMB", p: 150, q: "With the discovery by Gregg that German measles" }] },
        { t: "ב־1961 קשר לנץ (Lenz) מומי גפיים לתרופת ההרגעה תלידומיד (thalidomide). התברר שתרופות עוברות את השליה וגורמות למומים. מאז זוהו טרטוגנים (teratogens) רבים, גורמים שגורמים למומים.", c: [{ s: "EMB", p: 150, q: "In 1961 observations by Lenz" }, { s: "EMB", p: 152, tab: "7.1" }] },
        { t: "עיקרון 1: הרגישות תלויה בגנוטיפ של העובר ובאינטראקציה שלו עם הסביבה. גם הגנום של האם חשוב, למשל לפירוק תרופות ולעמידות לזיהום.", c: [{ s: "EMB", p: 151, q: "Susceptibility to teratogenesis depends on the genotype" }] },
        { t: "עיקרון 2: הרגישות משתנה לפי שלב ההתפתחות בזמן החשיפה. התקופה הרגישה ביותר: שבועות 3 עד 8, תקופת העובר (embryogenesis). הספר כותב \"weeks of gestation\"; כמו בפרק 4, הכוונה כנראה לשבועות התפתחות.", c: [{ s: "EMB", p: 151, q: "The most sensitive period for inducing birth defects" }] },
        { t: "לכל מערכת איברים שלב רגיש אחד או יותר. למשל חך שסוע (cleft palate) אפשר לגרום בשלב הבלסטוציסט (יום 6), בגסטרולציה (יום 14), בניצן הגפה המוקדם (שבוע 5) או ביצירת מדפי החך (שבוע 7).", c: [{ s: "EMB", p: 151, q: "cleft palate can be induced at the blastocyst stage" }, { s: "EMB", p: 153, q: "when the palatal shelves are forming" }] },
        { t: "רוב המומים נוצרים בתקופת העובר, אבל אפשר לגרום מומים גם לפניה ואחריה. אין שלב התפתחות בטוח לגמרי.", c: [{ s: "EMB", p: 153, q: "no stage of development" }] },
        { t: "עיקרון 3: ביטוי ההתפתחות החריגה תלוי במינון ובמשך החשיפה.", c: [{ s: "EMB", p: 153, q: "depend on dose and duration" }] },
        { t: "עיקרון 4: טרטוגנים פועלים במנגנונים מסוימים (mechanisms) על תאים ורקמות ומתחילים התפתחות חריגה (pathogenesis): מות תאים, ירידה בחלוקה ועוד.", c: [{ s: "EMB", p: 153, q: "Teratogens act in specific ways (mechanisms)" }] },
        { t: "עיקרון 5: הביטויים הם מוות, מום, האטת גדילה והפרעות תפקוד.", c: [{ s: "EMB", p: 153, q: "Manifestations of abnormal development are death, malformation" }] }
      ] },
      { h: "זיהומים, חום וקרינה", covers: ["Infectious Agents", "Other Viral Infections and Hyperthermia", "Radiation"], pts: [
        { t: "אדמת (rubella) הייתה בעיה גדולה. בדיקת נוגדנים וחיסון הפחיתו מאוד את המומים ממנה. כיום כ־85% מהנשים מחוסנות (לפי הספר). אדמת גורמת לקטרקט, גלאוקומה, מומי לב, חירשות ופגמי שיניים.", c: [{ s: "EMB", p: 153, q: "Today approximately 85% of women" }, { s: "EMB", p: 152, tab: "7.1" }] },
        { t: "ציטומגלווירוס (CMV, cytomegalovirus) הוא איום רציני. לעתים קרובות לאם אין תסמינים, אבל הפגיעה בעובר קשה. הזיהום קטלני לעתים קרובות; אם לא, דלקת קרום המוח והמוח (meningoencephalitis) גורמת למוגבלות שכלית (mental retardation).", c: [{ s: "EMB", p: 153, q: "Cytomegalovirus is a serious threat" }] },
        { t: "הרפס סימפלקס, אבעבועות רוח (varicella) ו־HIV יכולים לגרום מומים. מומים מהרפס נדירים, והזיהום עובר לרוב לתינוק בזמן הלידה. ל־HIV פוטנציאל טרטוגני נמוך. אבעבועות רוח גורמות למומים ב־20%.", c: [{ s: "EMB", p: 153, q: "Infection with varicella causes a 20%" }] },
        { t: "תוארו מומים אחרי חצבת, חזרת, דלקת כבד, פוליו, נגיפי ECHO וקוקסקי ושפעת. לפי מחקרים פרוספקטיביים שיעור המומים אחריהם נמוך, אם בכלל.", c: [{ s: "EMB", p: 153, q: "the malformation rate following ex" }] },
        { t: "רוב הזיהומים גורמים לחום, ועליית חום הגוף (hyperthermia) היא טרטוגנית: אננצפליה, שדרה שסועה (spina bifida), מוגבלות שכלית, עיניים קטנות (microphthalmia) ומומי פנים. גם ג'קוזי וסאונה יכולים לחמם מספיק כדי לגרום מומים.", c: [{ s: "EMB", p: 153, q: "elevated body temperature (hyperthermia) is" }, { s: "EMB", p: 153, q: "use of hot tubs and saunas" }] },
        { t: "טוקסופלזמה (toxoplasmosis) ועגבת (syphilis) גורמות מומים. הטפיל Toxoplasma gondii מגיע מבשר לא מבושל היטב, מחיות בית ובעיקר חתולים, ומצואה באדמה מזוהמת. סימן אופייני בעובר: הסתיידויות במוח.", c: [{ s: "EMB", p: 154, q: "cerebral calcifications" }] },
        { t: "קרינה מייננת (ionizing radiation) הורגת תאים שמתחלקים מהר, ולכן היא טרטוגן חזק. היא יכולה לגרום כמעט כל מום, לפי המינון ושלב ההתפתחות.", c: [{ s: "EMB", p: 154, q: "Ionizing radiation kills rapidly proliferating cells" }] },
        { t: "בנשים הרות ששרדו את פצצות האטום בהירושימה ובנגסקי: 28% הפילו, 25% ילדו ילדים שמתו בשנה הראשונה, ול־25% נולדו ילדים עם מומים קשים במערכת העצבים המרכזית. קרינה גם גורמת מוטציות בתאי המין.", c: [{ s: "EMB", p: 154, q: "28% aborted" }, { s: "EMB", p: 154, q: "Radiation is also a muta" }] }
      ] },
      { h: "תרופות וחומרים", covers: ["Chemical Agents"], pts: [
        { t: "קשה להעריך את השפעת התרופות: רוב המחקרים רטרוספקטיביים ונשענים על זיכרון האם, ונשים הרות נוטלות תרופות רבות. במחקר של NIH נמצא שנשים הרות נטלו 900 תרופות שונות, בממוצע 4 לאישה. רק 20% לא נטלו תרופות כלל.", c: [{ s: "EMB", p: 154, q: "pregnant women took 900 different" }] },
        { t: "תלידומיד, תרופה נגד בחילות ושינה: ב־1961 עלתה בגרמניה המערבית פתאום שכיחות היעדר גפיים מלא או חלקי (amelia, meromelia). הקשר התגלה רק כי המום נדיר; מום שכיח כמו שפה שסועה היה עלול לחמוק.", c: [{ s: "EMB", p: 154, q: "One example is thalidomide" }, { s: "EMB", p: 154, q: "the association with the" }] },
        { t: "תרופות נגד פרכוסים: פניטואין (diphenylhydantoin) וטרימתדיון גורמים לתסמונות מומים (fetal hydantoin syndrome), עם שסעים בפנים. חומצה ולפרואית (valproic acid) גורמת מומי פנים וגולגולת, ובמיוחד מומי צינור עצבי.", c: [{ s: "EMB", p: 154, q: "Facial clefts are particularly common" }, { s: "EMB", p: 154, q: "particular propensity for" }] },
        { t: "תרופות אנטי־פסיכוטיות ונוגדות חרדה חשודות כטרטוגניות. הראיות לליתיום (lithium) חזקות יותר מאשר לפנותיאזינים. במחקר פרוספקטיבי: מומים קשים ב־12% עם מפרובמט, 11% עם כלורדיאזפוקסיד, לעומת 2.6% בביקורת. דיאזפאם (Valium) נקשר לעלייה של עד פי 4 בשפה שסועה.", c: [{ s: "EMB", p: 155, q: "that concerning lithium is better documented" }, { s: "EMB", p: 155, q: "compared with 2.6% of con" }] },
        { t: "וורפרין (warfarin) טרטוגני; הפרין (heparin) כנראה לא. מעכבי ACE גורמים להאטת גדילה, פגיעה בכליות, מות עובר ומיעוט מי שפיר.", c: [{ s: "EMB", p: 155, q: "The anticoagulant warfarin is teratogenic" }] },
        { t: "חומרים נוספים מסוכנים: פרופילתיואורציל ואשלגן יודיד (זפק ומוגבלות שכלית), סטרפטומיצין (חירשות), סולפונמידים (קרניקטרוס, kernicterus), אימיפרמין (מומי גפיים), טטרציקלינים (עצמות ושיניים), אמפטמינים (שסעים ומומי לב) וכינין (חירשות). אספירין במינון גבוה עלול לפגוע.", c: [{ s: "EMB", p: 155, q: "propylthiouracil and potassium iodide" }, { s: "EMB", p: 155, q: "may harm the developing offspring when used" }] },
        { t: "סמים: ל־LSD, מריחואנה ו־PCP אין ראיות חד־משמעיות לטרטוגניות. קוקאין דווח כגורם מומים, אולי כי הוא מכווץ כלי דם וגורם חוסר חמצן.", c: [{ s: "EMB", p: 155, q: "Cocaine has been reported to cause" }] },
        { t: "אלכוהול: קשר מתועד היטב למומים. עם מוגבלות שכלית וחסר גדילה הם יוצרים את תסמונת האלכוהול העוברית (FAS, fetal alcohol syndrome). גם שתייה מתונה עלולה להזיק.", c: [{ s: "EMB", p: 155, q: "fetal alcohol syndrome (FAS)" }, { s: "EMB", p: 155, q: "Even moderate alcohol consumption" }, { s: "EMB", p: 156, fig: "7.2" }] },
        { t: "מערכת העצבים רגישה במיוחד לאלכוהול: הפרעה נוירו־התפתחותית הקשורה לאלכוהול (ARND, alcohol-related neurodevelopmental disorder). שכיחות FAS ו־ARND יחד: 1 ל־100 לידות חי. אלכוהול הוא הגורם המוביל למוגבלות שכלית.", c: [{ s: "EMB", p: 155, q: "The incidence of FAS and ARND together" }] },
        { t: "עישון לא נקשר למומים גדולים, אבל תורם להאטת גדילה תוך־רחמית וללידה מוקדמת, ויש ראיות להפרעות התנהגות.", c: [{ s: "EMB", p: 156, q: "Cigarette smoking has not been linked to major birth defects" }] },
        { t: "איזוטרטינואין (isotretinoin), נגזרת של ויטמין A לטיפול באקנה, טרטוגני מאוד: אמבריופתיה של ויטמין A. גם רטינואידים מקומיים עשויים לגרום מומים.", c: [{ s: "EMB", p: 156, q: "isotretinoin embryopathy" }, { s: "EMB", p: 157, q: "retinoids, such as etretinate" }] },
        { t: "רוב תוספי הוויטמינים מכילים כ־8,000 יחידות בינלאומיות (IU) ויטמין A. רוב המדענים מסכימים שסף הטרטוגניות הוא 25,000 יחידות.", c: [{ s: "EMB", p: 157, q: "25,000 IU is a threshold level" }] }
      ] },
      { h: "הורמונים", covers: ["Hormones"], pts: [
        { t: "גורמים אנדרוגניים: בעבר ניתנו פרוגסטינים סינתטיים למניעת הפלה. לאתיסטרון ולנורתיסטרון פעילות אנדרוגנית, והם גרמו להזכרת איברי המין של עוברות: דגדגן מוגדל ואיחוי של קפלי הלביה.", c: [{ s: "EMB", p: 157, q: "The progestins ethisterone and norethis" }] },
        { t: "משבשי הורמונים (endocrine disrupters) הם חומרים חיצוניים שמפריעים לפעולת ההורמונים, בעיקר לאסטרוגן דרך הקולטן שלו, ופוגעים במערכת העצבים ובמערכת הרבייה.", c: [{ s: "EMB", p: 157, q: "Endocrine disrupters are exogenous agents" }] },
        { t: "DES (diethylstilbestrol), שניתן למניעת הפלה, העלה את שכיחות סרטן הנרתיק וצוואר הרחם אצל נשים שנחשפו ברחם, וגרם מומים ברחם, בחצוצרות ובחלק העליון של הנרתיק. אצל גברים שנחשפו: מומי אשכים וזרע חריג, בלי עלייה בסרטן.", c: [{ s: "EMB", p: 157, q: "raised the incidence of carcinomas of the vagina and cervix" }, { s: "EMB", p: 157, q: "males do not demonstrate an increased risk" }] },
        { t: "אסטרוגנים סביבתיים, מתעשייה ומחומרי הדברה, נחקרים. ירידה בספירת הזרע ועלייה בסרטן האשך ובהיפוספדיאס (hypospadias) העלו את המודעות לנזק אפשרי.", c: [{ s: "EMB", p: 157, q: "Today environmental estrogens are a concern" }] },
        { t: "לגלולות למניעת היריון פוטנציאל טרטוגני נמוך. בכל זאת, יש להפסיק אותן כשיש חשד להיריון.", c: [{ s: "EMB", p: 157, q: "use of oral contraceptives" }] },
        { t: "קורטיזון גורם לחך שסוע בעכברים ובארנבים, אבל לא הוכח כגורם לכך באדם.", c: [{ s: "EMB", p: 158, q: "it has been impossible to implicate" }] }
      ] },
      { h: "מחלות האם, תזונה וסביבה", covers: ["Maternal Disease", "Nutritional Deficiencies", "Obesity", "Hypoxia", "Heavy Metals"], pts: [
        { t: "סוכרת: הפרעה במטבוליזם הפחמימות גורמת לשיעור גבוה של לידות מת, מות יילודים, תינוקות גדולים מאוד ומומים. סיכון המומים פי 3 עד 4, ועד 80% בסוכרת ממושכת. בין המומים: דיסגנזיס זנבית (caudal dysgenesis, sirenomelia).", c: [{ s: "EMB", p: 158, q: "3 to 4 times that for the offspring" }, { s: "EMB", p: 158, q: "caudal dysgenesis (sirenomelia)" }] },
        { t: "ככל הנראה רמות הסוכר המשתנות אחראיות, ואינסולין אינו טרטוגני. חומרת המחלה ומשכה קשורים לשכיחות המומים.", c: [{ s: "EMB", p: 158, q: "insulin is not teratogenic" }] },
        { t: "איזון קפדני באינסולין לפני ההתעברות מפחית מומים, אבל מעלה את תדירות ההיפוגליקמיה וחומרתה. בגסטרולציה ובנוירולציה העובר תלוי בגלוקוז, ולכן גם היפוגליקמיה קצרה טרטוגנית. לכן נדרשת זהירות.", c: [{ s: "EMB", p: 158, q: "strict control of maternal metabolism with aggressive insulin" }, { s: "EMB", p: 158, q: "even brief episodes of low blood glucose are teratogenic" }] },
        { t: "בסוכרת שאינה תלויה באינסולין אפשר להשתמש בתרופות מורידות סוכר (סולפונילאוריאה וביגואנידים), אבל שתיהן נקשרו לטרטוגניות.", c: [{ s: "EMB", p: 158, q: "Both classes of agents" }] },
        { t: "פנילקטונוריה (PKU): לאם חסר האנזים phenylalanine hydroxylase, ורמת הפנילאלנין גבוהה. סיכון למוגבלות שכלית, ראש קטן (microcephaly) ומומי לב בתינוק. דיאטה דלת פנילאלנין לפני ההתעברות מורידה את הסיכון לרמת האוכלוסייה.", c: [{ s: "EMB", p: 158, q: "Women with PKU who maintain their low" }] },
        { t: "תזונה: חוסרים תזונתיים טרטוגניים בחיות מעבדה, אבל באדם הראיות מעטות, פרט לקרטיניזם אנדמי (endemic cretinism) מחוסר יוד. תזונה ירודה של האם לפני ההיריון ובמהלכו תורמת למשקל לידה נמוך ולמומים.", c: [{ s: "EMB", p: 158, q: "endemic cretinism" }] },
        { t: "השמנה לפני ההיריון, BMI מעל 29 ק\"ג/מ\"ר, קשורה לסיכון גבוה פי 2 עד 3 למום בצינור העצבי.", c: [{ s: "EMB", p: 159, q: "two- to three-fold increased risk" }] },
        { t: "חוסר חמצן (hypoxia) גורם מומים בחיות, אבל באדם לא הוכח. ילדים שנולדים בגובה רב קטנים יותר, בלי עלייה במומים. נשים עם מחלת לב כחלונית יולדות תינוקות קטנים, בדרך כלל בלי מומים גסים.", c: [{ s: "EMB", p: 159, q: "Whether the same is valid for humans remains to be seen" }] },
        { t: "מתכות כבדות: בפרשת מינמטה ביפן, כספית אורגנית בדגים גרמה לילדים תסמינים דמויי שיתוק מוחין (cerebral palsy), גם כשלאמהות לא היו תסמינים. העובר רגיש לכספית יותר מהאם. מקרים דומים בארה\"ב ובעיראק.", c: [{ s: "EMB", p: 159, q: "the fetus was more sensitive to mercury than the mother" }] },
        { t: "עופרת נקשרה להפלות, האטת גדילה והפרעות נוירולוגיות.", c: [{ s: "EMB", p: 159, q: "Lead has been associated with increased abortions" }] }
      ] },
      { h: "השפעה דרך האב ומניעת מומים", covers: ["MALE-MEDIATED TERATOGENESIS", "Prevention of Birth Defects"], pts: [
        { t: "חשיפות כמו אתילניטרוזואוריאה וקרינה גורמות מוטציות בתאי הזרע. חשיפה של האב לכספית, עופרת, ממסים, אלכוהול ועישון נקשרה להפלות, משקל לידה נמוך ומומים.", c: [{ s: "EMB", p: 159, q: "can cause mutations in male" }] },
        { t: "גיל אב מבוגר מעלה סיכון למומי גפיים וצינור עצבי, תסמונת דאון ומוטציות אוטוזומליות דומיננטיות חדשות. גם לגברים מתחת לגיל 20 סיכון גבוה יחסית.", c: [{ s: "EMB", p: 159, q: "Advanced paternal age is a factor" }] },
        { t: "רעילות יכולה לעבור דרך נוזל הזרע, או מכימיקלים שהאב מביא הביתה על בגדי העבודה. לגברים עם מום מולד סיכון גבוה פי 2 ויותר לילד עם מום.", c: [{ s: "EMB", p: 160, q: "from chemicals brought home on workclothes" }] },
        { t: "מומים רבים אפשר למנוע: יוד במלח או במים מונע קרטיניזם; איזון קפדני של סוכרת או PKU לפני ההתעברות מפחית מומים; חומצה פולית (folate) מפחיתה מומי צינור עצבי; הימנעות מאלכוהול ומסמים בכל שלבי ההיריון מפחיתה מומים.", c: [{ s: "EMB", p: 160, q: "Folate supplementation lowers the incidence" }] },
        { t: "המכנה המשותף לכל דרכי המניעה: להתחיל לפני ההתעברות. זה גם עוזר למנוע משקל לידה נמוך.", c: [{ s: "EMB", p: 160, q: "A common denominator for all prevention strategies" }] },
        { t: "רופא שרושם תרופות לאישה בגיל הפוריות צריך לשקול היריון אפשרי וטרטוגניות. רטינואידים לאקנה גרמו למאות ילדים עם מומים קשים; תכשירים דרך הפה טרטוגניים מאוד, וגם מקומיים עלולים לגרום מומים.", c: [{ s: "EMB", p: 160, q: "It is important for physicians prescribing drugs" }] }
      ] }
    ],
    quiz: [
      { sec: "מהם מומים מולדים ומה גורם להם", q: "בכמה אחוזים ממומים מולדים הסיבה אינה ידועה?", o: ["40% עד 60%", "כ־10%", "כ־15%", "כ־90%"], a: 0,
        e: "לא ידוע 40% עד 60%; גנטי כ־15%; סביבתי כ־10%; רב־גורמי 20% עד 25%.", c: [{ s: "EMB", p: 149, q: "In 40 to 60% of persons with birth defects, the cause is unknown" }] },
      { sec: "מהם מומים מולדים ומה גורם להם", q: "ליילוד שלושה מומים קטנים. מה הסיכוי למום גדול לפי הספר?", o: ["20%", "3%", "10%", "50%"], a: 0,
        e: "מום קטן אחד: 3%. שניים: 10%. שלושה ויותר: 20%.", c: [{ s: "EMB", p: 150, q: "those with two minor anomalies have a 10% chance" }] },
      { sec: "סוגי מומים", q: "כף רגל קלובה מלחץ בחלל השפיר היא דוגמה ל:", o: ["עיוות (deformation)", "מום התפתחותי (malformation)", "שיבוש (disruption)", "אסוציאציה"], a: 0,
        e: "עיוות נגרם מכוחות מכניים לאורך זמן, ולעתים חולף אחרי הלידה.", c: [{ s: "EMB", p: 150, q: "Deformations are due to mechanical forces" }] },
      { sec: "סוגי מומים", q: "מה ההבדל בין תסמונת לאסוציאציה?", o: ["לתסמונת סיבה משותפת ידועה; לאסוציאציה הסיבה לא נקבעה", "תסמונת היא מום אחד ואסוציאציה היא כמה", "אסוציאציה היא אבחנה ותסמונת לא", "אין הבדל"], a: 0,
        e: "תסמונת: סיבה ידועה וסיכון חזרה ידוע. אסוציאציה (CHARGE, VACTERL): הופעה משותפת בלי סיבה ידועה.", c: [{ s: "EMB", p: 150, q: "association is the nonrandom" }] },
      { sec: "עקרונות הטרטולוגיה", q: "מהי התקופה הרגישה ביותר לגרימת מומים?", o: ["שבועות 3 עד 8, תקופת העובר", "השבועיים הראשונים", "השליש השלישי", "החודש האחרון"], a: 0,
        e: "שבועות 3 עד 8 הם הרגישים ביותר, אבל אין שלב בטוח לגמרי.", c: [{ s: "EMB", p: 151, q: "The most sensitive period for inducing birth defects" }, { s: "EMB", p: 153, q: "no stage of development" }] },
      { sec: "זיהומים, חום וקרינה", q: "מהו הסימן האופייני לטוקסופלזמה בעובר?", o: ["הסתיידויות במוח", "קטרקט", "קיצור גפיים", "מומי שיניים"], a: 0,
        e: "הסתיידויות במוח אופייניות לטוקסופלזמה. קטרקט אופייני לאדמת.", c: [{ s: "EMB", p: 154, q: "cerebral calcifications" }] },
      { sec: "זיהומים, חום וקרינה", q: "למה חום גבוה של האם חשוב בתחילת ההיריון?", o: ["עליית חום הגוף היא טרטוגנית", "חום מגן על העובר מזיהום", "חום משפיע רק בשליש השלישי", "חום משפיע רק על השליה"], a: 0,
        e: "היפרתרמיה גורמת לאננצפליה, שדרה שסועה ומומים נוספים. גם ג'קוזי וסאונה יכולים לחמם מספיק.", c: [{ s: "EMB", p: 153, q: "elevated body temperature (hyperthermia) is" }] },
      { sec: "תרופות וחומרים", q: "לאיזו תרופה נגד פרכוסים נטייה מיוחדת לגרום מומי צינור עצבי?", o: ["חומצה ולפרואית", "פניטואין", "הפרין", "ליתיום"], a: 0,
        e: "חומצה ולפרואית גורמת מומי פנים וגולגולת, ובמיוחד מומי צינור עצבי.", c: [{ s: "EMB", p: 154, q: "particular propensity for" }] },
      { sec: "תרופות וחומרים", q: "איזה נוגד קרישה כנראה אינו טרטוגני לפי הספר?", o: ["הפרין", "וורפרין", "שניהם טרטוגניים", "שניהם בטוחים"], a: 0,
        e: "וורפרין טרטוגני; הפרין כנראה לא.", c: [{ s: "EMB", p: 155, q: "The anticoagulant warfarin is teratogenic" }] },
      { sec: "תרופות וחומרים", q: "מה הגורם המוביל למוגבלות שכלית לפי הספר?", o: ["אלכוהול", "עישון", "קרינה", "אדמת"], a: 0,
        e: "אלכוהול הוא הגורם המוביל. שכיחות FAS ו־ARND יחד: 1 ל־100 לידות חי.", c: [{ s: "EMB", p: 155, q: "The incidence of FAS and ARND together" }] },
      { sec: "מחלות האם, תזונה וסביבה", q: "אישה עם סוכרת מתכננת היריון. מה נכון לפי הספר?", o: ["איזון קפדני לפני ההתעברות מפחית מומים, אבל יש להיזהר מהיפוגליקמיה", "אינסולין טרטוגני ויש להפסיקו", "הסוכרת אינה משפיעה על העובר", "האיזון חשוב רק בשליש השלישי"], a: 0,
        e: "אינסולין אינו טרטוגני. איזון לפני ההתעברות מפחית מומים, אבל גם היפוגליקמיה קצרה טרטוגנית.", c: [{ s: "EMB", p: 158, q: "strict control of maternal metabolism with aggressive insulin" }, { s: "EMB", p: 158, q: "even brief episodes of low blood glucose are teratogenic" }] },
      { sec: "השפעה דרך האב ומניעת מומים", q: "מה המכנה המשותף לכל דרכי המניעה של מומים?", o: ["להתחיל לפני ההתעברות", "להתחיל בשליש השני", "בדיקות סקר בלבד", "טיפול אחרי הלידה"], a: 0,
        e: "כל דרכי המניעה צריכות להתחיל לפני ההתעברות.", c: [{ s: "EMB", p: 160, q: "A common denominator for all prevention strategies" }] }
    ]
  },
  {
    id: "prenatal", unit: 1, src: "EMB", draft: 1, title: "אבחון טרום־לידתי וטיפול בעובר", pages: "EMB 160–166",
    concept: {
      what: "אבחון טרום־לידתי בודק את גדילת העובר ואת התפתחותו ברחם: אולטרסאונד, סקר בדם האם, דיקור מי שפיר ודגימת סיסי שליה. היום אפשר גם לטפל בעובר עצמו.",
      why: "מיילדת מסבירה לאישה אילו בדיקות קיימות, מה הסיכונים שלהן ולמי הן מומלצות לפי הספר.",
      c: [{ s: "EMB", p: 160, q: "The perinatologist has several approaches" }, { s: "EMB", p: 164, q: "Indications for using the tests include" }]
    },
    lesson: [
      { h: "אולטרסאונד", covers: ["Prenatal Diagnosis", "ULTRASONOGRAPHY"], pts: [
        { t: "לרופא הפרינטולוג (perinatologist) כמה דרכים להעריך את העובר: אולטרסאונד, דיקור מי שפיר, דגימת סיסי שליה וסקר בדם האם. יחד הן מזהות מומים, חריגות גנטיות, גדילה וסיבוכי היריון. העובר נעשה מטופל.", c: [{ s: "EMB", p: 160, q: "the fetus is now a patient" }] },
        { t: "אולטרסאונד (ultrasonography) משתמש בגלי קול בתדר גבוה שמוחזרים מהרקמות. הבדיקה דרך הבטן או דרך הנרתיק; דרך הנרתיק הרזולוציה גבוהה יותר.", c: [{ s: "EMB", p: 160, q: "the latter producing images with higher" }, { s: "EMB", p: 161, fig: "7.3" }] },
        { t: "אפשר לראות זרימת דם בכלים הגדולים, תנועת מסתמי הלב וזרימת נוזל בקנה ובסימפונות. הבדיקה בטוחה ונפוצה; כ־80% מהנשים ההרות בארה\"ב עוברות לפחות בדיקה אחת.", c: [{ s: "EMB", p: 161, q: "The technique is safe and commonly used" }] },
        { t: "מה רואים: גיל וגדילה; מומים; סביבת הרחם, כולל כמות מי השפיר; מיקום השליה וזרימת הדם בחבל הטבור; והיריון מרובה עוברים.", c: [{ s: "EMB", p: 161, q: "Important parameters revealed by ultrasound include" }, { s: "EMB", p: 162, fig: "7.4" }] },
        { t: "קביעת גיל וגדילה חשובה לתכנון ההיריון, בעיקר בתינוקות במשקל נמוך. לפי מחקרים, מעקב באולטרסאונד הפחית את התמותה בהריונות כאלה ב־60%.", c: [{ s: "EMB", p: 161, q: "reduced the mortality rate by 60%" }] },
        { t: "בשבועות 5 עד 10 להיריון מעריכים לפי אורך קודקוד–עכוז (CRL). אחר כך משלבים קוטר דו־קודקודי (BPD), אורך עצם הירך והיקף הבטן. מדידות חוזרות משפרות את הערכת הגדילה.", c: [{ s: "EMB", p: 161, q: "crown-rump length during" }, { s: "EMB", p: 162, fig: "7.5" }] },
        { t: "בפרק 6 (עמוד 123) הספר כותב שה־CRL מדויק בשבועות 7 עד 14. כאן (עמוד 161) הטווח הוא שבועות 5 עד 10. שני הנתונים מהספר.", c: [{ s: "EMB", p: 123, q: "ultrasound accurate (1 to 2 days) measurement of CRL during the 7th to 14th weeks" }, { s: "EMB", p: 161, q: "crown-rump length during" }] },
        { t: "מומים שאולטרסאונד מזהה: מומי צינור עצבי (אננצפליה, שדרה שסועה), מומי דופן הבטן (אומפלוצלה, gastroschisis), מומי לב ומומי פנים, כולל שפה וחך שסועים.", c: [{ s: "EMB", p: 161, q: "Congenital malformations that can be determined by ultrasound include" }, { s: "EMB", p: 163, q: "abdominal wall defects, such as omphalocele and gastroschisis" }] }
      ] },
      { h: "סקר בדם האם", fig: "afp", covers: ["MATERNAL SERUM SCREENING"], pts: [
        { t: "חלבון עוברי אלפא (AFP, alpha-fetoprotein) מיוצר בכבד העובר, מגיע לשיא בערך בשבוע 14, ו\"דולף\" לדם האם דרך השליה.", c: [{ s: "EMB", p: 163, q: "AFP is produced normally by the fetal liver" }] },
        { t: "רמת AFP בדם האם עולה בשליש השני, ומתחילה לרדת בהתמדה אחרי שבוע 30.", c: [{ s: "EMB", p: 163, q: "begin a steady decline after 30 weeks" }] },
        { t: "AFP גבוה במי השפיר ובדם האם: מומי צינור עצבי, אומפלוצלה, גסטרוסכיזיס, אקסטרופיה של שלפוחית השתן, תסמונת פסי שפיר, טרטומה עצה־זנבית ואטרזיה של המעי.", c: [{ s: "EMB", p: 163, q: "AFP levels increase in amniotic fluid" }] },
        { t: "AFP נמוך: תסמונת דאון, טריזומיה 18, חריגות בכרומוזומי המין וטריפלואידיה. במצבים אלה גם hCG ואסטריול לא מצומד (unconjugated estriol) נמוכים יותר.", c: [{ s: "EMB", p: 163, q: "AFP concentrations decrease" }, { s: "EMB", p: 163, q: "unconjugated estriol" }] },
        { t: "הסקר הוא בדיקה כמעט לא פולשנית להערכה ראשונית של מצב העובר.", c: [{ s: "EMB", p: 163, q: "relatively noninvasive technique for" }] }
      ] },
      { h: "דיקור מי שפיר", fig: "tests", covers: ["AMNIOCENTESIS"], pts: [
        { t: "בדיקור מי שפיר (amniocentesis) מחדירים מחט דרך הבטן לחלל השפיר, בהנחיית אולטרסאונד, ושואבים 20 עד 30 מ\"ל נוזל.", c: [{ s: "EMB", p: 163, q: "approximately 20 to 30 ml of" }] },
        { t: "בגלל כמות הנוזל, בדרך כלל לא מבצעים לפני שבוע 14 להיריון.", c: [{ s: "EMB", p: 163, q: "not usually performed before 14 weeks gestation" }] },
        { t: "הסיכון לאובדן העובר 1%, ופחות במרכזים מנוסים.", c: [{ s: "EMB", p: 163, q: "The risk of fetal loss as a result of" }] },
        { t: "בנוזל בודקים חומרים כמו AFP ואצטילכולין אסטרז (acetylcholinesterase). תאי עובר שנשרו לנוזל משמשים לקריוטיפ ולבדיקות גנטיות.", c: [{ s: "EMB", p: 163, q: "AFP and acetyl" }] },
        { t: "התאים אינם מתחלקים מהר, ולכן מגדלים אותם בתרבית 8 עד 14 יום. האבחנה מתעכבת.", c: [{ s: "EMB", p: 163, q: "This culture period requires" }] },
        { t: "בכרומוזומים מזהים טרנסלוקציות, שברים, טריזומיות ומונוזומיות. צביעת גימזה (Giemsa) מראה דפוסי פסים. בדיקות מולקולריות כמו PCR (polymerase chain reaction) יעלו את רמת הגילוי.", c: [{ s: "EMB", p: 163, q: "such as transloca" }, { s: "EMB", p: 163, q: "polymerase chain reac" }] }
      ] },
      { h: "דגימת סיסי שליה ומתי בודקים", covers: ["CHORIONIC VILLUS SAMPLING (CVS)"], pts: [
        { t: "בדגימת סיסי שליה (CVS, chorionic villus sampling) מחדירים מחט דרך הבטן או הנרתיק למסת השליה ושואבים 5 עד 30 מ\"ג רקמת סיסים.", c: [{ s: "EMB", p: 164, q: "Chorionic villus sampling (CVS) involves inserting a needle" }] },
        { t: "אפשר לבדוק את התאים מיד, אבל הדיוק בעייתי כי בשליה תקינה יש הרבה שגיאות כרומוזומליות. לכן מגדלים תאים מליבת המזנכים, והתרבית נמשכת רק 2 עד 3 ימים.", c: [{ s: "EMB", p: 164, q: "high frequency of chromosomal errors" }, { s: "EMB", p: 164, q: "only 2 to 3 days in culture" }] },
        { t: "התשובה הגנטית מהירה יותר מבדיקור מי שפיר. אבל הסיכון לאובדן העובר גבוה פי 2 בערך, ויש סימנים לסיכון מוגבר לחסרים בגפיים.", c: [{ s: "EMB", p: 164, q: "twofold greater than with amniocentesis" }] },
        { t: "הבדיקות האלה אינן שגרתיות (אולטרסאונד מתקרב לשגרה). הן שמורות להריונות בסיכון גבוה.", c: [{ s: "EMB", p: 164, q: "reserved instead" }] },
        { t: "התוויות לפי הספר: 1. גיל אם 35 ומעלה. 2. מומי צינור עצבי במשפחה. 3. היריון קודם עם חריגה כרומוזומלית, כמו תסמונת דאון. 4. חריגה כרומוזומלית אצל אחד ההורים. 5. אם נשאית של מחלה תלוית X.", c: [{ s: "EMB", p: 164, q: "Indications for using the tests include" }] }
      ] },
      { h: "טיפול בעובר", covers: ["Fetal Therapy", "FETAL TRANSFUSION", "FETAL MEDICAL TREATMENT", "FETAL SURGERY", "STEM CELL TRANSPLANTATION AND GENE THERAPY"], pts: [
        { t: "עירוי דם לעובר: באנמיה מנוגדנים של האם או מסיבה אחרת. בהנחיית אולטרסאונד מחדירים מחט לווריד חבל הטבור ומעבירים דם ישירות לעובר.", c: [{ s: "EMB", p: 164, q: "insertion of a needle into the umbilical cord vein" }] },
        { t: "טיפול תרופתי בזיהומים, הפרעות קצב בלב העובר, תפקוד בלוטת התריס ועוד ניתן בדרך כלל לאם, ועובר את השליה. לפעמים נותנים לעובר ישירות, בזריקה לשריר העכוז או דרך וריד הטבור.", c: [{ s: "EMB", p: 164, q: "is usually provided to the mother" }] },
        { t: "ניתוח בעובר אפשרי היום, אבל בגלל הסיכון לאם, לתינוק ולהריונות הבאים הוא נעשה רק במרכזים מיומנים, ורק כשאין חלופה סבירה.", c: [{ s: "EMB", p: 164, q: "only when there are no reasonable alternatives" }] },
        { t: "דוגמאות: צנתר ניקוז (shunt), למשל לשלפוחית השתן בחסימה של השופכה. ניתוח פתוח ברחם (ex utero surgery) לבקע סרעפתי, לנגעים ציסטיים בריאה ולשדרה שסועה.", c: [{ s: "EMB", p: 165, q: "a pigtail shunt may be inserted into the fetal bladder" }, { s: "EMB", p: 165, q: "Ex utero surgery" }] },
        { t: "לבקע ולנגעי ריאה תוצאות טובות בבחירת מקרים נכונה, כשבלי ניתוח מות העובר כמעט ודאי. ניתוח בשדרה שסועה שנוי במחלוקת: המום אינו מסכן חיים, ולא הוכח שהוא משפר תפקוד עצבי, אבל הוא מקל על ההידרוצפלוס.", c: [{ s: "EMB", p: 165, q: "Surgery for neural tube defects is more controversial" }] },
        { t: "לעובר אין יכולת חיסונית לפני שבוע 18 להיריון, ולכן אולי אפשר להשתיל תאים לפני כן בלי דחייה. המחקר מתמקד בתאי גזע של מערכת הדם. נחקר גם טיפול גנטי במחלות כמו טיי־זקס וסיסטיק פיברוזיס.", c: [{ s: "EMB", p: 165, q: "does not develop any immunocompetence before 18 weeks" }] }
      ] },
      { h: "סיכום פרק 7 ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "השפעת טרטוגן תלויה בגנוטיפ של האם והעובר, בשלב ההתפתחות בזמן החשיפה, ובמינון ובמשך החשיפה.", c: [{ s: "EMB", p: 165, q: "Effects of teratogens" }] },
        { t: "רוב המומים הגדולים נוצרים בשבועות 3 עד 8, אבל אין תקופה בהיריון בלי סיכון. מניעה תלויה בהתחלה לפני ההתעברות ובמודעות של רופאים ונשים.", c: [{ s: "EMB", p: 165, q: "Prevention of many birth defects is possible" }] },
        { t: "שאלות לתרגול מהספר: AFP גבוה בדיקור מי שפיר; אישה בת 40 בשבוע 8 ובדיקות לתסמונת דאון; גורמים שמשפיעים על טרטוגן; חום גבוה (40°C, בספר 104°F) בשבוע השלישי; חומצה פולית לפני היריון; ואישה עם סוכרת תלוית אינסולין שמתכננת היריון.", c: [{ s: "EMB", p: 166, q: "Amniocentesis reveals an elevated AFP level" }] },
        { t: "התשובות אינן בעותק הספר שבידינו. הספר לא מציין כאן מינון של חומצה פולית, ולכן האפליקציה אינה מציינת מינון.", c: [{ s: "EMB", p: 166, q: "Should she take such a supplement" }] }
      ] }
    ],
    quiz: [
      { sec: "אולטרסאונד", q: "איזו גישה באולטרסאונד נותנת רזולוציה גבוהה יותר?", o: ["דרך הנרתיק", "דרך הבטן", "אין הבדל", "דרך החלחולת"], a: 0,
        e: "גישה דרך הנרתיק נותנת תמונה ברזולוציה גבוהה יותר.", c: [{ s: "EMB", p: 160, q: "the latter producing images with higher" }] },
      { sec: "סקר בדם האם", q: "רמת AFP בדם האם נמוכה מהצפוי. לאיזה מצב זה מתאים?", o: ["תסמונת דאון", "מום בצינור העצבי", "גסטרוסכיזיס", "אטרזיה של המעי"], a: 0,
        e: "AFP נמוך: דאון, טריזומיה 18, חריגות בכרומוזומי המין, טריפלואידיה. AFP גבוה: מומי צינור עצבי ומומי דופן הבטן.", c: [{ s: "EMB", p: 163, q: "AFP concentrations decrease" }] },
      { sec: "סקר בדם האם", q: "היכן מיוצר AFP?", o: ["בכבד העובר", "בשליה", "בכליות האם", "בשק השפיר"], a: 0,
        e: "AFP מיוצר בכבד העובר ודולף לדם האם דרך השליה.", c: [{ s: "EMB", p: 163, q: "AFP is produced normally by the fetal liver" }] },
      { sec: "דיקור מי שפיר", q: "מאיזה שבוע מבצעים בדרך כלל דיקור מי שפיר, לפי הספר?", o: ["שבוע 14", "שבוע 8", "שבוע 30", "שבוע 5"], a: 0,
        e: "בגלל כמות הנוזל הנדרשת (20 עד 30 מ\"ל), בדרך כלל לא לפני שבוע 14.", c: [{ s: "EMB", p: 163, q: "not usually performed before 14 weeks gestation" }] },
      { sec: "דגימת סיסי שליה ומתי בודקים", q: "מה היתרון של CVS על פני דיקור מי שפיר, ומה החיסרון?", o: ["תשובה מהירה יותר; סיכון לאובדן העובר גבוה פי 2 בערך", "סיכון נמוך יותר; תשובה איטית יותר", "אין צורך בתרבית; אין חיסרון", "מתאים רק לשליש השלישי"], a: 0,
        e: "התרבית ב־CVS נמשכת 2 עד 3 ימים, לעומת 8 עד 14 בדיקור. הסיכון לאובדן גבוה פי 2 בערך, ויש סימנים לחסרים בגפיים.", c: [{ s: "EMB", p: 164, q: "twofold greater than with amniocentesis" }] },
      { sec: "דגימת סיסי שליה ומתי בודקים", q: "איזו מאלה אינה התוויה לבדיקות טרום־לידתיות פולשניות לפי הספר?", o: ["גיל אם 25", "גיל אם 35 ומעלה", "היריון קודם עם תסמונת דאון", "אם נשאית של מחלה תלוית X"], a: 0,
        e: "ההתוויות: גיל 35 ומעלה, מומי צינור עצבי במשפחה, היריון קודם עם חריגה כרומוזומלית, חריגה אצל הורה, ונשאות למחלה תלוית X.", c: [{ s: "EMB", p: 164, q: "Indications for using the tests include" }] },
      { sec: "טיפול בעובר", q: "איך מבצעים עירוי דם לעובר?", o: ["מחט לווריד חבל הטבור בהנחיית אולטרסאונד", "עירוי לאם בלבד", "דרך מי השפיר", "רק אחרי הלידה"], a: 0,
        e: "בהנחיית אולטרסאונד מחדירים מחט לווריד חבל הטבור ומעבירים דם ישירות לעובר.", c: [{ s: "EMB", p: 164, q: "insertion of a needle into the umbilical cord vein" }] }
    ]
  },
  {
    id: "skull", unit: 1, src: "EMB", draft: 1, title: "מערכת השלד: הגולגולת", pages: "EMB 171–180",
    concept: {
      what: "השלד נוצר מהמזודרם ומציצת העצבים. חלק מהעצמות מתגרמות ישירות מהמזנכים, ורובן עוברות קודם שלב של סחוס. גולגולת היילוד בנויה מעצמות שטוחות עם תפרים ומרפסים.",
      why: "התפרים והמרפסים מאפשרים לעצמות הגולגולת לחפוף זו את זו בזמן הלידה (molding). מיילדת ממששת את המרפסים בלידה ובבדיקת היילוד, ומזהה צורות גולגולת חריגות.",
      c: [{ s: "EMB", p: 171, q: "The skeletal system develops from paraxial and lateral plate" }, { s: "EMB", p: 174, q: "Sutures and fontanelles allow the bones of the skull to overlap" }]
    },
    lesson: [
      { h: "מאיפה מגיעה רקמת השלד", covers: ["Skeletal System"], pts: [
        { t: "מערכת השלד מתפתחת מהמזודרם הפראקסיאלי, מהשכבה הסומטית של מזודרם הצד ומציצת העצבים. הסומיטים מתחלקים לסקלרוטום (sclerotome), בצד הפנימי־קדמי, ולדרמומיוטום (dermomyotome).", c: [{ s: "EMB", p: 171, q: "The skeletal system develops from paraxial and lateral plate" }, { s: "EMB", p: 172, fig: "8.1" }] },
        { t: "בסוף השבוע הרביעי תאי הסקלרוטום יוצרים מזנכים (mesenchyme), רקמת חיבור עוברית. תאי המזנכים נודדים ויכולים להפוך לפיברובלסטים, לכונדרובלסטים או לאוסטאובלסטים (תאים יוצרי עצם).", c: [{ s: "EMB", p: 171, q: "At the end of the fourth week sclerotome cells become polymorphous" }] },
        { t: "גם המזודרם הסומטי של דופן הגוף יוצר עצם: חגורות האגן והכתפיים והעצמות הארוכות של הגפיים. בראש, תאי ציצת העצבים יוצרים עצמות של הפנים והגולגולת.", c: [{ s: "EMB", p: 171, q: "which contributes mesoderm cells for formation of the pelvic and shoulder girdles" }] },
        { t: "התגרמות תוך־קרומית (intramembranous ossification): מזנכים בעור הופכים ישירות לעצם, כמו בעצמות השטוחות של הגולגולת. ברוב העצמות נוצר קודם מודל של סחוס היאליני, והוא מתגרם בהתגרמות תוך־סחוסית (endochondral ossification).", c: [{ s: "EMB", p: 171, q: "a process known as intramembranous ossification" }, { s: "EMB", p: 172, fig: "8.2" }] }
      ] },
      { h: "הנוירוקרניום וגולגולת היילוד", fig: "fontanelles", covers: ["Skull", "NEUROCRANIUM", "Membranous Neurocranium", "Newborn Skull", "Cartilaginous Neurocranium or Chondrocranium"], pts: [
        { t: "הגולגולת מתחלקת לנוירוקרניום (neurocranium), שמגן על המוח, ולויסצרוקרניום (viscerocranium), שלד הפנים. בנוירוקרניום יש חלק קרומי, עצמות שטוחות שיוצרות את הכיפה, וחלק סחוסי (chondrocranium), שיוצר את בסיס הגולגולת.", c: [{ s: "EMB", p: 173, q: "The skull can be divided into two parts" }, { s: "EMB", p: 173, fig: "8.3" }] },
        { t: "החלק הקרומי נוצר מציצת העצבים ומהמזודרם הפראקסיאלי. מחטי עצם מתפשטות ממרכזי התגרמות ראשוניים כלפי חוץ. העצמות גדלות בהוספת שכבות מבחוץ ובספיגה מבפנים.", c: [{ s: "EMB", p: 173, q: "The membranous portion of the skull is derived from neural crest cells and paraxial mesoderm" }, { s: "EMB", p: 174, q: "membranous bones enlarge by apposition of new layers" }] },
        { t: "בלידה העצמות השטוחות מופרדות ברצועות צרות של רקמת חיבור: התפרים (sutures). התפר הסגיטלי מציצת העצבים, והתפר הכלילי (coronal) מהמזודרם הפראקסיאלי. במקום שבו נפגשות יותר משתי עצמות התפרים רחבים: המרפסים (fontanelles).", c: [{ s: "EMB", p: 174, q: "the sutures, which are also derived from two sources" }, { s: "EMB", p: 174, q: "sutures are wide and are called fontanelles" }] },
        { t: "המרפס הבולט ביותר הוא המרפס הקדמי, במפגש שתי עצמות הקודקוד ושתי עצמות המצח. המרפס האחורי נסגר כ־3 חודשים אחרי הלידה, והקדמי בערך באמצע השנה השנייה.", c: [{ s: "EMB", p: 174, q: "The most prominent of these is the anterior fontanelle" }, { s: "EMB", p: 174, fig: "8.4" }] },
        { t: "התפרים והמרפסים מאפשרים לעצמות לחפוף זו את זו בזמן הלידה (molding). זמן קצר אחרי הלידה העצמות חוזרות למקומן, והגולגולת נראית גדולה ועגולה; הכיפה גדולה ביחס לפנים הקטנים.", c: [{ s: "EMB", p: 174, q: "Sutures and fontanelles allow the bones of the skull to overlap" }, { s: "EMB", p: 174, q: "Soon after birth membranous bones move back to their original positions" }] },
        { t: "עצמות הכיפה ממשיכות לגדול אחרי הלידה, בעיקר כי המוח גדל. בגיל 5 עד 7 כמעט כל נפח הגולגולת קיים, אבל חלק מהתפרים פתוחים עד הבגרות. בשנים הראשונות מישוש המרפס הקדמי מלמד אם ההתגרמות תקינה ואם הלחץ התוך־גולגולתי תקין.", c: [{ s: "EMB", p: 174, q: "palpation of the anterior fontanelle may give valuable information" }, { s: "EMB", p: 175, q: "whether intracranial pressure is normal" }] },
        { t: "בסיס הגולגולת: סחוסים שלפני קצה המיתר (באמצע הסלה טורקיקה) נוצרים מציצת העצבים (prechordal chondrocranium); אלה שמאחוריו מהמזודרם הפראקסיאלי (chordal chondrocranium). הם מתאחים ומתגרמים בהתגרמות תוך־סחוסית ויוצרים את עצם העורף, עצם הטריז, העצם המסננתית וחלקי עצם הרקה.", c: [{ s: "EMB", p: 175, q: "They form the prechordal chondrocranium" }, { s: "EMB", p: 176, q: "The base of the occipital bone is formed by the parachordal cartilage" }, { s: "EMB", p: 175, fig: "8.5" }] }
      ] },
      { h: "הויסצרוקרניום: עצמות הפנים", covers: ["VISCEROCRANIUM"], pts: [
        { t: "עצמות הפנים נוצרות בעיקר משתי קשתות הלוע הראשונות. מהזיז המקסילרי של הקשת הראשונה: הלסת העליונה, עצם הלחי וחלק מעצם הרקה. מהזיז המנדיבולרי, סביב סחוס מקל (Meckel's cartilage), בהתגרמות קרומית: הלסת התחתונה.", c: [{ s: "EMB", p: 176, q: "is formed mainly from the first two pharyngeal arches" }, { s: "EMB", p: 177, q: "Mesenchyme around Meckel" }, { s: "EMB", p: 176, fig: "8.6" }] },
        { t: "מהקצוות של הקשת הראשונה והשנייה נוצרות עצמות השמע: הסדן, הפטיש והארכוף. ההתגרמות שלהן מתחילה בחודש הרביעי, והן העצמות הראשונות שמתגרמות לגמרי.", c: [{ s: "EMB", p: 177, q: "making these the first bones to become fully ossified" }] },
        { t: "בהתחלה הפנים קטנים ביחס לגולגולת, כי כמעט אין סינוסים והלסתות קטנות. עם בקיעת השיניים והתפתחות הסינוסים הפנים מאבדים את המראה התינוקי.", c: [{ s: "EMB", p: 177, q: "the face loses its babyish characteristics" }] }
      ] },
      { h: "מומי גולגולת ודיספלזיות של השלד", fig: "synost", covers: ["Craniofacial Defects and Skeletal Dysplasias", "Neural Crest Cells", "Cranioschisis", "Craniosynostosis and Dwarfism", "Microcephaly"], pts: [
        { t: "תאי ציצת העצבים יוצרים את שלד הפנים ואת רוב הגולגולת. כשהם עוזבים את הנוירואקטודרם הם פגיעים במיוחד לטרטוגנים, ולכן מומי פנים וגולגולת שכיחים.", c: [{ s: "EMB", p: 177, q: "they are often a target for teratogens" }] },
        { t: "קרניוסכיזיס (cranioschisis): כיפת הגולגולת לא נוצרת כי הנקבובית העצבית הקדמית לא נסגרה, והמוח החשוף מתנוון: אננצפליה. ילדים כאלה אינם שורדים. פגמים קטנים שדרכם בולטים קרומים או רקמת מוח (מנינגוצלה, מנינגואנצפלוצלה) ניתנים לטיפול.", c: [{ s: "EMB", p: 177, q: "Cranioschisis is due to failure of the cranial neuropore to close" }, { s: "EMB", p: 177, q: "may be treated successfully" }, { s: "EMB", p: 178, fig: "8.7" }] },
        { t: "קרניוסינוסטוזיס (craniosynostosis): סגירה מוקדמת של תפר אחד או יותר. 1 ל־2500 לידות, ומאפיין של יותר מ־100 תסמונות גנטיות. צורת הגולגולת תלויה בתפר שנסגר.", c: [{ s: "EMB", p: 177, q: "which occurs in 1 in 2500 births" }] },
        { t: "סגירה מוקדמת של התפר הסגיטלי (57%): גולגולת ארוכה וצרה (scaphocephaly). של התפר הכלילי: גולגולת קצרה וגבוהה (acrocephaly). של התפר הכלילי והלמדואידי בצד אחד: גולגולת א־סימטרית (plagiocephaly).", c: [{ s: "EMB", p: 177, q: "Early closure of the sagittal suture (57% of cases)" }, { s: "EMB", p: 178, q: "known as plagiocephaly" }, { s: "EMB", p: 179, fig: "8.8" }] },
        { t: "מוטציות בקולטני FGF (FGFR) קשורות לסוגי קרניוסינוסטוזיס (FGFR-1, FGFR-2) ולכמה סוגי גמדות (FGFR-3). גם מוטציות ב־MSX2 וב־TWIST גורמות לקרניוסינוסטוזיס.", c: [{ s: "EMB", p: 179, q: "have been linked to specific types of craniosynostosis" }, { s: "EMB", p: 181, tab: "8.1" }] },
        { t: "אכונדרופלזיה (achondroplasia), הגמדות השכיחה ביותר (1 ל־26,000 לידות חי), פוגעת בעיקר בעצמות הארוכות: ראש גדול עם פנים אמצעיים קטנים, אצבעות קצרות ועקמומיות מוגברת של עמוד השדרה. תורשה אוטוזומלית דומיננטית, ו־80% מהמקרים ספורדיים.", c: [{ s: "EMB", p: 179, q: "the most common form of dwarfism" }, { s: "EMB", p: 179, q: "80% of cases appear sporadically" }, { s: "EMB", p: 182, fig: "8.10" }] },
        { t: "דיספלזיה תנטופורית (thanatophoric dysplasia), צורת הגמדות הקטלנית השכיחה ביותר ביילודים (1 ל־20,000 לידות חי), אוטוזומלית דומיננטית, בשני סוגים (עם או בלי גולגולת \"עלה תלתן\"). היפוכונדרופלזיה היא צורה קלה יותר. לכולן משותפות מוטציות ב־FGFR-3.", c: [{ s: "EMB", p: 179, q: "Thanatophoric dysplasia is the most common neonatal lethal form of dwarfism" }, { s: "EMB", p: 180, q: "mutations in FGFR-3 causing abnormal endochondral bone formation" }] },
        { t: "אקרומגליה (acromegaly) נגרמת מעודף הורמון גדילה מולד: הגדלה לא פרופורציונלית של הפנים, הידיים והרגליים, ולפעמים ענקות. מיקרוצפליה: המוח אינו גדל והגולגולת אינה מתרחבת; ילדים רבים עם מוגבלות שכלית קשה.", c: [{ s: "EMB", p: 180, q: "Acromegaly is caused by congenital hyperpituitarism" }, { s: "EMB", p: 180, q: "Microcephaly is usually an abnormality in which the brain fails to grow" }] }
      ] }
    ],
    quiz: [
      { sec: "מאיפה מגיעה רקמת השלד", q: "איך מתגרמות העצמות השטוחות של הגולגולת?", o: ["התגרמות תוך־קרומית: מזנכים הופכים ישירות לעצם", "דרך מודל סחוס", "אינן מתגרמות עד ההתבגרות", "מציצת העצבים בלבד, בלי התגרמות"], a: 0,
        e: "בעצמות השטוחות המזנכים הופכים ישירות לעצם. ברוב העצמות יש קודם מודל של סחוס.", c: [{ s: "EMB", p: 171, q: "a process known as intramembranous ossification" }] },
      { sec: "הנוירוקרניום וגולגולת היילוד", q: "מתי נסגר המרפס הקדמי, לפי הספר?", o: ["בערך באמצע השנה השנייה", "כ־3 חודשים אחרי הלידה", "בלידה", "בגיל 7"], a: 0,
        e: "המרפס האחורי נסגר כ־3 חודשים אחרי הלידה, והקדמי בערך באמצע השנה השנייה.", c: [{ s: "EMB", p: 174, fig: "8.4" }] },
      { sec: "הנוירוקרניום וגולגולת היילוד", q: "מה מאפשר לראש לעבור בתעלת הלידה?", o: ["חפיפת עצמות הגולגולת (molding) בזכות התפרים והמרפסים", "עצמות גמישות בלי התגרמות", "סחוס בכיפת הגולגולת", "מוח קטן"], a: 0,
        e: "התפרים והמרפסים מאפשרים לעצמות לחפוף בזמן הלידה, ואחר כך הן חוזרות למקומן.", c: [{ s: "EMB", p: 174, q: "Sutures and fontanelles allow the bones of the skull to overlap" }] },
      { sec: "הויסצרוקרניום: עצמות הפנים", q: "אילו עצמות מתגרמות לגמרי ראשונות?", o: ["עצמות השמע", "הלסת התחתונה", "עצם הירך", "עצמות הקודקוד"], a: 0,
        e: "התגרמות הסדן, הפטיש והארכוף מתחילה בחודש הרביעי, והן הראשונות שמתגרמות לגמרי.", c: [{ s: "EMB", p: 177, q: "making these the first bones to become fully ossified" }] },
      { sec: "מומי גולגולת ודיספלזיות של השלד", q: "תינוק עם גולגולת ארוכה וצרה. איזה תפר כנראה נסגר מוקדם?", o: ["הסגיטלי", "הכלילי", "הלמדואידי בצד אחד", "אף תפר"], a: 0,
        e: "סגירה מוקדמת של התפר הסגיטלי (57% מהמקרים) גורמת לגולגולת ארוכה וצרה (scaphocephaly).", c: [{ s: "EMB", p: 177, q: "Early closure of the sagittal suture (57% of cases)" }] },
      { sec: "מומי גולגולת ודיספלזיות של השלד", q: "מה הגמדות השכיחה ביותר?", o: ["אכונדרופלזיה", "דיספלזיה תנטופורית", "היפוכונדרופלזיה", "אקרומגליה"], a: 0,
        e: "אכונדרופלזיה, 1 ל־26,000 לידות חי, אוטוזומלית דומיננטית; 80% ספורדיים.", c: [{ s: "EMB", p: 179, q: "the most common form of dwarfism" }] }
    ]
  },
  {
    id: "limbs", unit: 1, src: "EMB", draft: 1, title: "הגפיים, עמוד השדרה והצלעות", pages: "EMB 180–197",
    concept: {
      what: "הגפיים מתחילות כניצנים בדופן הגוף בסוף השבוע הרביעי, והאצבעות נפרדות במות תאים מתוכנן. עמוד השדרה והצלעות נוצרים מהסקלרוטומים של הסומיטים.",
      why: "השבועות הרביעי והחמישי הם התקופה הרגישה ביותר למומי גפיים מטרטוגנים (כמו תלידומיד). מיילדת בודקת ביילוד אצבעות, כפות רגליים, מפרקי ירך ועמוד שדרה.",
      c: [{ s: "EMB", p: 180, q: "limb buds become visible as outpocketings" }, { s: "EMB", p: 191, q: "the most sensitive period for teratogen-induced limb malformations" }]
    },
    lesson: [
      { h: "גדילת הגפיים והתפתחותן", fig: "limbtl", covers: ["Limbs", "LIMB GROWTH AND DEVELOPMENT"], pts: [
        { t: "בסוף השבוע הרביעי ניצני הגפיים נראים כבליטות בדופן הגוף. במרכזם מזנכים מהשכבה הסומטית של מזודרם הצד (העצמות ורקמת החיבור), מכוסים באקטודרם.", c: [{ s: "EMB", p: 180, q: "limb buds become visible as outpocketings" }, { s: "EMB", p: 181, q: "consist of a mesenchymal core derived from the somatic layer" }, { s: "EMB", p: 183, fig: "8.12" }] },
        { t: "האקטודרם בקצה מתעבה ויוצר את הרכס האקטודרמי הקודקודי (AER, apical ectodermal ridge). הוא שומר על המזנכים שלידו כאזור של תאים לא ממוינים שמתחלקים מהר: אזור ההתקדמות (progress zone). תאים רחוקים מהרכס מתמיינים לסחוס ולשריר, ולכן הגף מתפתחת מהגוף כלפי חוץ.", c: [{ s: "EMB", p: 181, q: "forms the apical ectodermal ridge (AER)" }, { s: "EMB", p: 181, q: "development of the limb proceeds proximodistally" }] },
        { t: "בשבוע השישי קצות הניצנים משתטחים לכפות ידיים ורגליים. האצבעות נוצרות כשמות תאים מחלק את הרכס לחמישה חלקים, ורקמה בין קרני האצבעות מתה. הרגל מפגרת אחרי היד ביום או יומיים.", c: [{ s: "EMB", p: 181, q: "In 6-week-old embryos the terminal portion of the limb buds becomes flattened" }, { s: "EMB", p: 183, q: "Fingers and toes are formed when cell death in the AER" }, { s: "EMB", p: 185, fig: "8.14" }] },
        { t: "בשבוע השביעי להיריון (כך בספר) הגפיים מסתובבות בכיוונים הפוכים: היד 90 מעלות החוצה (האגודל בצד החיצוני), והרגל כ־90 מעלות פנימה (הבוהן בצד הפנימי).", c: [{ s: "EMB", p: 183, q: "during the seventh week of gestation the limbs rotate in opposite directions" }] },
        { t: "עד השבוע השישי נוצרים מודלים ראשונים של סחוס היאליני. מפרקים נוצרים במקום שבו יצירת הסחוס נעצרת, וחלל המפרק נפתח במות תאים. WNT14 נראה כאות המשרה.", c: [{ s: "EMB", p: 183, q: "By the 6th week of development the first hyaline cartilage models" }, { s: "EMB", p: 183, q: "WNT14 appears to be the inductive signal" }, { s: "EMB", p: 184, fig: "8.13" }] },
        { t: "ההתגרמות התוך־סחוסית מתחילה בסוף התקופה העוברית. עד השבוע ה־12 יש מרכזי התגרמות ראשוניים בכל העצמות הארוכות. בלידה גוף העצם (diaphysis) מתגרם לגמרי, והקצוות (epiphyses) עדיין סחוסיים.", c: [{ s: "EMB", p: 184, q: "present in all long bones of the limbs by the 12th week of development" }, { s: "EMB", p: 184, q: "At birth the diaphysis of the bone is usually completely ossified" }] },
        { t: "אחרי הלידה מופיעים מרכזי התגרמות בקצוות. ביניהם לבין גוף העצם נשארת לוחית סחוס, לוחית הגדילה (epiphyseal plate), שאחראית להתארכות העצם. כשהעצם מגיעה לאורכה המלא הלוחית נעלמת.", c: [{ s: "EMB", p: 185, q: "plays an important role in growth in the length of the bones" }, { s: "EMB", p: 186, fig: "8.15" }] }
      ] },
      { h: "בקרה מולקולרית של התפתחות הגפיים", covers: ["MOLECULAR REGULATION OF LIMB DEVELOPMENT"], pts: [
        { t: "גני HOX קובעים את מיקום הגפיים לאורך הגוף. FGF-10 ממזודרם הצד מתחיל את צמיחת הגף, ו־BMP באקטודרם הבטני משרה את הרכס הקודקודי. אחרי שנוצר, הרכס מפריש FGF-4 ו־FGF-8 ששומרים על אזור ההתקדמות.", c: [{ s: "EMB", p: 186, q: "Limb outgrowth, which occurs first, is initiated by FGF-10" }, { s: "EMB", p: 187, q: "it expresses FGF-4 and FGF-8, which maintain the progress zone" }] },
        { t: "הציר הקדמי־אחורי (מהאגודל לזרת) נקבע באזור הפעילות המקטבת (ZPA, zone of polarizing activity) בגבול האחורי של הגף. התאים מייצרים חומצה רטינואית (ויטמין A), שמפעילה את SHH. ביטוי לא תקין בצד הקדמי גורם לכפילות של מבני הגף כבבואת מראה.", c: [{ s: "EMB", p: 187, q: "Patterning of the anteroposterior axis of the limb is regulated by the zone of polarizing activity" }, { s: "EMB", p: 187, q: "results in a mirror image duplication of limb structures" }] },
        { t: "הציר הגבי־בטני: WNT7a באקטודרם הגבי משרה LMX1 במזנכים, שקובע את הצד הגבי. גני HOXA ו־HOXD קובעים את סוג העצמות וצורתן. TBX5 מסמן יד ו־TBX4 רגל.", c: [{ s: "EMB", p: 187, q: "LMX1 specifies cells to be dorsal" }, { s: "EMB", p: 189, q: "TBX5 (forelimbs) and TBX4 (hindlimbs)" }] }
      ] },
      { h: "גיל העצם ומומי גפיים", fig: "limbdef", covers: ["Bone Age", "Limb Defects"], pts: [
        { t: "רדיולוגים קובעים גיל עצם לפי הופעת מרכזי ההתגרמות, בעיקר בכפות הידיים ובשורשי הידיים. בדיקת עצמות העובר באולטרסאונד נותנת מידע על גדילת העובר ועל גיל ההיריון.", c: [{ s: "EMB", p: 189, q: "Prenatal analysis of fetal bones by ultrasonography provides information" }] },
        { t: "מומי גפיים: כ־6 ל־10,000 לידות חי (3.4 ביד ו־1.1 ברגל, כפי שבספר). לעתים קרובות הם מלווים במומים בפנים, בלב ובמערכת השתן והמין.", c: [{ s: "EMB", p: 189, q: "Limb malformations occur in approximately 6/10,000 live births" }] },
        { t: "היעדר חלקי של גף (meromelia) או מלא (amelia). בפוקומליה (phocomelia) העצמות הארוכות חסרות וכפות הידיים והרגליים מחוברות לגוף. במיקרומליה (micromelia) כל החלקים קיימים אבל קצרים.", c: [{ s: "EMB", p: 189, q: "partial (meromelia) or complete absence (amelia)" }, { s: "EMB", p: 190, fig: "8.18" }] },
        { t: "תלידומיד (thalidomide), תרופה נגד בחילות ולשינה, גרם בשנים 1957–1962 לתסמונת של היעדר או עיוות של העצמות הארוכות, אטרזיה של המעי ומומי לב. התקופה הרגישה ביותר למומי גפיים מטרטוגנים: השבועות הרביעי והחמישי להתפתחות.", c: [{ s: "EMB", p: 189, q: "Many mothers of these infants had taken thalidomide" }, { s: "EMB", p: 191, q: "the most sensitive period for teratogen-induced limb malformations" }] },
        { t: "פולידקטיליה (polydactyly): אצבעות נוספות, לרוב דו־צדדיות; יכולה להיות תורשתית דומיננטית או מטרטוגנים. היעדר אצבע (ectrodactyly) בדרך כלל חד־צדדי. סינדקטיליה (syndactyly): איחוי אצבעות, כשהרקמה ביניהן לא מתה, ב־1 ל־2000 לידות.", c: [{ s: "EMB", p: 191, q: "Polydactyly can be inherited as a dominant trait" }, { s: "EMB", p: 191, q: "In 1/2000 births this fails to occur" }, { s: "EMB", p: 191, fig: "8.19" }] },
        { t: "יד או רגל שסועה (lobster claw): שסע בין המסרק השני לרביעי. מוטציות ב־HOXA13: תסמונת יד־רגל־איברי מין (hand-foot-genital), עם רחם דו־קרני או כפול בבנות והיפוספדיאס בבנים. מוטציות ב־HOXD13: סינדקטיליה ופולידקטיליה יחד.", c: [{ s: "EMB", p: 192, q: "Cleft hand and foot (lobster claw deformity)" }, { s: "EMB", p: 192, q: "Mutations in HOXA13 result in hand-foot-genital syndrome" }] },
        { t: "כף רגל קלובית (clubfoot): כף הרגל פונה פנימה, בעיקר בבנים; לפעמים תורשתית, ולפעמים ממנח לא תקין ברחם. היעדר או חסר של עצם החישור (radius) הוא בדרך כלל גנטי ומלווה במומים אחרים.", c: [{ s: "EMB", p: 192, q: "Clubfoot usually accompanies syndactyly" }, { s: "EMB", p: 192, q: "Congenital absence or deficiency of the radius" }] },
        { t: "רצועות אמניון (amniotic bands) עלולות לגרום לטבעות לחץ ולקטיעה של גפיים או אצבעות. מקורן לא ברור: הידבקויות בין האמניון לעובר, או קרעים באמניון שמקיפים חלק מהעובר.", c: [{ s: "EMB", p: 192, q: "Amniotic bands may cause ring constrictions and amputations" }, { s: "EMB", p: 192, fig: "8.20" }] },
        { t: "פריקת ירך מולדת (congenital hip dislocation): תת־התפתחות של מכתש הירך וראש עצם הירך. שכיחה יחסית, בעיקר בבנות. הפריקה לרוב אחרי הלידה, אבל השינוי בעצמות מתפתח לפני הלידה. תינוקות רבים עם המום נולדו במצג עכוז, ולכן משערים שהמנח פוגע בהתפתחות המפרק. לעתים קרובות יש רפיון של קופסית המפרק.", c: [{ s: "EMB", p: 193, q: "Congenital hip dislocation consists of underdevelopment of the acetabulum" }, { s: "EMB", p: 193, q: "Since many babies with congenital hip dislocation are breech deliveries" }] }
      ] },
      { h: "עמוד השדרה, הצלעות ועצם החזה", covers: ["Vertebral Column", "Vertebral Defects", "Ribs and Sternum"], pts: [
        { t: "בשבוע הרביעי תאי הסקלרוטום מקיפים את חוט השדרה ואת המיתר. החצי התחתון של כל סקלרוטום מתעבה ומתאחד עם החצי העליון של הסקלרוטום שמתחתיו, ויחד הם יוצרים גוף חוליה. לכן החוליה בין־מקטעית. גני HOX קובעים את צורת החוליות.", c: [{ s: "EMB", p: 193, q: "During the fourth week of development, cells of the sclerotomes shift their position" }, { s: "EMB", p: 194, q: "vertebra becomes intersegmental" }, { s: "EMB", p: 193, fig: "8.21" }] },
        { t: "התאים שבין שני חצאי הסקלרוטום יוצרים את הדיסקוס. המיתר נעלם באזור גופי החוליות, אבל נשאר בדיסקוס ויוצר את הגרעין המוגלתי (nucleus pulposus), שמוקף בטבעת הסיבית (annulus fibrosus).", c: [{ s: "EMB", p: 194, q: "it persists and enlarges in the region of the intervertebral disc" }] },
        { t: "בגלל הסידור החדש, המיוטומים מגשרים על הדיסקים ויכולים להזיז את עמוד השדרה. העורקים הבין־מקטעיים עוברים מעל גופי החוליות, ועצבי השדרה יוצאים ליד הדיסקים דרך הנקבים הבין־חולייתיים.", c: [{ s: "EMB", p: 194, q: "this alteration gives them the capacity to move the spine" }] },
        { t: "מומים: איחוי א־סימטרי של שתי חוליות או חצי חוליה חסרה גורמים לעקמת (scoliosis). מספר החוליות משתנה לעתים קרובות. בתסמונת קליפל־פייל (Klippel-Feil) יש פחות חוליות צוואר, ואחרות מאוחות.", c: [{ s: "EMB", p: 194, q: "a cause of scoliosis (lateral curving of the spine)" }, { s: "EMB", p: 194, q: "These patients have fewer than normal cervical vertebrae" }] },
        { t: "שדרה שסועה (spina bifida): איחוי חסר של קשתות החוליות. בצורה הסמויה הפגם מכוסה בעור ואין חסר נוירולוגי. בצורה הציסטית הצינור העצבי לא נסגר ורקמת עצב חשופה. 1 ל־1000 לידות; בהרבה מקרים ניתן למנוע בחומצה פולית לפני ההתעברות. אולטרסאונד מזהה אותה, ואם יש רקמה חשופה, ניקור מי שפיר מראה AFP מוגבר (ראו פרק 19).", c: [{ s: "EMB", p: 194, q: "known as cleft vertebra (spina bifida)" }, { s: "EMB", p: 194, q: "amniocentesis can detect elevated levels" }, { s: "EMB", p: 195, fig: "8.22" }] },
        { t: "הצלעות נוצרות מהזיזים הצלעיים של חוליות החזה, כלומר מהסקלרוטום. עצם החזה (sternum) מתפתחת בנפרד, במזודרם הסומטי של דופן הגוף הקדמית, משתי רצועות שמתאחות.", c: [{ s: "EMB", p: 195, q: "Ribs form from costal processes of thoracic vertebrae" }, { s: "EMB", p: 195, q: "The sternum develops independently in somatic mesoderm" }] }
      ] },
      { h: "סיכום פרק 8 ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "השלד מתפתח ממזנכים מהמזודרם ומציצת העצבים. עצמות שטוחות מתגרמות בהתגרמות קרומית; רוב העצמות עוברות מודל סחוס והתגרמות תוך־סחוסית.", c: [{ s: "EMB", p: 195, q: "The skeletal system develops from mesenchyme" }] },
        { t: "ציצת העצבים יוצרת את הפנים, את רוב כיפת הגולגולת ואת החלק שלפני המיתר בבסיס הגולגולת; המזודרם הפראקסיאלי את השאר. הרכס הקודקודי מכוון את צמיחת הגפיים, ואזור הפעילות המקטבת את הציר הקדמי־אחורי.", c: [{ s: "EMB", p: 195, q: "Neural crest cells form the face, most of the cranial vault" }, { s: "EMB", p: 196, q: "and the ZPA controls anteroposterior patterning" }] },
        { t: "שאלות לתרגול מהספר: למה התפרים בגולגולת חשובים ובאילו מומים הם מעורבים; האם לבדוק מומים נוספים אצל תינוק עם היעדר עצם החישור או מומי אצבעות; ומה מקור העקמת.", c: [{ s: "EMB", p: 196, q: "Why are cranial sutures important" }] },
        { t: "התשובות אינן בעותק הספר. רמזים מהפרק: התפרים בעמודים 174 ו־177; מומי גפיים שמלווים בתסמונות בעמודים 189 ו־192; עקמת בעמוד 194.", c: [{ s: "EMB", p: 174, q: "Sutures and fontanelles allow the bones of the skull to overlap" }, { s: "EMB", p: 189, q: "These defects are often associated with other birth defects" }, { s: "EMB", p: 194, q: "a cause of scoliosis (lateral curving of the spine)" }] }
      ] }
    ],
    quiz: [
      { sec: "גדילת הגפיים והתפתחותן", q: "מתי מופיעים ניצני הגפיים?", o: ["בסוף השבוע הרביעי", "בשבוע השני", "בשבוע ה־12", "בחודש הרביעי"], a: 0,
        e: "בסוף השבוע הרביעי ניצני הגפיים נראים כבליטות בדופן הגוף.", c: [{ s: "EMB", p: 180, q: "limb buds become visible as outpocketings" }] },
      { sec: "גדילת הגפיים והתפתחותן", q: "איך נפרדות האצבעות?", o: ["במות תאים ברכס הקודקודי וברקמה שבין קרני האצבעות", "בגדילה של עור בין האצבעות", "בלחץ של מי השפיר", "בהתגרמות"], a: 0,
        e: "מות תאים מחלק את הרכס לחמישה, והרקמה בין קרני האצבעות מתה.", c: [{ s: "EMB", p: 183, q: "Fingers and toes are formed when cell death in the AER" }] },
      { sec: "גדילת הגפיים והתפתחותן", q: "מה מצב העצמות הארוכות בלידה?", o: ["גוף העצם מתגרם; הקצוות עדיין סחוסיים", "כולן עדיין סחוס", "כולן מתגרמות לגמרי", "רק הקצוות מתגרמים"], a: 0,
        e: "בלידה גוף העצם מתגרם בדרך כלל לגמרי, והקצוות מתגרמים אחר כך.", c: [{ s: "EMB", p: 184, q: "At birth the diaphysis of the bone is usually completely ossified" }] },
      { sec: "גיל העצם ומומי גפיים", q: "מהי התקופה הרגישה ביותר למומי גפיים מטרטוגנים?", o: ["השבועות הרביעי והחמישי להתפתחות", "השבועות 12 עד 16", "השליש השלישי", "השבוע הראשון"], a: 0,
        e: "לפי הספר, התקופה הרגישה ביותר היא השבועות הרביעי והחמישי.", c: [{ s: "EMB", p: 191, q: "the most sensitive period for teratogen-induced limb malformations" }] },
      { sec: "גיל העצם ומומי גפיים", q: "איזה מצג קשור לפריקת ירך מולדת, לפי הספר?", o: ["מצג עכוז", "מצג ראש", "מצג פנים", "מצג רוחבי"], a: 0,
        e: "תינוקות רבים עם פריקת ירך מולדת נולדו במצג עכוז, ומשערים שהמנח פוגע בהתפתחות המפרק.", c: [{ s: "EMB", p: 193, q: "Since many babies with congenital hip dislocation are breech deliveries" }] },
      { sec: "עמוד השדרה, הצלעות ועצם החזה", q: "ממה נוצר הגרעין המוגלתי של הדיסקוס?", o: ["מהמיתר", "מציצת העצבים", "מהמיוטום", "מעצם החזה"], a: 0,
        e: "המיתר נעלם בגופי החוליות אבל נשאר בדיסקוס ויוצר את הגרעין המוגלתי.", c: [{ s: "EMB", p: 194, q: "it persists and enlarges in the region of the intervertebral disc" }] }
    ]
  },
  {
    id: "muscles", unit: 1, src: "EMB", draft: 1, title: "מערכת השרירים", pages: "EMB 199–208",
    concept: {
      what: "רוב השרירים נוצרים מהמזודרם: שרירי השלד מהסומיטים ומהסומיטומרים, שריר הלב ורוב השריר החלק מהמזודרם הקרביי. כמה שרירים חלקים נוצרים דווקא מאקטודרם.",
      why: "מאותם מקטעים נוצרים גם שרירי רצפת האגן ושרירי פי הטבעת, שהמיילדת עוסקת בהם בלידה. בבדיקת היילוד היא עשויה לזהות היעדר שריר, כמו בתסמונת פולנד או בתסמונת \"בטן שזיף\".",
      c: [{ s: "EMB", p: 199, q: "the muscular system develops from the mesodermal germ layer" }, { s: "EMB", p: 202, q: "form the pelvic diaphragm and striated muscles of the anus" }]
    },
    lesson: [
      { h: "שרירי השלד: מהסומיט לסיב השריר", fig: "musclesrc", covers: ["Muscular System", "Striated Skeletal Musculature", "Molecular Regulation of Muscle Development"], pts: [
        { t: "שרירי השלד נוצרים מהמזודרם הפראקסיאלי: סומיטים מאזור העורף עד העצה, וסומיטומרים בראש. השריר החלק נוצר מהמזודרם הקרביי סביב המעי, ומהאקטודרם (שרירי האישון, בלוטת החלב ובלוטות הזיעה). שריר הלב מהמזודרם הקרביי סביב צינור הלב.", c: [{ s: "EMB", p: 199, q: "Skeletal muscle is derived from paraxial mesoderm" }, { s: "EMB", p: 199, q: "Cardiac muscle is derived from splanchnic mesoderm surrounding the heart tube" }] },
        { t: "בכל סומיט יש שני אזורים שיוצרים שריר. האזור הגבי־צדי מבטא את הגן MYO-D ונודד ליצירת שרירי הגפיים ודופן הגוף (hypomeric). האזור הגבי־פנימי מבטא MYF5, נודד מתחת לדרמטום ויוצר את המיוטום (myotome): שרירי הגב (epimeric).", c: [{ s: "EMB", p: 199, q: "It expresses the muscle-specific gene MYO-D" }, { s: "EMB", p: 199, q: "which expresses the muscle-specific gene MYF5" }, { s: "EMB", p: 200, fig: "9.1" }] },
        { t: "תאי האב, המיובלסטים (myoblasts), מתאחים לסיבי שריר ארוכים עם הרבה גרעינים. עד סוף החודש השלישי מופיעים הפסים האופייניים לשריר שלד. בראש יש שבעה סומיטומרים, שאינם מתחלקים לסקלרוטום ולדרמומיוטום.", c: [{ s: "EMB", p: 201, q: "by the end of the third month, cross-striations typical of skeletal muscle appear" }] },
        { t: "בקרה: BMP4 ואולי FGF ממזודרם הצד, יחד עם חלבוני WNT מהאקטודרם, מפעילים MYO-D באזור הגבי־צדי. WNT מהצינור העצבי מפעיל MYF5 באזור הגבי־פנימי. שני הגנים שייכים למשפחת MYO-D ומפעילים גנים שמובילים ליצירת סיבי שריר.", c: [{ s: "EMB", p: 201, q: "signal the dorsolateral cells of the somite to express the muscle-specific gene MYO-D" }, { s: "EMB", p: 201, fig: "9.2" }] }
      ] },
      { h: "דפוס השרירים ושרירי הגוף", covers: ["Patterning of Muscles", "Derivatives of Precursor Muscle Cells"], pts: [
        { t: "רקמת החיבור שאליה נודדים המיובלסטים קובעת את דפוס השרירים. בראש היא מציצת העצבים; בצוואר ובעורף מהסומיטים; בדופן הגוף ובגפיים מהמזודרם הסומטי.", c: [{ s: "EMB", p: 202, q: "Patterns of muscle formation are controlled by connective tissue" }] },
        { t: "עד סוף השבוע החמישי תאי השריר מתחלקים לחלק גבי קטן, האפימר (epimere), ולחלק בטני גדול, ההיפומר (hypomere). האפימר מעוצבב בענף האחורי של עצב השדרה, וההיפומר בענף הקדמי. העצב נשאר עם מקטע השריר שלו לאורך כל נדידתו.", c: [{ s: "EMB", p: 202, q: "By the end of the fifth week prospective muscle cells are collected into two parts" }, { s: "EMB", p: 202, q: "these nerves will remain with their original muscle segment" }, { s: "EMB", p: 203, fig: "9.3" }] },
        { t: "מהאפימר נוצרים שרירי היישור של עמוד השדרה. מההיפומר נוצרים שרירי הגפיים ודופן הגוף: בחזה, שלוש שכבות השרירים הבין־צלעיים; בבטן, השריר האלכסוני החיצוני, הפנימי והרוחבי. הצלעות שומרות על המבנה המקטעי בחזה; בבטן המקטעים מתאחים ליריעות גדולות.", c: [{ s: "EMB", p: 202, q: "Myoblasts of the epimeres form the extensor muscles of the vertebral column" }, { s: "EMB", p: 202, q: "In the abdominal wall these three muscle layers consist of the external oblique" }] },
        { t: "מהמקטעים המותניים נוצר השריר המרובע של המותן. מהמקטעים של העצה והזנב נוצרים סרעפת האגן (pelvic diaphragm) והשרירים המפוספסים של פי הטבעת.", c: [{ s: "EMB", p: 202, q: "form the pelvic diaphragm and striated muscles of the anus" }] },
        { t: "בקצה הבטני של ההיפומר נוצר עמוד שריר אורכי: השריר הישר של הבטן (rectus abdominis) ושרירי מתחת לעצם הלשון בצוואר. בחזה הוא נעלם בדרך כלל, ולפעמים נשאר כשריר הסטרנליס.", c: [{ s: "EMB", p: 203, q: "is represented by the rectus abdominis muscle in the abdominal region" }] }
      ] },
      { h: "שרירי הראש והגפיים", covers: ["Head Musculature", "Limb Musculature"], pts: [
        { t: "כל השרירים הרצוניים בראש נוצרים מהמזודרם הפראקסיאלי (סומיטומרים וסומיטים): הלשון, שרירי העין (פרט לשרירי הקשתית, מאקטודרם גביע העין) ושרירי קשתות הלוע. ציצת העצבים קובעת את הדפוס.", c: [{ s: "EMB", p: 203, q: "All voluntary muscles of the head region are derived from paraxial mesoderm" }, { s: "EMB", p: 204, tab: "9.1" }] },
        { t: "שרירי הגפיים מופיעים בשבוע השביעי כעיבוי מזנכים בבסיס ניצני הגפיים. הם מגיעים מתאים גביים־צדיים של הסומיטים שנדדו לגף, ומתפצלים לשרירים כופפים ולשרירים פושטים.", c: [{ s: "EMB", p: 203, q: "The first indication of limb musculature is observed in the seventh week" }, { s: "EMB", p: 204, fig: "9.4" }] },
        { t: "ניצן היד מול חמשת מקטעי הצוואר התחתונים ושני מקטעי החזה העליונים; ניצן הרגל מול ארבעת המקטעים המותניים התחתונים ושני מקטעי העצה העליונים. הענפים הגביים מתאחדים לעצב הרדיאלי (לפושטים), והבטניים לעצב האולנרי ולעצב המדיאני (לכופפים).", c: [{ s: "EMB", p: 204, q: "The upper limb buds lie opposite the lower five cervical" }, { s: "EMB", p: 206, q: "Thus the radial nerve, which supplies the extensor musculature" }, { s: "EMB", p: 205, fig: "9.5" }] },
        { t: "מגע מוקדם בין העצב לתאי השריר הכרחי להתמיינותם. עצבי השדרה מעצבבים גם את העור (דרמטומים), והסדר נשמר גם במבוגר.", c: [{ s: "EMB", p: 206, q: "is a prerequisite for their complete functional differentiation" }] },
        { t: "היעדר חלקי או מלא של שריר שכיח יחסית. דוגמה: היעדר של השריר החזי הגדול (Poland anomaly). גם השרירים palmaris longus, serratus anterior ו־quadratus femoris יכולים להיעדר באופן חלקי או מלא. היעדר של שרירי הבטן גורם לתסמונת \"בטן שזיף\" (prune belly syndrome): דופן דקה שדרכה רואים וממששים איברים, לרוב עם מומי דרכי השתן והשלפוחית.", c: [{ s: "EMB", p: 206, q: "Poland anomaly" }, { s: "EMB", p: 206, q: "Partial or complete absence of abdominal musculature results in" }, { s: "EMB", p: 207, fig: "9.7" }] }
      ] },
      { h: "שריר הלב והשריר החלק", covers: ["Cardiac Muscle", "Smooth Muscle"], pts: [
        { t: "שריר הלב נוצר מהמזודרם הקרביי סביב צינור הלב. המיובלסטים נצמדים זה לזה בחיבורים שיהפכו לדיסקים המשולבים (intercalated discs), אבל אינם מתאחים. מאוחר יותר צרורות מיוחדים יוצרים את סיבי פורקינייה (Purkinje fibers), מערכת ההולכה של הלב.", c: [{ s: "EMB", p: 207, q: "Myoblasts adhere to one another by special attachments" }, { s: "EMB", p: 207, q: "form the conducting system of the heart" }] },
        { t: "השריר החלק בדופן המעי נוצר מהמזודרם הקרביי; השריר החלק של כלי הדם מהמזודרם שליד האנדותל. שרירי האישון ושרירי בלוטות החלב והזיעה נוצרים מהאקטודרם.", c: [{ s: "EMB", p: 207, q: "Sphincter and dilator muscles of the pupil and muscle tissue in the mammary gland" }] }
      ] },
      { h: "סיכום פרק 9 ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "רוב השרירים מהמזודרם. שרירי השלד מהסומיטים (שלד הציר, דופן הגוף והגפיים) ומהסומיטומרים (הראש). שריר הלב ורוב השריר החלק מהמזודרם הקרביי; שרירי האישון, בלוטות החלב והזיעה מהאקטודרם.", c: [{ s: "EMB", p: 208, q: "Most muscles arise from the mesoderm" }] },
        { t: "שאלות לתרגול מהספר: משני אילו אזורים בסומיט נוצרים השרירים ומה נוצר מכל אחד; יילודה שהפטמה הימנית נמוכה מהשמאלית וקפל בית השחי הקדמי הימני כמעט חסר; באיזו רקמה תלוי דפוס השרירים; ולמה העצב הפרני מעצבב את הסרעפת אף שמקורו בצוואר.", c: [{ s: "EMB", p: 208, q: "In examining a newborn female, you note that her right nipple is lower" }] },
        { t: "התשובות אינן בעותק הספר. רמזים מהפרק: שני אזורי הסומיט בעמוד 199; היעדר השריר החזי הגדול בעמוד 206; רקמת החיבור בעמוד 202; העצב הפרני והסרעפת בפרק 10.", c: [{ s: "EMB", p: 199, q: "It expresses the muscle-specific gene MYO-D" }, { s: "EMB", p: 206, q: "Poland anomaly" }, { s: "EMB", p: 202, q: "Patterns of muscle formation are controlled by connective tissue" }] }
      ] }
    ],
    quiz: [
      { sec: "שרירי השלד: מהסומיט לסיב השריר", q: "מאיזו רקמה נוצרים שרירי השלד?", o: ["מהמזודרם הפראקסיאלי (סומיטים וסומיטומרים)", "מהמזודרם הקרביי", "מהאקטודרם", "מציצת העצבים"], a: 0,
        e: "שרירי השלד מהסומיטים ומהסומיטומרים; שריר הלב והשריר החלק של המעי מהמזודרם הקרביי.", c: [{ s: "EMB", p: 199, q: "Skeletal muscle is derived from paraxial mesoderm" }] },
      { sec: "שרירי השלד: מהסומיט לסיב השריר", q: "מתי מופיעים הפסים האופייניים בשריר השלד?", o: ["עד סוף החודש השלישי", "בשבוע הרביעי", "בחודש השמיני", "אחרי הלידה"], a: 0,
        e: "המיובלסטים מתאחים לסיבים, ועד סוף החודש השלישי מופיעים הפסים.", c: [{ s: "EMB", p: 201, q: "by the end of the third month, cross-striations typical of skeletal muscle appear" }] },
      { sec: "דפוס השרירים ושרירי הגוף", q: "מאילו מקטעים נוצרת סרעפת האגן?", o: ["מקטעי העצה והזנב", "מקטעי הצוואר", "מקטעי החזה", "הסומיטומרים של הראש"], a: 0,
        e: "ההיפומרים של מקטעי העצה והזנב יוצרים את סרעפת האגן ואת השרירים המפוספסים של פי הטבעת.", c: [{ s: "EMB", p: 202, q: "form the pelvic diaphragm and striated muscles of the anus" }] },
      { sec: "דפוס השרירים ושרירי הגוף", q: "מה קובע את דפוס השרירים?", o: ["רקמת החיבור שאליה נודדים המיובלסטים", "העצמות", "כלי הדם", "האקטודרם"], a: 0,
        e: "רקמת החיבור (מציצת העצבים בראש, מהסומיטים או מהמזודרם הסומטי בגוף) קובעת את הדפוס.", c: [{ s: "EMB", p: 202, q: "Patterns of muscle formation are controlled by connective tissue" }] },
      { sec: "שרירי הראש והגפיים", q: "מה מאפיין את תסמונת \"בטן שזיף\"?", o: ["היעדר שרירי הבטן, לרוב עם מומי דרכי השתן", "היעדר השריר החזי הגדול", "עודף שריר", "בקע טבורי"], a: 0,
        e: "דופן הבטן דקה מאוד בגלל היעדר השרירים, ולעתים קרובות יש מומים בדרכי השתן ובשלפוחית.", c: [{ s: "EMB", p: 206, q: "Partial or complete absence of abdominal musculature results in" }] },
      { sec: "שריר הלב והשריר החלק", q: "מאיזו שכבה נוצרים שרירי האישון?", o: ["אקטודרם", "מזודרם קרביי", "מזודרם פראקסיאלי", "אנדודרם"], a: 0,
        e: "שרירי האישון ושרירי בלוטות החלב והזיעה נוצרים מהאקטודרם.", c: [{ s: "EMB", p: 207, q: "Sphincter and dilator muscles of the pupil and muscle tissue in the mammary gland" }] }
    ]
  },
  {
    id: "cavities", unit: 1, src: "EMB", draft: 1, title: "חללי הגוף והסרעפת", pages: "EMB 211–221",
    concept: {
      what: "חלל הגוף נוצר כסדק בתוך מזודרם הצד. קיפול העובר סוגר אותו, וקרומים וסרעפת מחלקים אותו לחלל קרום הלב, שני חללי הצדר וחלל הבטן.",
      why: "בקע סרעפתי מולד שכיח (1 ל־2000) ועלול לגרום לריאות קטנות (היפופלסטיות); בפגם גדול התמותה 75%. מומי דופן הגוף מעלים את ה־AFP במי השפיר ומתגלים לפני הלידה.",
      c: [{ s: "EMB", p: 211, q: "The space bordered by these layers forms the intraembryonic cavity" }, { s: "EMB", p: 219, q: "one of the more common malformations in the newborn (1/2000)" }]
    },
    lesson: [
      { h: "היווצרות חלל הגוף ומומי דופן הגוף", covers: ["Body Cavities", "Formation of the Intraembryonic Cavity", "Body Wall Defects"], pts: [
        { t: "בסוף השבוע השלישי המזודרם בכל צד מתחלק לחלק פראקסיאלי, חלק ביניים ומזודרם הצד. סדקים במזודרם הצד מחלקים אותו לשכבה סומטית ולשכבה קרבית (splanchnic), והחלל ביניהן הוא חלל הגוף התוך־עוברי (intraembryonic cavity).", c: [{ s: "EMB", p: 211, q: "The space bordered by these layers forms the intraembryonic cavity" }, { s: "EMB", p: 212, fig: "10.1" }] },
        { t: "בהתחלה החלל פתוח לחלל שמחוץ לעובר. קיפול העובר מהראש לזנב ומהצדדים סוגר את הקשר, ונוצר חלל גדול מהחזה עד האגן.", c: [{ s: "EMB", p: 211, q: "In this manner a large intraembryonic cavity extending from the thoracic to the pelvic region forms" }, { s: "EMB", p: 213, fig: "10.2" }] },
        { t: "מומי דופן הגוף הקדמית יכולים לערב את הלב, איברי הבטן ואיברי השתן והמין. הם נובעים מכשל של אחד מארבעת הקפלים (ראשי, זנבי ושני צדיים) או מהתפתחות חסרה של השריר, העצם והעור.", c: [{ s: "EMB", p: 211, q: "Ventral body wall defects in the thorax or abdomen may involve the heart" }, { s: "EMB", p: 212, q: "Another cause of these defects is incomplete development of body wall structures" }] },
        { t: "עצם חזה שסועה (cleft sternum): שני פסי המזודרם של עצם החזה אינם מתאחים. לפעמים הלב בולט דרך הפגם ונמצא מחוץ לגוף (ectopia cordis). פנטלוגיה של קנטרל (Cantrell pentalogy): עצם חזה שסועה, לב מחוץ לגוף, אומפלוצלה, בקע סרעפתי קדמי ומומי לב.", c: [{ s: "EMB", p: 212, q: "Cleft sternum is a ventral body wall defect" }, { s: "EMB", p: 212, q: "creating a spectrum of abnormalities known as Cantrell" }, { s: "EMB", p: 214, fig: "10.3" }] },
        { t: "אומפלוצלה וגסטרוסכיזיס מתוארים בפרק 13. בפרק זה הספר מוסיף ששניהם מעלים את רמת ה־AFP במי השפיר, ולכן אפשר לגלות אותם לפני הלידה.", c: [{ s: "EMB", p: 212, q: "Omphalocele (Fig. 10.3B) is herniation of abdominal viscera" }, { s: "EMB", p: 213, q: "Both omphalocele and gastroschisis result in elevated levels" }] }
      ] },
      { h: "הקרומים הסרוזיים וחלל החזה", covers: ["Serous Membranes", "Diaphragm and Thoracic Cavity"], pts: [
        { t: "המזודרם הסומטי שמצפה את החלל יוצר את השכבה הקירית (parietal) של הקרומים הסרוזיים: הצפק, הצדר וקרום הלב. המזודרם הקרביי יוצר את השכבה הקרבית (visceral), שמכסה את איברי הבטן, הריאות והלב.", c: [{ s: "EMB", p: 216, q: "form the parietal layer of the serous membranes" }] },
        { t: "הספר משווה זאת לאצבע שנלחצת לתוך בלון: השכבה סביב האצבע היא השכבה הקרבית, ושאר הבלון השכבה הקירית. שתי השכבות רציפות בשורש האיבר. בבטן הקרומים נקראים צפק (peritoneum).", c: [{ s: "EMB", p: 219, q: "as if a finger were stuck into a balloon" }] },
        { t: "המחיצה הרוחבית (septum transversum), לוחית מזודרם עבה, אינה מפרידה לגמרי בין החזה לבטן. משני צדי המעי הקדמי נשארות תעלות קרום הלב־צפק (pericardioperitoneal canals), והריאות גדלות לתוכן.", c: [{ s: "EMB", p: 216, q: "leaves large openings, the pericardioperitoneal canals" }, { s: "EMB", p: 215, fig: "10.4" }] },
        { t: "הריאות מתרחבות לדופן הגוף, ודופן הגוף מתפצלת לדופן החזה ולקרומי הצדר־קרום הלב (pleuropericardial membranes), שבהם עוברים הוורידים הקרדינליים המשותפים והעצבים הפרניים. הקרומים מתאחים זה עם זה ועם שורש הריאות, וכך נוצרים חלל קרום הלב ושני חללי הצדר. במבוגר הקרומים הם קרום הלב הסיבי.", c: [{ s: "EMB", p: 216, q: "the pleuropericardial membranes, which are extensions of the pleuropericardial folds" }, { s: "EMB", p: 217, q: "the pleuropericardial membranes form the fibrous pericardium" }, { s: "EMB", p: 217, fig: "10.5" }] }
      ] },
      { h: "היווצרות הסרעפת ובקע סרעפתי", fig: "diaphragm", covers: ["Formation of the Diaphragm", "Diaphragmatic Hernias"], pts: [
        { t: "חללי הצדר עדיין פתוחים לחלל הבטן. קפלים בצורת סהר, הקפלים צדר־צפק (pleuroperitoneal folds), מופיעים בתחילת השבוע החמישי, ועד השבוע השביעי מתאחים עם המזנטריום של הוושט ועם המחיצה הרוחבית וסוגרים את הפתח.", c: [{ s: "EMB", p: 217, q: "by the seventh week they fuse with the mesentery of the esophagus" }, { s: "EMB", p: 218, fig: "10.6" }] },
        { t: "לסרעפת ארבעה מקורות: המחיצה הרוחבית (הגיד המרכזי), שני הקרומים צדר־צפק, רכיבי שריר מדופן הגוף, והמזנטריום של הוושט (שבו נוצרות רגלי הסרעפת).", c: [{ s: "EMB", p: 218, q: "Thus the diaphragm is derived from the following structures" }] },
        { t: "בהתחלה המחיצה הרוחבית נמצאת מול סומיטי הצוואר, ועצבים מהמקטעים C3, C4 ו־C5 גדלים לתוכה: העצבים הפרניים. עד השבוע השישי הסרעפת יורדת לגובה סומיטי החזה, כי החלק הגבי של העובר גדל מהר. בתחילת החודש השלישי חלק מהרצועות הגביות של הסרעפת יוצאות כבר מגובה החוליה המותנית הראשונה. לכן העצב הפרני, שמקורו בצוואר, מעצבב את הסרעפת ועובר בקרום הלב הסיבי.", c: [{ s: "EMB", p: 218, q: "nerve components of the third, fourth, and fifth cervical segments" }, { s: "EMB", p: 218, q: "by the sixth week the developing diaphragm is at the level of thoracic somites" }] },
        { t: "העצבים הפרניים נותנים לסרעפת עצבוב תנועתי ותחושתי. החלק ההיקפי, שמקורו בדופן החזה, מקבל, לפי הדעה המקובלת, סיבי תחושה גם מכמה עצבים בין־צלעיים תחתונים.", c: [{ s: "EMB", p: 218, q: "The phrenic nerves supply the diaphragm with its motor and sensory innervation" }] },
        { t: "בקע סרעפתי מולד (congenital diaphragmatic hernia), מהמומים השכיחים ביילוד (1 ל־2000): לרוב קרום צדר־צפק אחד או שניים לא סגרו את התעלה, וחלל הבטן וחלל הצדר רציפים לאורך הדופן האחורית. איברי בטן נכנסים לחלל הצדר. ב־85% עד 90% הבקע משמאל, ולחזה עשויים להיכנס לולאות מעי, הקיבה, הטחול וחלק מהכבד.", c: [{ s: "EMB", p: 219, q: "one of the more common malformations in the newborn (1/2000)" }, { s: "EMB", p: 219, q: "In 85 to 90% of cases the hernia is on the left side" }, { s: "EMB", p: 220, fig: "10.7" }] },
        { t: "איברי הבטן בחזה דוחפים את הלב קדימה ולוחצים על הריאות, שלרוב קטנות (היפופלסטיות). בפגם גדול התמותה גבוהה (75%) בגלל ריאות קטנות ולא מתפקדות.", c: [{ s: "EMB", p: 219, q: "A large defect is associated with a high rate of mortality (75%)" }] },
        { t: "בקע פראסטרנלי (parasternal hernia): חלק קטן משריר הסרעפת לא מתפתח, לרוב בחלק הקדמי. שק צפק קטן עם לולאות מעי נכנס לחזה בין החלק של עצם החזה לחלק של הצלעות בסרעפת, והבקע עשוי להתגלות רק כשהילד בן כמה שנים. בקע ושטי (esophageal hernia) מיוחס לוושט קצר מלידה: חלקים עליונים של הקיבה נשארים בחזה, והקיבה מוצרת בגובה הסרעפת.", c: [{ s: "EMB", p: 219, q: "is a parasternal hernia" }, { s: "EMB", p: 219, q: "esophageal hernia, is thought to be due to congenital shortness of the esophagus" }] }
      ] },
      { h: "סיכום פרק 10 ושאלות לתרגול", covers: ["SUMMARY", "Problems to Solve"], pts: [
        { t: "חלל הגוף נוצר בסוף השבוע השלישי מסדקים במזודרם הצד, ובעקבות הקיפול משתרע מהחזה עד האגן. השכבה הסומטית יוצרת את השכבה הקירית של הקרומים הסרוזיים, והקרבית את השכבה הקרבית.", c: [{ s: "EMB", p: 219, q: "At the end of the third week, intercellular clefts appear" }] },
        { t: "הסרעפת מחלקת בין החזה לבטן, מארבעה מקורות. קרומי הצדר־קרום הלב מחלקים את החזה לחלל קרום הלב ולשני חללי הצדר.", c: [{ s: "EMB", p: 219, q: "The diaphragm divides the body cavity into the thoracic and peritoneal cavities" }, { s: "EMB", p: 221, q: "The thoracic cavity is divided into the pericardial cavity and two pleural cavities" }] },
        { t: "שאלות לתרגול מהספר: יילוד שאינו נושם, ובנתיחה פגם גדול בסרעפת משמאל עם קיבה ומעיים בחזה וריאות קטנות; ויילוד עם פגם גדול לצד הטבור שדרכו בולט המעי בלי כיסוי אמניון.", c: [{ s: "EMB", p: 221, q: "A newborn infant cannot breathe and soon dies" }] },
        { t: "התשובות אינן בעותק הספר. רמזים מהפרק: בקע סרעפתי בעמוד 219; גסטרוסכיזיס בעמודים 213 ו־216.", c: [{ s: "EMB", p: 219, q: "one of the more common malformations in the newborn (1/2000)" }, { s: "EMB", p: 216, q: "Unlike omphalocele, gastroschisis is not associated with chromosome abnormalities" }] }
      ] }
    ],
    quiz: [
      { sec: "היווצרות חלל הגוף ומומי דופן הגוף", q: "בין אילו שכבות נוצר חלל הגוף התוך־עוברי?", o: ["השכבה הסומטית והשכבה הקרבית של מזודרם הצד", "האקטודרם והאנדודרם", "המזודרם הפראקסיאלי ומזודרם הביניים", "האמניון ושק החלמון"], a: 0,
        e: "סדקים במזודרם הצד מחלקים אותו לשתי שכבות, והחלל ביניהן הוא חלל הגוף.", c: [{ s: "EMB", p: 211, q: "The space bordered by these layers forms the intraembryonic cavity" }] },
      { sec: "הקרומים הסרוזיים וחלל החזה", q: "מאיזו שכבה נוצרת השכבה הקרבית של הצדר שמכסה את הריאה?", o: ["המזודרם הקרביי (splanchnic)", "המזודרם הסומטי", "האקטודרם", "האנדודרם"], a: 0,
        e: "השכבה הקרבית מהמזודרם הקרביי; השכבה הקירית מהמזודרם הסומטי.", c: [{ s: "EMB", p: 216, q: "form the parietal layer of the serous membranes" }] },
      { sec: "היווצרות הסרעפת ובקע סרעפתי", q: "מה יוצר את הגיד המרכזי של הסרעפת?", o: ["המחיצה הרוחבית", "הקרומים צדר־צפק", "המזנטריום של הוושט", "שרירי דופן הגוף"], a: 0,
        e: "המחיצה הרוחבית יוצרת את הגיד המרכזי; המזנטריום של הוושט את רגלי הסרעפת.", c: [{ s: "EMB", p: 218, q: "Thus the diaphragm is derived from the following structures" }] },
      { sec: "היווצרות הסרעפת ובקע סרעפתי", q: "למה העצב הפרני יוצא מהצוואר (C3–C5)?", o: ["המחיצה הרוחבית הייתה מול סומיטי הצוואר וירדה אחר כך", "הסרעפת נוצרת בצוואר ונשארת שם", "העצב נודד מהחזה לצוואר", "מקרה"], a: 0,
        e: "העצבים גדלו למחיצה כשהייתה מול הצוואר; עד השבוע השישי הסרעפת ירדה לגובה החזה.", c: [{ s: "EMB", p: 218, q: "nerve components of the third, fourth, and fifth cervical segments" }] },
      { sec: "היווצרות הסרעפת ובקע סרעפתי", q: "באיזה צד נמצא בקע סרעפתי מולד ברוב המקרים?", o: ["משמאל (85% עד 90%)", "מימין", "בשני הצדדים באותה מידה", "באמצע"], a: 0,
        e: "ב־85% עד 90% הבקע משמאל, ואיברי בטן נכנסים לחלל הצדר השמאלי.", c: [{ s: "EMB", p: 219, q: "In 85 to 90% of cases the hernia is on the left side" }] },
      { sec: "היווצרות הסרעפת ובקע סרעפתי", q: "מה עיקר הסכנה בבקע סרעפתי גדול?", o: ["ריאות קטנות ולא מתפקדות", "חסימת מעי בלבד", "דימום", "צהבת"], a: 0,
        e: "איברי הבטן לוחצים על הריאות; בפגם גדול התמותה 75% בגלל היפופלזיה של הריאות.", c: [{ s: "EMB", p: 219, q: "A large defect is associated with a high rate of mortality (75%)" }] }
    ]
  },
  {
    id: "heart", unit: 1, src: "EMB", draft: 1, title: "הלב: מצינור ללב מקופל", pages: "EMB 223–235",
    concept: {
      what: "מערכת הדם מופיעה באמצע השבוע השלישי, כשדיפוזיה כבר אינה מספיקה לעובר. שני צינורות לב מתאחים לצינור אחד, והוא מתקפל ללולאה שממנה ייווצרו חדרי הלב.",
      why: "הלב הוא האיבר הראשון שפועל בעובר. הבנת היווצרותו מסבירה מומי לב, שהם הקבוצה הגדולה ביותר של מומים מולדים.",
      c: [{ s: "EMB", p: 223, q: "The vascular system appears in the middle of the" }, { s: "EMB", p: 242, q: "Heart and vascular abnormalities make up the largest category" }]
    },
    lesson: [
      { h: "השדה הלבבי וצינור הלב", fig: "hsegs", covers: ["Cardiovascular System", "Establishment of the Cardiogenic Field", "Formation and Position of the Heart Tube"], pts: [
        { t: "מערכת כלי הדם מופיעה באמצע השבוע השלישי, כשהעובר כבר אינו יכול לספק את צרכיו התזונתיים בדיפוזיה בלבד.", c: [{ s: "EMB", p: 223, q: "The vascular system appears in the middle of the" }] },
        { t: "תאי אב של הלב נמצאים באפיבלסט, ליד הפס הראשוני, ונודדים דרכו. קודם נודדים תאי מוצא הלב (outflow tract), ואחריהם לפי הסדר: חדר ימין, חדר שמאל והסינוס הוורידי (sinus venosus).", c: [{ s: "EMB", p: 223, q: "Cardiac progenitor cells lie in the epiblast" }] },
        { t: "התאים מתמקמים לפני הקרום הלועי־פומי (buccopharyngeal membrane) ובשכבה הספלנכנית של המזודרם הצדדי. האנדודרם של הלוע משרה אותם להפוך לתאי שריר לב (cardiac myoblasts).", c: [{ s: "EMB", p: 223, q: "by the underlying pharyngeal endoderm to form cardiac myoblasts" }] },
        { t: "איי דם (blood islands) יוצרים תאי דם וכלי דם בווסקולוגנזה. האיים מתאחדים לצינור בצורת פרסה, מצופה אנדותל ומוקף תאי שריר: השדה הלבבי (cardiogenic field). החלל שמעליו יהיה חלל קרום הלב (pericardial cavity).", c: [{ s: "EMB", p: 223, q: "This region is known as the cardiogenic field" }] },
        { t: "איי דם נוספים, משני צדי קו האמצע, יוצרים זוג כלי דם אורכיים: אבי העורקים הגביים (dorsal aortae).", c: [{ s: "EMB", p: 223, q: "These islands form a pair of longitudinal vessels, the dorsal aortae" }] },
        { t: "המוח גדל מהר מעל אזור הלב, והעובר מתקפל בכיוון הראש. לכן הלב וחלל קרום הלב עוברים קודם לאזור הצוואר ואחר כך לחזה.", c: [{ s: "EMB", p: 225, q: "move first to the cervical region" }, { s: "EMB", p: 226, fig: "11.2" }] },
        { t: "גם קיפול צדדי מתרחש. החלקים הזנביים של שני צינורות הלב מתאחים, פרט לקצותיהם. הלב נעשה צינור אחד: ציפוי אנדותל פנימי ושכבת שריר (myocardium) חיצונית.", c: [{ s: "EMB", p: 225, q: "the caudal regions of the paired cardiac primordia merge" }, { s: "EMB", p: 227, fig: "11.3" }] },
        { t: "הצינור מקבל דם ורידי בקוטב הזנבי, ומתחיל לשאוב דם בקוטב הראשי אל קשת אבי העורקים הראשונה ואל אבי העורקים הגבי.", c: [{ s: "EMB", p: 225, q: "begins to pump blood out of the first aortic arch" }] },
        { t: "בהתחלה הצינור מחובר לדופן הגבית של חלל קרום הלב בקפל, המזוקרדיום הגבי (dorsal mesocardium). מזוקרדיום גחוני לא נוצר. כשהגבי נעלם נוצר הסינוס הרוחבי של קרום הלב (transverse pericardial sinus).", c: [{ s: "EMB", p: 225, q: "No ventral mesocardium is ever formed" }] },
        { t: "לצינור הלב שלוש שכבות: אנדוקרדיום (endocardium), ציפוי פנימי; מיוקרדיום, דופן השריר; ואפיקרדיום (epicardium), הכיסוי החיצוני. האפיקרדיום יוצר את העורקים הכליליים (coronary arteries).", c: [{ s: "EMB", p: 225, q: "Thus the heart tube consists of three layers" }, { s: "EMB", p: 225, q: "This outer layer is responsible for formation of the coronary arteries" }] }
      ] },
      { h: "הלולאה הלבבית", covers: ["Formation of the Cardiac Loop"], pts: [
        { t: "ביום 23 צינור הלב ממשיך להתארך ומתכופף. החלק הראשי מתכופף קדימה, למטה וימינה, והחלק הפרוזדורי (הזנבי) זז אחורה, למעלה ושמאלה. כך נוצרת הלולאה הלבבית (cardiac loop), שמסתיימת ביום 28.", c: [{ s: "EMB", p: 225, q: "The heart tube continues to elongate and bend on day 23" }, { s: "EMB", p: 225, q: "It is complete by day 28" }, { s: "EMB", p: 230, fig: "11.6" }] },
        { t: "החלק הפרוזדורי יוצר פרוזדור משותף (common atrium). המעבר בין הפרוזדור לחדר נשאר צר: התעלה הפרוזדורית־חדרית (atrioventricular canal).", c: [{ s: "EMB", p: 227, q: "forms the atrioventricular canal" }] },
        { t: "הבולבוס (bulbus cordis): השליש הקרוב יוצר את החלק המרושת (trabeculated) של חדר ימין; החלק האמצעי, הקונוס (conus cordis), יוצר את דרכי היציאה של שני החדרים; החלק הרחוק, הטרונקוס (truncus arteriosus), יוצר את שורשי אבי העורקים ועורק הריאה.", c: [{ s: "EMB", p: 227, q: "This portion will form the trabeculated part of the right" }, { s: "EMB", p: 227, q: "the truncus arteriosus, will form the roots" }, { s: "EMB", p: 231, fig: "11.7" }] },
        { t: "המעבר בין החדר לבולבוס נשאר צר: הנקב הבין־חדרי הראשוני (primary interventricular foramen).", c: [{ s: "EMB", p: 227, q: "It is called the primary interventricular foramen" }] },
        { t: "הצינור מאורגן מהראש לזנב: קונוטרונקוס, חדר ימין, חדר שמאל ואזור הפרוזדורים. ככל הנראה גני הומאובוקס מווסתים את הסדר הזה.", c: [{ s: "EMB", p: 227, q: "regulated by homeobox genes in a manner similar" }] },
        { t: "בסוף יצירת הלולאה נוצרים רשתות שריר (trabeculae) משני צדי הנקב הבין־חדרי. החדר הראשוני המרושת נקרא חדר שמאל ראשוני, והשליש המרושת של הבולבוס נקרא חדר ימין ראשוני.", c: [{ s: "EMB", p: 229, q: "is called the" }, { s: "EMB", p: 232, fig: "11.8" }] },
        { t: "הקונוטרונקוס, שהיה בצד ימין, זז בהדרגה לאמצע, כי שתי הרחבות של הפרוזדור בולטות משני צדי הבולבוס.", c: [{ s: "EMB", p: 229, q: "shifts gradually to a more medial position" }] }
      ] },
      { h: "מומי היפוך והבקרה המולקולרית", covers: ["Abnormalities of Cardiac Looping", "Molecular Regulation of Cardiac Development"], pts: [
        { t: "דקסטרוקרדיה (dextrocardia): הלב בצד ימין של החזה, כי הלולאה התקפלה שמאלה במקום ימינה. היא יכולה להופיע עם היפוך איברים מלא (situs inversus).", c: [{ s: "EMB", p: 229, q: "Dextrocardia, in which the heart lies on the right side" }] },
        { t: "היפוך איברים מלא מופיע ב־1 מכל 7000 אנשים. התפקוד בדרך כלל תקין, עם סיכון קל למומי לב.", c: [{ s: "EMB", p: 229, q: "which occurs in 1/7000 individuals" }] },
        { t: "הטרוטקסיה (heterotaxy): הצדדיות אקראית, וחלק מהאיברים הפוכים. אצל אנשים אלה שני הצדדים \"שמאליים\" או \"ימניים\". בשמאליות דו־צדדית יש טחולים מרובים (polysplenia); בימניות דו־צדדית אין טחול או שהוא קטן (asplenia). יש להם גם יותר מומים, בעיקר מומי לב.", c: [{ s: "EMB", p: 229, q: "this is heterotaxy" }, { s: "EMB", p: 231, q: "those with left-sided bilaterality have polysplenia" }] },
        { t: "אותות מהאנדודרם הקדמי משרים אזור יצירת לב במזודרם הספלנכני, בהפעלת גורם השעתוק NKX2.5. לשם כך נדרשים BMP 2 ו־4 ועיכוב גני WNT.", c: [{ s: "EMB", p: 231, q: "by turning on the transcription factor NKX2.5" }, { s: "EMB", p: 232, q: "bone morphogenetic proteins (BMPs) 2 and 4" }, { s: "EMB", p: 233, fig: "11.9" }] },
        { t: "NKX2.5 מגדיר את השדה הלבבי, ובהמשך משתתף ביצירת המחיצות ומערכת ההולכה. TBX5, שמתבטא מאוחר יותר, משתתף ביצירת המחיצות.", c: [{ s: "EMB", p: 232, q: "plays a role in septation and in development of the conduction system" }, { s: "EMB", p: 232, q: "TBX5 is another transcription" }] }
      ] },
      { h: "הסינוס הוורידי", covers: ["Development of the Sinus Venosus"], pts: [
        { t: "באמצע השבוע הרביעי הסינוס הוורידי מקבל דם משתי קרניים, ימנית ושמאלית. כל קרן מקבלת דם משלושה ורידים: וריד החלמון (vitelline vein), וריד הטבור (umbilical vein) והווריד הקרדינלי המשותף (common cardinal vein).", c: [{ s: "EMB", p: 232, q: "the sinus venosus receives venous blood" }, { s: "EMB", p: 233, q: "from three important veins" }, { s: "EMB", p: 234, fig: "11.10" }] },
        { t: "פתח הסינוס זז ימינה, בעיקר בגלל זרימת דם משמאל לימין במערכת הוורידים בשבועות 4 ו־5.", c: [{ s: "EMB", p: 233, q: "left-to-right shunts of blood" }] },
        { t: "בשבוע 5 נסגרים וריד הטבור הימני ווריד החלמון השמאלי, והקרן השמאלית מאבדת מחשיבותה. כשהווריד הקרדינלי המשותף השמאלי נסגר בשבוע 10, נשארים ממנה רק הווריד האלכסוני של הפרוזדור השמאלי והסינוס הכלילי (coronary sinus).", c: [{ s: "EMB", p: 233, q: "When the left common cardinal vein is obliterated at 10 weeks" }] },
        { t: "הקרן הימנית גדלה מאוד ונכללת בפרוזדור הימני, כחלקו החלק (smooth-walled). פתחה מוקף שני מסתמים ורידיים.", c: [{ s: "EMB", p: 233, q: "to form the smooth-walled part of the right atrium" }] },
        { t: "המסתם הוורידי השמאלי והספטום ספוריום (septum spurium) מתאחים עם המחיצה הבין־פרוזדורית. מהמסתם הימני נוצרים מסתם הווריד הנבוב התחתון ומסתם הסינוס הכלילי.", c: [{ s: "EMB", p: 233, q: "fuse with the developing" }, { s: "EMB", p: 235, q: "the inferior vena cava, and (b) the valve of the coronary sinus" }] },
        { t: "ה־crista terminalis מפרידה בין החלק המרושת המקורי של הפרוזדור הימני לבין החלק החלק (sinus venarum), שמקורו בקרן הימנית.", c: [{ s: "EMB", p: 235, q: "The crista terminalis forms the dividing line" }, { s: "EMB", p: 235, fig: "11.12" }] }
      ] }
    ],
    quiz: [
      { sec: "השדה הלבבי וצינור הלב", q: "מתי מופיעה מערכת כלי הדם, ולמה?", o: ["באמצע השבוע השלישי, כשדיפוזיה כבר אינה מספיקה", "בשבוע השמיני, עם התקופה הפטלית", "בשבוע הראשון, עם ההשרשה", "בחודש השלישי"], a: 0,
        e: "מערכת כלי הדם מופיעה באמצע השבוע השלישי, כשהעובר כבר אינו מסתפק בדיפוזיה.", c: [{ s: "EMB", p: 223, q: "The vascular system appears in the middle of the" }] },
      { sec: "השדה הלבבי וצינור הלב", q: "מאיזו שכבה של צינור הלב נוצרים העורקים הכליליים?", o: ["האפיקרדיום", "האנדוקרדיום", "המיוקרדיום", "המזוקרדיום הגבי"], a: 0,
        e: "האפיקרדיום, השכבה החיצונית, יוצר את העורקים הכליליים.", c: [{ s: "EMB", p: 225, q: "This outer layer is responsible for formation of the coronary arteries" }] },
      { sec: "הלולאה הלבבית", q: "בין אילו ימים נוצרת הלולאה הלבבית?", o: ["יום 23 עד 28", "יום 14 עד 18", "יום 35 עד 42", "יום 7 עד 10"], a: 0,
        e: "הצינור מתכופף ביום 23, והלולאה מסתיימת ביום 28.", c: [{ s: "EMB", p: 225, q: "It is complete by day 28" }] },
      { sec: "מומי היפוך והבקרה המולקולרית", q: "מה גורם לדקסטרוקרדיה?", o: ["הלולאה הלבבית מתקפלת שמאלה במקום ימינה", "חוסר במחיצה הבין־חדרית", "סגירה מוקדמת של הנקב הסגלגל", "צינור עורקים פתוח"], a: 0,
        e: "בדקסטרוקרדיה הלב בצד ימין, כי הלולאה התקפלה שמאלה.", c: [{ s: "EMB", p: 229, q: "Dextrocardia, in which the heart lies on the right side" }] },
      { sec: "הסינוס הוורידי", q: "מה נשאר מהקרן השמאלית של הסינוס הוורידי?", o: ["הסינוס הכלילי והווריד האלכסוני של הפרוזדור השמאלי", "החלק החלק של הפרוזדור הימני", "הווריד הנבוב העליון", "ורידי הריאה"], a: 0,
        e: "הקרן השמאלית מאבדת מחשיבותה; נשארים הסינוס הכלילי והווריד האלכסוני. הקרן הימנית הופכת לחלק החלק של הפרוזדור הימני.", c: [{ s: "EMB", p: 233, q: "When the left common cardinal vein is obliterated at 10 weeks" }] }
    ]
  },
  {
    id: "septa", unit: 1, src: "EMB", draft: 1, title: "מחיצות הלב, המסתמים ומומי לב", pages: "EMB 235–255",
    concept: {
      what: "בין הימים 27 ל־37 הלב מתחלק לארבעה חדרים, ודרך היציאה מתחלקת לאבי העורקים ולעורק הריאה. כריות אנדוקרדיאליות ותאי ציצת העצבים ממלאים בזה תפקיד מרכזי.",
      why: "רוב מומי הלב נוצרים בשלב זה: פגם במחיצה בין הפרוזדורים או בין החדרים, טטרלוגיה של פאלו והיפוך העורקים הגדולים. מיילדת שמבינה את המנגנון מבינה גם את בדיקת הלב באולטרסאונד.",
      c: [{ s: "EMB", p: 235, q: "The major septa of the heart are formed between the 27th and 37th days" }, { s: "EMB", p: 237, q: "Because of their key location" }]
    },
    lesson: [
      { h: "איך נוצרת מחיצה: הכריות האנדוקרדיאליות", covers: ["Formation of the Cardiac Septa", "Endocardial Cushions and Heart Defects"], pts: [
        { t: "מחיצות הלב העיקריות נוצרות בין יום 27 ליום 37 להתפתחות, כשאורך העובר גדל מ־5 מ\"מ לכ־16 עד 17 מ\"מ.", c: [{ s: "EMB", p: 235, q: "The major septa of the heart are formed between the 27th and 37th days" }] },
        { t: "דרך אחת: שתי מסות רקמה גדלות זו לקראת זו ומתאחות, או מסה אחת גדלה עד הדופן הנגדית. המסות האלה הן הכריות האנדוקרדיאליות (endocardial cushions), באזור הפרוזדורי־חדרי ובאזור הקונוטרונקלי.", c: [{ s: "EMB", p: 236, q: "known as endocardial cushions" }, { s: "EMB", p: 236, fig: "11.13" }] },
        { t: "הכריות עוזרות ליצירת המחיצות בין הפרוזדורים ובין החדרים (החלק הקרומי), התעלות והמסתמים הפרוזדוריים־חדריים, ותעלות אבי העורקים ועורק הריאה.", c: [{ s: "EMB", p: 236, q: "they assist in formation of the atrial and ventricular" }] },
        { t: "דרך שנייה, בלי כריות: רצועה צרה בדופן אינה גדלה, והאזורים משני צדיה מתרחבים ויוצרים רכס. מחיצה כזו לעולם אינה מפרידה לגמרי, והפתח נסגר אחר כך ברקמה שכנה.", c: [{ s: "EMB", p: 236, q: "Such a septum never completely divides the original" }] },
        { t: "בגלל מיקומן המרכזי, פגמים בכריות תורמים למומי לב רבים: פגמים במחיצות, היפוך העורקים הגדולים וטטרלוגיה של פאלו.", c: [{ s: "EMB", p: 237, q: "Because of their key location" }] },
        { t: "בכריות הקונוטרונקליות יש תאי ציצת העצבים, שתורמים גם לראש ולצוואר. לכן פגיעה בתאים אלה גורמת לעתים קרובות למומי לב ולמומי פנים וגולגולת יחד.", c: [{ s: "EMB", p: 237, q: "often produce both heart and craniofacial defects" }] }
      ] },
      { h: "המחיצה בין הפרוזדורים והנקב הסגלגל", fig: "atrsep", covers: ["SEPTUM FORMATION IN THE COMMON ATRIUM", "Further Differentiation of the Atria"], pts: [
        { t: "בסוף השבוע הרביעי רכס בצורת מגל גדל מתקרת הפרוזדור: המחיצה הראשונה (septum primum). הפתח בין שוליה התחתונים לכריות הוא הפתח הראשון (ostium primum).", c: [{ s: "EMB", p: 237, q: "This crest is the first portion of the septum" }, { s: "EMB", p: 238, fig: "11.14" }] },
        { t: "הכריות גדלות לאורך שולי המחיצה וסוגרות את הפתח הראשון. לפני כן מות תאים יוצר נקבים בחלק העליון של המחיצה, והם מתאחדים לפתח השני (ostium secundum). כך הדם ממשיך לזרום מימין לשמאל.", c: [{ s: "EMB", p: 237, q: "Coalescence of these perforations forms the" }] },
        { t: "אחר כך נוצר קפל חדש: המחיצה השנייה (septum secundum). היא לעולם אינה מחיצה שלמה, ושוליה מכסים את הפתח השני.", c: [{ s: "EMB", p: 237, q: "never forms a complete partition in the atrial" }] },
        { t: "הפתח שהמחיצה השנייה משאירה הוא הנקב הסגלגל (foramen ovale). שארית המחיצה הראשונה היא המסתם שלו. דרך הסדק האלכסוני הדם זורם מהפרוזדור הימני לשמאלי.", c: [{ s: "EMB", p: 237, q: "The opening left by the septum secundum is called the oval foramen" }] },
        { t: "אחרי הלידה, כשזרימת הריאות מתחילה והלחץ בפרוזדור השמאלי עולה, המסתם נלחץ אל המחיצה השנייה והנקב נסגר. בכ־20% האיחוי אינו שלם ונשאר סדק צר: נקב סגלגל פתוח לבדיקה (probe patency).", c: [{ s: "EMB", p: 237, q: "After birth, when lung circulation begins" }, { s: "EMB", p: 238, q: "probe patency of the oval foramen" }] },
        { t: "בפרוזדור השמאלי צומח וריד ריאה אחד מהדופן האחורית. ענפיו נכללים בדופן, ובסוף נכנסים ארבעה ורידי ריאה. החלק החלק של הפרוזדור השמאלי מקורו בוורידי הריאה; הפרוזדור העוברי המקורי נשאר כאוזנית (atrial appendage) המרושתת.", c: [{ s: "EMB", p: 239, q: "ultimately four pulmonary veins enter" }, { s: "EMB", p: 239, fig: "11.15" }] },
        { t: "בצד ימין הפרוזדור העוברי הופך לאוזנית הימנית עם שרירי המסרק (pectinate muscles), והחלק החלק בא מהקרן הימנית של הסינוס.", c: [{ s: "EMB", p: 239, q: "containing the pectinate muscles" }] }
      ] },
      { h: "התעלה הפרוזדורית־חדרית והמסתמים", covers: ["SEPTUM FORMATION IN THE ATRIOVENTRICULAR CANAL", "Atrioventricular Valves"], pts: [
        { t: "בסוף השבוע הרביעי מופיעות שתי כריות, עליונה ותחתונה, בתעלה הפרוזדורית־חדרית. בהתחלה התעלה מובילה רק לחדר השמאלי הראשוני.", c: [{ s: "EMB", p: 239, q: "the atrioventricular endocardial cushions, appear" }] },
        { t: "בסוף השבוע החמישי התעלה מתרחבת ימינה, והדם מגיע ישירות לשני החדרים. גם שתי כריות צדיות מופיעות.", c: [{ s: "EMB", p: 239, q: "now has direct access to the primitive left as well as the primitive right ventricle" }] },
        { t: "הכריות העליונה והתחתונה מתאחות, ובסוף השבוע החמישי התעלה מתחלקת לפתח ימני ושמאלי.", c: [{ s: "EMB", p: 239, q: "resulting in a complete division of the" }, { s: "EMB", p: 240, fig: "11.16" }] },
        { t: "סביב כל פתח רקמה מתרבה. זרם הדם מחלל אותה מצד החדר, ונוצרים מסתמים שמחוברים לדופן החדר בחוטי שריר. השריר מתנוון ומוחלף ברקמת חיבור צפופה.", c: [{ s: "EMB", p: 242, q: "When the bloodstream hollows out and thins tissue" }] },
        { t: "המסתמים מחוברים לשרירים הפפילריים (papillary muscles) בגידים (chordae tendineae). משמאל נוצר המסתם הדו־צניפי (mitral), ומימין המסתם התלת־צניפי (tricuspid).", c: [{ s: "EMB", p: 242, q: "constituting the bicuspid, or" }, { s: "EMB", p: 242, fig: "11.18" }] }
      ] },
      { h: "מומי לב: גורמים ופגמים במחיצת הפרוזדורים", covers: ["Heart Defects"], pts: [
        { t: "מומי לב וכלי דם הם הקבוצה הגדולה ביותר של מומים מולדים: 1% מהיילודים החיים, ופי 10 בלידות מת.", c: [{ s: "EMB", p: 242, q: "accounting for 1% of malformations among live-born infants" }] },
        { t: "8% מהם גנטיים, 2% סביבתיים, והרוב רב־גורמיים. טרטוגנים: אדמת, תלידומיד, איזוטרטינואין ואלכוהול. גם סוכרת תלוית אינסולין ויתר לחץ דם של האם נקשרו למומי לב.", c: [{ s: "EMB", p: 242, q: "It is estimated that 8%" }, { s: "EMB", p: 242, q: "Maternal diseases, such as insulin-dependent diabetes" }] },
        { t: "6% עד 10% מהיילודים עם מום לב סובלים מחריגה כרומוזומלית לא מאוזנת. 33% מהילדים עם חריגה כרומוזומלית סובלים ממום לב, וכמעט 100% בטריזומיה 18. מומי לב מופיעים גם בתסמונות דיג'ורג', גולדנהאר ודאון.", c: [{ s: "EMB", p: 242, q: "6 to 10% of newborns with cardiac defects" }, { s: "EMB", p: 243, q: "nearly 100% in children with trisomy 18" }] },
        { t: "מוטציות ב־NKX2.5 גורמות לפגם במחיצת הפרוזדורים מסוג secundum ולעיכוב בהולכה. מוטציות ב־TBX5 גורמות לתסמונת הולט־אורם (Holt-Oram): מומים בצד הרדיאלי של היד ופגם במחיצת הפרוזדורים.", c: [{ s: "EMB", p: 243, q: "Mutations in the TBX5 gene result in" }] },
        { t: "פגם במחיצה בין הפרוזדורים (ASD, atrial septal defect): 6.4 ל־10,000 לידות, פי 2 בבנות. החשוב: פגם ostium secundum, פתח גדול בין הפרוזדורים, ממות תאים מוגזמת במחיצה הראשונה או מהתפתחות חסרה של המחיצה השנייה.", c: [{ s: "EMB", p: 243, q: "with an incidence of 6.4/10,000 births" }, { s: "EMB", p: 244, fig: "11.19" }] },
        { t: "החמור ביותר: היעדר מלא של המחיצה (common atrium), תמיד עם מומים קשים נוספים. סגירה מוקדמת של הנקב הסגלגל לפני הלידה גורמת להגדלה ניכרת של הלב הימני ולתת־פיתוח של השמאלי; המוות בדרך כלל זמן קצר אחרי הלידה.", c: [{ s: "EMB", p: 243, q: "premature closure of the oval foramen" }] },
        { t: "באולטרסאונד האזור נראה כצלב: המחיצות הן העמוד, והכריות הן הקורה. שלמות הצלב סימן חשוב. כשהכריות אינן מתאחות נוצרת תעלה פרוזדורית־חדרית מתמשכת (persistent AV canal), עם פגם במחיצות.", c: [{ s: "EMB", p: 243, q: "The integrity of this cross is an important sign" }, { s: "EMB", p: 245, fig: "11.20" }] },
        { t: "איחוי חלקי של הכריות: פגם ostium primum במחיצת הפרוזדורים, עם מחיצת חדרים סגורה, ובדרך כלל סדק בעלה הקדמי של המסתם התלת־צניפי.", c: [{ s: "EMB", p: 244, q: "the ostium primum defect" }] },
        { t: "אטרזיה של המסתם התלת־צניפי (tricuspid atresia): הפתח הימני נסגר. תמיד עם נקב סגלגל פתוח, פגם במחיצת החדרים, חדר ימין קטן וחדר שמאל מוגדל.", c: [{ s: "EMB", p: 244, q: "Tricuspid atresia is always associated with" }] }
      ] },
      { h: "חלוקת דרך היציאה והמחיצה בין החדרים", covers: ["SEPTUM FORMATION IN THE TRUNCUS ARTERIOSUS AND CONUS CORDIS", "SEPTUM FORMATION IN THE VENTRICLES", "Semilunar Valves"], pts: [
        { t: "בשבוע החמישי מופיעים בטרונקוס שני רכסים נגדיים. הם גדלים ומתפתלים זה סביב זה, ואחרי האיחוי יוצרים את המחיצה הספירלית בין אבי העורקים לעורק הריאה (aorticopulmonary septum).", c: [{ s: "EMB", p: 245, q: "the ridges form the aorticopulmonary septum" }, { s: "EMB", p: 247, fig: "11.22" }] },
        { t: "גם בקונוס נוצרות כריות שמתאחות עם מחיצת הטרונקוס ומחלקות את הקונוס לדרך היציאה של חדר ימין ושל חדר שמאל.", c: [{ s: "EMB", p: 246, q: "the septum divides the conus into an anterolateral portion" }] },
        { t: "תאי ציצת העצבים מאזור המוח האחורי תורמים לכריות הקונוס והטרונקוס. פגיעה בהם גורמת לטטרלוגיה של פאלו, היצרות עורק הריאה, היפוך העורקים הגדולים וטרונקוס מתמשך, ולעתים גם למומי פנים.", c: [{ s: "EMB", p: 246, q: "Neural crest cells, migrating from the edges of the neural folds" }] },
        { t: "בסוף השבוע הרביעי החדרים מתרחבים. הדפנות הפנימיות שלהם נצמדות ומתאחות למחיצה השרירית בין החדרים (muscular interventricular septum).", c: [{ s: "EMB", p: 246, q: "forming the muscular interventricular septum" }] },
        { t: "הנקב הבין־חדרי שמעל המחיצה השרירית נסגר ברקמה מהכרית התחתונה ומכריות הקונוס. כך נוצר החלק הקרומי (membranous) של המחיצה בין החדרים.", c: [{ s: "EMB", p: 248, q: "Complete closure of the interventricular foramen forms the membranous part" }, { s: "EMB", p: 250, fig: "11.25" }] },
        { t: "המסתמים הסהרוניים (semilunar valves) מתחילים כפקעות קטנות על רכסי הטרונקוס, שלוש בכל תעלה. הן מתחללות מלמעלה ויוצרות את המסתמים. גם תאי ציצת העצבים תורמים להם.", c: [{ s: "EMB", p: 249, q: "forming the semilunar valves" }, { s: "EMB", p: 251, fig: "11.27" }] }
      ] },
      { h: "מומים בחדרים ובדרך היציאה, ומערכת ההולכה", fig: "fallot", covers: ["Formation of the Conducting System of the Heart"], pts: [
        { t: "פגם במחיצה בין החדרים (VSD, ventricular septal defect) בחלק הקרומי הוא מום הלב השכיח ביותר: 12 ל־10,000 לידות כמום בודד. לעתים קרובות הוא מלווה בבעיות בחלוקת הקונוטרונקוס. לפעמים הפגם כולל גם את החלק השרירי.", c: [{ s: "EMB", p: 249, q: "is the most common congenital cardiac malformation" }, { s: "EMB", p: 250, q: "Occasionally the defect is not restricted to the membranous part" }] },
        { t: "לפי גודל הפתח, עורק הריאה עשוי להוביל פי 1.2 עד 1.7 יותר דם מאבי העורקים.", c: [{ s: "EMB", p: 250, q: "1.2 to 1.7 times as abundant" }] },
        { t: "טטרלוגיה של פאלו (tetralogy of Fallot), המום השכיח ביותר באזור הקונוטרונקלי: המחיצה זזה קדימה והקונוס מתחלק לא שווה. ארבעה שינויים: היצרות דרך היציאה של חדר ימין (pulmonary infundibular stenosis), פגם גדול במחיצת החדרים, אבי עורקים רוכב (overriding aorta) מעל הפגם, ועיבוי דופן חדר ימין. לא קטלני; 9.6 ל־10,000.", c: [{ s: "EMB", p: 250, q: "Tetralogy of Fallot, the most frequently occurring abnormality" }, { s: "EMB", p: 251, q: "which is" }, { s: "EMB", p: 252, fig: "11.29" }] },
        { t: "טרונקוס מתמשך (persistent truncus arteriosus): הרכסים אינם מתאחים. 0.8 ל־10,000. תמיד עם פגם במחיצת החדרים; הטרונקוס רוכב על שני החדרים.", c: [{ s: "EMB", p: 251, q: "Persistent truncus arteriosus results when" }, { s: "EMB", p: 253, fig: "11.30" }] },
        { t: "היפוך העורקים הגדולים (transposition of the great vessels): המחיצה יורדת ישר במקום בספירלה. אבי העורקים יוצא מחדר ימין ועורק הריאה מחדר שמאל. 4.8 ל־10,000. בדרך כלל עם צינור עורקים פתוח.", c: [{ s: "EMB", p: 251, q: "Transposition of the great vessels occurs when" }, { s: "EMB", p: 252, q: "It is usually accompanied by" }] },
        { t: "היצרות מסתמית (valvular stenosis) של עורק הריאה או אבי העורקים: המסתמים הסהרוניים מאוחים. כ־3 עד 4 ל־10,000 לכל אחד. בהיצרות ריאתית הנקב הסגלגל הוא המוצא היחיד מהלב הימני, וצינור העורקים הוא הדרך היחידה לריאות.", c: [{ s: "EMB", p: 253, q: "Valvular stenosis of the pulmonary artery or aorta" }, { s: "EMB", p: 254, q: "The ductus arteriosus, always patent" }] },
        { t: "באטרזיה של מסתם אבי העורקים אבי העורקים, חדר שמאל ופרוזדור שמאל לא מפותחים, וצינור העורקים מזרים דם לאבי העורקים. אקטופיה קורדיס (ectopia cordis): הלב על פני החזה, כי דופן הגוף הגחונית לא נסגרה.", c: [{ s: "EMB", p: 254, q: "aortic valvular" }, { s: "EMB", p: 254, q: "Ectopia cordis is a rare anomaly" }] },
        { t: "מערכת ההולכה: קוצב הלב נמצא בהתחלה בחלק הזנבי של צינור הלב השמאלי, ואחר כך בסינוס הוורידי. כשהסינוס נכלל בפרוזדור הימני נוצרת קשרת הסינוס (sinuatrial node) ליד פתח הווריד הנבוב העליון.", c: [{ s: "EMB", p: 254, q: "Thus, the sinuatrial node is formed" }] },
        { t: "הקשרת הפרוזדורית־חדרית וצרור היס (bundle of His) באים מתאים בדופן השמאלית של הסינוס הוורידי ומהתעלה הפרוזדורית־חדרית.", c: [{ s: "EMB", p: 254, q: "The atrioventricular node and bundle (bundle of His)" }] }
      ] }
    ],
    quiz: [
      { sec: "המחיצה בין הפרוזדורים והנקב הסגלגל", q: "מה יוצר את המסתם של הנקב הסגלגל?", o: ["שארית המחיצה הראשונה", "המחיצה השנייה", "הכרית האנדוקרדיאלית התחתונה", "מסתם הווריד הנבוב התחתון"], a: 0,
        e: "החלק העליון של המחיצה הראשונה נעלם, והשארית הופכת למסתם הנקב הסגלגל.", c: [{ s: "EMB", p: 237, q: "The opening left by the septum secundum is called the oval foramen" }] },
      { sec: "המחיצה בין הפרוזדורים והנקב הסגלגל", q: "באיזה אחוז מהאנשים נשאר נקב סגלגל פתוח לבדיקה (probe patency)?", o: ["כ־20%", "כ־1%", "כ־50%", "כ־80%"], a: 0,
        e: "בכ־20% איחוי המחיצות אינו שלם ונשאר סדק צר.", c: [{ s: "EMB", p: 238, q: "probe patency of the oval foramen" }] },
      { sec: "התעלה הפרוזדורית־חדרית והמסתמים", q: "כמה עלים במסתם הדו־צניפי (mitral), ובאיזה צד הוא?", o: ["שניים, בצד שמאל", "שלושה, בצד ימין", "שניים, בצד ימין", "שלושה, בצד שמאל"], a: 0,
        e: "משמאל המסתם הדו־צניפי (שני עלים). מימין התלת־צניפי (שלושה).", c: [{ s: "EMB", p: 242, q: "constituting the bicuspid, or" }] },
      { sec: "מומי לב: גורמים ופגמים במחיצת הפרוזדורים", q: "איזה אחוז מהיילודים החיים נולדים עם מומי לב וכלי דם, לפי הספר?", o: ["1%", "10%", "0.1%", "5%"], a: 0,
        e: "1% מהיילודים החיים, ופי 10 בלידות מת.", c: [{ s: "EMB", p: 242, q: "accounting for 1% of malformations among live-born infants" }] },
      { sec: "מומים בחדרים ובדרך היציאה, ומערכת ההולכה", q: "מהו מום הלב המולד השכיח ביותר לפי הספר?", o: ["פגם במחיצה בין החדרים (VSD)", "טטרלוגיה של פאלו", "היפוך העורקים הגדולים", "טרונקוס מתמשך"], a: 0,
        e: "VSD בחלק הקרומי הוא השכיח ביותר: 12 ל־10,000 לידות כמום בודד.", c: [{ s: "EMB", p: 249, q: "is the most common congenital cardiac malformation" }] },
      { sec: "מומים בחדרים ובדרך היציאה, ומערכת ההולכה", q: "איזה מהבאים אינו אחד מארבעת רכיבי טטרלוגיה של פאלו?", o: ["פגם במחיצה בין הפרוזדורים", "היצרות דרך היציאה של חדר ימין", "אבי עורקים רוכב", "עיבוי דופן חדר ימין"], a: 0,
        e: "ארבעת הרכיבים: היצרות ריאתית, פגם גדול במחיצת החדרים, אבי עורקים רוכב ועיבוי חדר ימין.", c: [{ s: "EMB", p: 251, q: "which is" }] },
      { sec: "חלוקת דרך היציאה והמחיצה בין החדרים", q: "פגיעה באילו תאים גורמת גם למומי דרך היציאה של הלב וגם למומי פנים?", o: ["תאי ציצת העצבים", "תאי האפיקרדיום", "תאי הסינוס הוורידי", "תאי האנדודרם"], a: 0,
        e: "תאי ציצת העצבים תורמים לכריות הקונוטרונקליות ולראש ולפנים.", c: [{ s: "EMB", p: 246, q: "Neural crest cells, migrating from the edges of the neural folds" }] }
    ]
  },
  {
    id: "vessels", unit: 1, src: "EMB", draft: 1, title: "כלי הדם: עורקים, ורידים ולימפה", pages: "EMB 255–271",
    concept: {
      what: "קשתות אבי העורקים בצוואר העובר הופכות לעורקי הראש, לקשת אבי העורקים ולעורק הריאה. שלוש מערכות ורידים הופכות למערכת השער, לוורידים הנבובים ולוורידי הטבור.",
      why: "מכאן מגיעים צינור העורקים (ductus arteriosus), כלי הטבור וצינור הוורידים (ductus venosus), שמרכזיים במחזור הדם העוברי ובמעבר ללידה.",
      c: [{ s: "EMB", p: 272, q: "Four important derivatives of the original aortic arch system" }, { s: "EMB", p: 272, q: "Three systems can be recognized" }]
    },
    lesson: [
      { h: "קשתות אבי העורקים", fig: "arches", covers: ["Vascular Development", "ARTERIAL SYSTEM", "Aortic Arches"], pts: [
        { t: "כשקשתות הלוע נוצרות בשבועות 4 ו־5, כל קשת מקבלת עצב גולגולתי ועורק משלה. העורקים, קשתות אבי העורקים (aortic arches), יוצאים מהשק האאורטלי (aortic sac) ומסתיימים באבי העורקים הגביים.", c: [{ s: "EMB", p: 255, q: "each arch receives its own cranial nerve and its own artery" }, { s: "EMB", p: 255, fig: "11.33" }] },
        { t: "הקשתות מופיעות מהראש לזנב, ולא כולן קיימות בבת אחת. יש חמישה זוגות; הקשת החמישית לא נוצרת או נסוגה, ולכן הן ממוספרות I, II, III, IV ו־VI.", c: [{ s: "EMB", p: 255, q: "giving rise to a total of five pairs of arteries" }] },
        { t: "עד יום 27 רוב הקשת הראשונה נעלמת; נשאר העורק המקסילרי (maxillary artery). מהקשת השנייה נשארים עורק ההיואיד ועורק הסטפדיוס.", c: [{ s: "EMB", p: 255, q: "By day 27, most of the first aortic arch has disappeared" }, { s: "EMB", p: 256, q: "hyoid and stapedial arteries" }] },
        { t: "הקשת השלישית: עורק התרדמה המשותף (common carotid) והחלק הראשון של עורק התרדמה הפנימי. עורק התרדמה החיצוני הוא נצר שלה.", c: [{ s: "EMB", p: 256, q: "The third aortic arch forms the common carotid artery" }] },
        { t: "הקשת הרביעית: משמאל היא חלק מקשת אבי העורקים, בין עורק התרדמה המשותף השמאלי לעורק התת־בריחי השמאלי. מימין היא החלק הקרוב של העורק התת־בריחי הימני.", c: [{ s: "EMB", p: 256, q: "On the left it forms part of the arch of the aorta" }, { s: "EMB", p: 257, fig: "11.35" }] },
        { t: "הקשת השישית, קשת הריאה: מימין החלק הקרוב הופך לעורק הריאה הימני והחלק הרחוק נעלם. משמאל החלק הרחוק נשאר לאורך ההיריון כצינור העורקים (ductus arteriosus).", c: [{ s: "EMB", p: 257, q: "The sixth aortic arch, also known as the pulmonary arch" }, { s: "EMB", p: 258, q: "On the left the distal part persists during" }] },
        { t: "שינויים נוספים: הלב יורד לחזה, ועורקי התרדמה והעורק הזרועי־ראשי מתארכים. העורק התת־בריחי השמאלי עולה עד שמוצאו קרוב לעורק התרדמה המשותף השמאלי.", c: [{ s: "EMB", p: 258, q: "Hence the carotid and brachiocephalic arteries elongate" }] },
        { t: "העצבים הגרוניים החוזרים (recurrent laryngeal nerves) נכרכים סביב הקשתות השישיות. מימין העצב עולה ונכרך סביב העורק התת־בריחי. משמאל הוא נשאר סביב צינור העורקים, שהופך לליגמנטום ארטריוזום (ligamentum arteriosum).", c: [{ s: "EMB", p: 259, q: "recurrent laryngeal nerve moves up and hooks around the right subclavian" }] }
      ] },
      { h: "עורקי החלמון והטבור, ומומי עורקים", covers: ["Vitelline and Umbilical Arteries", "Arterial System Defects"], pts: [
        { t: "עורקי החלמון (vitelline arteries) מספקים בהתחלה את שק החלמון. הם מתאחים ויוצרים את עורקי המעי: הצליאק (celiac), המזנטרי העליון והמזנטרי התחתון, למעי הקדמי, האמצעי והאחורי.", c: [{ s: "EMB", p: 259, q: "In the adult they are represented by the celiac" }] },
        { t: "עורקי הטבור (umbilical arteries) יוצאים בהתחלה מאבי העורקים הגבי ועוברים לשליה ליד האלנטואיס. בשבוע הרביעי הם מתחברים לעורק הכסל המשותף (common iliac).", c: [{ s: "EMB", p: 259, q: "each artery acquires a secondary connection" }] },
        { t: "אחרי הלידה החלקים הקרובים נשארים כעורקי הכסל הפנימיים והעורקים הוסיקליים העליונים (superior vesical), והחלקים הרחוקים נסגרים לרצועות הטבור המדיאליות (medial umbilical ligaments).", c: [{ s: "EMB", p: 259, q: "the distal parts are obliterated" }] },
        { t: "צינור העורקים נסגר תפקודית זמן קצר אחרי הלידה בכיווץ דופן השריר. סגירה אנטומית בהתעבות האינטימה נמשכת 1 עד 3 חודשים.", c: [{ s: "EMB", p: 259, q: "Anatomical closure by means of intima proliferation takes 1 to" }] },
        { t: "צינור עורקים פתוח (PDA, patent ductus arteriosus): 8 ל־10,000 לידות, בעיקר בפגים. לבד או עם מומי לב אחרים; הפרשי לחץ גדולים בין אבי העורקים לעורק הריאה מונעים את סגירתו.", c: [{ s: "EMB", p: 259, q: "A patent ductus arteriosus, one of the most frequently occurring" }] },
        { t: "היצרות אבי העורקים (coarctation of the aorta): 3.2 ל־10,000. אבי העורקים צר מתחת למוצא העורק התת־בריחי השמאלי, לפני צינור העורקים או אחריו. בסוג שאחרי הצינור, השכיח יותר, נוצרת זרימה עוקפת דרך העורקים הבין־צלעיים ועורקי החזה הפנימיים.", c: [{ s: "EMB", p: 259, q: "In coarctation of the aorta" }, { s: "EMB", p: 260, fig: "11.37" }] },
        { t: "מוצא חריג של העורק התת־בריחי הימני: הוא עובר מאחורי הוושט, בדרך כלל בלי בעיה בבליעה או בנשימה.", c: [{ s: "EMB", p: 260, q: "Abnormal origin of the right subclavian artery" }, { s: "EMB", p: 261, q: "This" }] },
        { t: "קשת אבי עורקים כפולה (double aortic arch) יוצרת טבעת סביב הקנה והוושט, ולעתים קרובות לוחצת עליהם וגורמת לקשיי נשימה ובליעה. בקשת אבי עורקים ימנית, ליגמנטום ארטריוזום שעובר מאחורי הוושט עלול לגרום לקשיי בליעה.", c: [{ s: "EMB", p: 261, q: "With a double aortic arch" }, { s: "EMB", p: 261, q: "In a right aortic arch" }] },
        { t: "קשת אבי עורקים קטועה (interrupted aortic arch): הקשת הרביעית השמאלית נסגרת. צינור העורקים נשאר פתוח, והחלק התחתון של הגוף מקבל דם דל חמצן.", c: [{ s: "EMB", p: 261, q: "An interrupted aortic arch is caused by" }] }
      ] },
      { h: "מערכת הוורידים", covers: ["VENOUS SYSTEM", "Vitelline Veins", "Umbilical Veins", "Cardinal Veins"], pts: [
        { t: "בשבוע החמישי יש שלושה זוגות ורידים: ורידי החלמון, משק החלמון לסינוס הוורידי; ורידי הטבור, מסיסי השליה, עם דם מחומצן לעובר; והוורידים הקרדינליים, שמנקזים את גוף העובר.", c: [{ s: "EMB", p: 261, q: "three pairs of major veins can be distinguished" }] },
        { t: "ורידי החלמון יוצרים רשת סביב התריסריון. חבלי הכבד קוטעים אותם, ונוצרים הסינוסואידים של הכבד. הווריד הימני יוצר את החלק הכבדי של הווריד הנבוב התחתון, הרשת סביב התריסריון הופכת לווריד השער (portal vein), והווריד המזנטרי העליון בא מהווריד הימני.", c: [{ s: "EMB", p: 262, q: "the hepatic sinusoids" }, { s: "EMB", p: 263, q: "develops into a single vessel, the portal vein" }] },
        { t: "ורידי הטבור: הימני והחלקים הקרובים נעלמים. וריד הטבור השמאלי לבדו מוביל דם מהשליה לכבד.", c: [{ s: "EMB", p: 264, q: "the left vein is the only one to carry blood from the placenta" }] },
        { t: "כשזרימת השליה גדלה נוצר חיבור ישיר בין וריד הטבור השמאלי לווריד הנבוב: צינור הוורידים (ductus venosus), שעוקף את הכבד. אחרי הלידה וריד הטבור הופך לליגמנטום טרס (ligamentum teres hepatis), וצינור הוורידים לליגמנטום ונוזום (ligamentum venosum).", c: [{ s: "EMB", p: 264, q: "This vessel bypasses the sinusoidal plexus" }, { s: "EMB", p: 263, fig: "11.43" }] },
        { t: "הוורידים הקרדינליים הקדמיים מנקזים את הראש, והאחוריים את שאר הגוף. בשבועות 5 עד 7 מופיעים ורידים נוספים: תת־קרדינליים (כליות), סקרו־קרדינליים (גפיים תחתונות) ועל־קרדינליים (דופן הגוף).", c: [{ s: "EMB", p: 264, q: "the subcardinal veins, which mainly drain the kidneys" }] },
        { t: "חיבורים בין שמאל לימין מעבירים דם לצד ימין. מהם נוצרים הווריד הזרועי־ראשי השמאלי, וריד הכליה השמאלי ווריד הכסל המשותף השמאלי. הווריד הנבוב העליון נוצר מהקרדינלי המשותף הימני ומהקדמי הימני.", c: [{ s: "EMB", p: 264, q: "develops into the" }, { s: "EMB", p: 264, q: "forms the left renal" }] },
        { t: "הווריד הנבוב התחתון בנוי משלושה מקטעים: כבדי (מווריד החלמון הימני), כלייתי (מהתת־קרדינלי הימני) וסקרו־קרדינלי. ורידי האזיגוס וההמיאזיגוס נוצרים מהעל־קרדינליים.", c: [{ s: "EMB", p: 265, q: "the inferior vena cava, consisting of hepatic, renal, and" }, { s: "EMB", p: 265, fig: "11.44" }] }
      ] },
      { h: "מומי ורידים ומערכת הלימפה", covers: ["Venous System Defects", "Lymphatic System"], pts: [
        { t: "ההתפתחות המסובכת של הוורידים הנבובים מסבירה למה סטיות מהמבנה התקין שכיחות.", c: [{ s: "EMB", p: 265, q: "deviations from the normal pattern are common" }] },
        { t: "וריד נבוב תחתון כפול: הסקרו־קרדינלי השמאלי שומר על חיבורו לתת־קרדינלי השמאלי. היעדר וריד נבוב תחתון: הדם מהחלק התחתון מגיע ללב דרך האזיגוס והווריד הנבוב העליון; בדרך כלל עם מומי לב.", c: [{ s: "EMB", p: 266, q: "A double inferior vena cava occurs when" }, { s: "EMB", p: 266, q: "Absence of the inferior vena cava arises" }] },
        { t: "וריד נבוב עליון שמאלי, או וריד נבוב עליון כפול: הקרדינלי הקדמי השמאלי נשאר, ומתנקז לפרוזדור הימני דרך הסינוס הכלילי.", c: [{ s: "EMB", p: 266, q: "Left superior vena cava is caused by" }, { s: "EMB", p: 266, q: "A double superior vena cava" }] },
        { t: "מערכת הלימפה מתחילה להתפתח מאוחר ממערכת הדם, רק בשבוע החמישי. מקור כלי הלימפה אינו ברור.", c: [{ s: "EMB", p: 270, q: "not appearing until the fifth week of gestation" }] },
        { t: "בגוף הפרק (עמוד 270) נוצרים שישה שקי לימפה ראשוניים: שני שקי צוואר (jugular), שני שקי כסל (iliac), שק רטרופריטונאלי אחד, וציסטרנה כילי (cisterna chyli) אחת. בסיכום (עמוד 273) כתוב \"חמישה שקים\", אבל הרשימה שם מונה שישה.", c: [{ s: "EMB", p: 270, q: "Six primary lymph sacs" }, { s: "EMB", p: 273, q: "originating as five sacs" }] },
        { t: "צינור החזה (thoracic duct) נוצר מהחלק הרחוק של צינור החזה הימני, מהחיבור ביניהם ומהחלק הקרוב של השמאלי. צינור הלימפה הימני נוצר מהחלק הקרוב של הימני. שניהם מתנקזים למפגש הווריד הצווארי הפנימי והתת־בריחי.", c: [{ s: "EMB", p: 271, q: "The thoracic duct then" }] }
      ] }
    ],
    quiz: [
      { sec: "קשתות אבי העורקים", q: "מה נוצר מהחלק הרחוק של הקשת השישית השמאלית?", o: ["צינור העורקים (ductus arteriosus)", "עורק התרדמה המשותף", "קשת אבי העורקים", "העורק התת־בריחי הימני"], a: 0,
        e: "החלק הרחוק של הקשת השישית השמאלית הוא צינור העורקים, שהופך אחרי הלידה לליגמנטום ארטריוזום.", c: [{ s: "EMB", p: 258, q: "On the left the distal part persists during" }] },
      { sec: "קשתות אבי העורקים", q: "מה נוצר מהקשת הרביעית השמאלית?", o: ["חלק מקשת אבי העורקים", "עורק הריאה", "עורק התרדמה הפנימי", "העורק המקסילרי"], a: 0,
        e: "משמאל הקשת הרביעית היא חלק מקשת אבי העורקים. מימין היא החלק הקרוב של העורק התת־בריחי.", c: [{ s: "EMB", p: 256, q: "On the left it forms part of the arch of the aorta" }] },
      { sec: "עורקי החלמון והטבור, ומומי עורקים", q: "מה נוצר מהחלקים הרחוקים של עורקי הטבור אחרי הלידה?", o: ["רצועות הטבור המדיאליות", "ליגמנטום טרס", "ליגמנטום ונוזום", "עורקי הכסל הפנימיים"], a: 0,
        e: "החלקים הרחוקים נסגרים לרצועות הטבור המדיאליות; הקרובים נשארים כעורקים הוסיקליים העליונים.", c: [{ s: "EMB", p: 259, q: "the distal parts are obliterated" }] },
      { sec: "עורקי החלמון והטבור, ומומי עורקים", q: "איזה מום בכלי הדם עלול לגרום לקשיי בליעה ונשימה?", o: ["קשת אבי עורקים כפולה", "צינור עורקים פתוח", "וריד נבוב תחתון כפול", "היעדר וריד נבוב תחתון"], a: 0,
        e: "קשת כפולה יוצרת טבעת סביב הקנה והוושט ולוחצת עליהם.", c: [{ s: "EMB", p: 261, q: "With a double aortic arch" }] },
      { sec: "מערכת הוורידים", q: "מהו צינור הוורידים (ductus venosus)?", o: ["חיבור בין וריד הטבור השמאלי לווריד הנבוב, שעוקף את הכבד", "חיבור בין עורק הריאה לאבי העורקים", "פתח בין הפרוזדורים", "וריד שמנקז את הכליות"], a: 0,
        e: "צינור הוורידים עוקף את הסינוסואידים של הכבד. אחרי הלידה הוא הופך לליגמנטום ונוזום.", c: [{ s: "EMB", p: 264, q: "This vessel bypasses the sinusoidal plexus" }] }
    ]
  },
  {
    id: "fcirc", unit: 1, src: "EMB", draft: 1, title: "מחזור הדם העוברי והשינויים בלידה", pages: "EMB 267–273",
    concept: {
      what: "לפני הלידה השליה מספקת חמצן, ושלושה קיצורי דרך מסיטים את הדם: צינור הוורידים, הנקב הסגלגל וצינור העורקים. בלידה הם נסגרים, והריאות מקבלות את חילוף הגזים.",
      why: "זה הבסיס להבנת המעבר של היילוד לנשימה עצמאית, כיחלון בבכי ביילוד, וצינור עורקים פתוח בפגים.",
      c: [{ s: "EMB", p: 272, q: "During prenatal life the placental circulation provides" }, { s: "EMB", p: 269, q: "Changes in the vascular system at birth are caused by" }]
    },
    lesson: [
      { h: "מחזור הדם העוברי", fig: "fcircpath", covers: ["Circulation Before and After Birth", "FETAL CIRCULATION"], pts: [
        { t: "לפני הלידה דם מהשליה, רווי כ־80% בחמצן, חוזר לעובר בווריד הטבור (umbilical vein).", c: [{ s: "EMB", p: 267, q: "about 80% saturated with oxygen" }] },
        { t: "ליד הכבד רוב הדם עובר בצינור הוורידים (ductus venosus) ישר לווריד הנבוב התחתון, ועוקף את הכבד. כמות קטנה נכנסת לסינוסואידים של הכבד ומתערבבת עם דם ממערכת השער.", c: [{ s: "EMB", p: 267, q: "most of" }, { s: "EMB", p: 268, fig: "11.47" }] },
        { t: "סוגר (sphincter) בצינור הוורידים מווסת את הזרימה. הוא נסגר כשציר רחם מעלה מאוד את ההחזר הוורידי, וכך מונע עומס פתאומי על הלב.", c: [{ s: "EMB", p: 267, q: "This sphincter closes when a" }] },
        { t: "בווריד הנבוב התחתון דם השליה מתערבב עם דם דל חמצן מהגפיים התחתונות, ונכנס לפרוזדור הימני. מסתם הווריד הנבוב התחתון מכוון אותו אל הנקב הסגלגל, ורובו עובר ישר לפרוזדור השמאלי.", c: [{ s: "EMB", p: 267, q: "most of the blood passes directly into the left atrium" }] },
        { t: "כמות קטנה נעצרת בשפה התחתונה של המחיצה השנייה (crista dividens), ונשארת בפרוזדור הימני. שם היא מתערבבת עם דם דל חמצן מהראש והזרועות, שמגיע בווריד הנבוב העליון.", c: [{ s: "EMB", p: 267, q: "the crista dividens" }] },
        { t: "מהפרוזדור השמאלי הדם עובר לחדר השמאלי ולאבי העורקים העולה. העורקים הכליליים ועורקי התרדמה הם הענפים הראשונים, ולכן שריר הלב והמוח מקבלים דם מחומצן היטב.", c: [{ s: "EMB", p: 267, q: "the heart musculature and the brain are supplied with well" }] },
        { t: "דם דל חמצן מהווריד הנבוב העליון עובר דרך החדר הימני לגזע עורק הריאה. התנגודת בכלי הריאה גבוהה, ולכן רוב הדם עובר בצינור העורקים (ductus arteriosus) ישר לאבי העורקים היורד.", c: [{ s: "EMB", p: 268, q: "pulmonary vessels is high" }] },
        { t: "מאבי העורקים היורד הדם חוזר לשליה בשני עורקי הטבור. רוויון החמצן בעורקי הטבור כ־58%.", c: [{ s: "EMB", p: 268, q: "The oxygen saturation in the umbilical arteries is approximately 58%" }] },
        { t: "הדם מאבד חמצן בדרך בגלל ערבוב בחמישה מקומות: בכבד, בווריד הנבוב התחתון, בפרוזדור הימני, בפרוזדור השמאלי, ובכניסת צינור העורקים לאבי העורקים היורד.", c: [{ s: "EMB", p: 269, q: "mixing may occur in the following places" }] }
      ] },
      { h: "השינויים בלידה", fig: "remnants", covers: ["CIRCULATORY CHANGES AT BIRTH"], pts: [
        { t: "השינויים בלידה נגרמים מהפסקת זרימת השליה ומתחילת הנשימה.", c: [{ s: "EMB", p: 269, q: "Changes in the vascular system at birth are caused by" }] },
        { t: "צינור העורקים נסגר בכיווץ דופן השריר, והזרימה בריאות עולה מהר. הלחץ בפרוזדור השמאלי עולה, והלחץ בימני יורד כי זרימת השליה נפסקה. המחיצה הראשונה נצמדת לשנייה, והנקב הסגלגל נסגר תפקודית.", c: [{ s: "EMB", p: 269, q: "and functionally the oval foramen closes" }] },
        { t: "עורקי הטבור נסגרים בכיווץ השריר החלק, כנראה בגלל גירוי חום, גירוי מכני ושינוי בריכוז החמצן. הסגירה התפקודית תוך דקות; הסגירה בסיבים נמשכת 2 עד 3 חודשים. הם הופכים לרצועות הטבור המדיאליות, והחלקים הקרובים לעורקים הוסיקליים העליונים.", c: [{ s: "EMB", p: 269, q: "Functionally the arteries close a" }, { s: "EMB", p: 269, q: "the proximal portions remain open as" }] },
        { t: "וריד הטבור וצינור הוורידים נסגרים זמן קצר אחרי עורקי הטבור. לכן דם מהשליה יכול להיכנס ליילוד זמן מה אחרי הלידה.", c: [{ s: "EMB", p: 269, q: "Hence blood from the placenta may enter the" }] },
        { t: "וריד הטבור הופך לליגמנטום טרס (ligamentum teres hepatis) בשפה התחתונה של הרצועה הסהרונית. צינור הוורידים הופך לליגמנטום ונוזום (ligamentum venosum).", c: [{ s: "EMB", p: 269, q: "the umbilical vein forms" }] },
        { t: "צינור העורקים נסגר כמעט מיד אחרי הלידה בכיווץ השריר, בתיווך ברדיקינין (bradykinin) שמשתחרר מהריאות בניפוח הראשון. הסגירה האנטומית נמשכת 1 עד 3 חודשים. במבוגר הוא ליגמנטום ארטריוזום.", c: [{ s: "EMB", p: 269, q: "it is mediated by bradykinin" }] },
        { t: "הנשימה הראשונה לוחצת את המחיצה הראשונה אל השנייה. בימים הראשונים הסגירה הפיכה: בכי יוצר זרימה מימין לשמאל, וזה מסביר תקופות של כיחלון (cyanosis) ביילוד.", c: [{ s: "EMB", p: 269, q: "which accounts for cyanotic periods in the newborn" }, { s: "EMB", p: 270, fig: "11.48" }] },
        { t: "הצמדה קבועה מובילה לאיחוי המחיצות בתוך כשנה. ב־20% הסגירה האנטומית לעולם אינה מושלמת (probe patent foramen ovale).", c: [{ s: "EMB", p: 269, q: "leads to fusion of the two septa in about 1 year" }] }
      ] },
      { h: "סיכום פרק 11 ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "כל מערכת הדם, הלב, כלי הדם ותאי הדם, מקורה במזודרם. ביום 22 שני הצינורות כבר צינור לב אחד, ובשבועות 4 עד 7 הלב מתחלק לארבעה חדרים.", c: [{ s: "EMB", p: 271, q: "originates from the mesodermal germ layer" }] },
        { t: "שלוש מערכות ורידים: החלמון הופכת למערכת השער, הקרדינלית למערכת הוורידים הנבובים, והטבורית נעלמת אחרי הלידה.", c: [{ s: "EMB", p: 272, q: "Three systems can be recognized" }] },
        { t: "בלידה ובחודשים הראשונים: צינור העורקים נסגר; הנקב הסגלגל נסגר; וריד הטבור וצינור הוורידים הופכים לליגמנטום טרס ולליגמנטום ונוזום; עורקי הטבור הופכים לרצועות הטבור המדיאליות.", c: [{ s: "EMB", p: 273, q: "following changes take place at birth" }, { s: "EMB", p: 273, q: "the umbilical arteries form" }] },
        { t: "שאלות לתרגול מהספר: באולטרסאונד בשבוע 12 חסר חלק מתחת לקורת \"הצלב\" בתמונת ארבעת החדרים; יילוד עם מומי פנים קשים והיפוך העורקים הגדולים; איזו רקמה מחלקת את הלב; ומטופלת עם קושי בבליעה.", c: [{ s: "EMB", p: 273, q: "reveals an abnormal image of the fetal heart" }] },
        { t: "התשובות אינן בעותק הספר. רמזים מהפרק: הצלב בעמוד 243; ציצת העצבים בעמוד 246; הכריות האנדוקרדיאליות בעמוד 236; מומי קשת אבי העורקים בעמוד 261.", c: [{ s: "EMB", p: 243, q: "The integrity of this cross is an important sign" }, { s: "EMB", p: 246, q: "Neural crest cells, migrating from the edges of the neural folds" }, { s: "EMB", p: 236, q: "known as endocardial cushions" }, { s: "EMB", p: 261, q: "With a double aortic arch" }] }
      ] }
    ],
    quiz: [
      { sec: "מחזור הדם העוברי", q: "מהו רוויון החמצן בדם שמגיע מהשליה בווריד הטבור?", o: ["כ־80%", "כ־58%", "כ־100%", "כ־30%"], a: 0,
        e: "בווריד הטבור כ־80%. בעורקי הטבור, בדרך חזרה לשליה, כ־58%.", c: [{ s: "EMB", p: 267, q: "about 80% saturated with oxygen" }] },
      { sec: "מחזור הדם העוברי", q: "למה רוב הדם בעורק הריאה של העובר עובר לאבי העורקים ולא לריאות?", o: ["התנגודת בכלי הריאה גבוהה", "עורק הריאה סגור", "הנקב הסגלגל מסיט אותו", "הריאות כבר נושמות"], a: 0,
        e: "בעובר התנגודת בכלי הריאה גבוהה, ולכן רוב הדם עובר בצינור העורקים לאבי העורקים היורד.", c: [{ s: "EMB", p: 268, q: "pulmonary vessels is high" }] },
      { sec: "מחזור הדם העוברי", q: "אילו איברים מקבלים את הדם המחומצן ביותר בעובר?", o: ["שריר הלב והמוח", "הכליות והגפיים התחתונות", "הריאות", "הכבד והמעי"], a: 0,
        e: "העורקים הכליליים ועורקי התרדמה הם הענפים הראשונים של אבי העורקים העולה.", c: [{ s: "EMB", p: 267, q: "the heart musculature and the brain are supplied with well" }] },
      { sec: "השינויים בלידה", q: "מה גורם לסגירה התפקודית של הנקב הסגלגל בלידה?", o: ["עליית הלחץ בפרוזדור השמאלי וירידתו בימני", "כיווץ שריר בדופן הנקב", "ברדיקינין מהריאות", "גדילת המחיצה השנייה"], a: 0,
        e: "הלחץ בפרוזדור השמאלי עולה (יותר דם מהריאות) ובימני יורד (אין זרימת שליה). המחיצה הראשונה נצמדת לשנייה.", c: [{ s: "EMB", p: 269, q: "and functionally the oval foramen closes" }] },
      { sec: "השינויים בלידה", q: "למה יילוד עלול להיות כחלחל בזמן בכי בימים הראשונים?", o: ["סגירת הנקב הסגלגל עדיין הפיכה, והבכי יוצר זרימה מימין לשמאל", "צינור הוורידים נפתח מחדש", "עורקי הטבור עדיין פתוחים", "הריאות עוד לא התחילו לעבוד"], a: 0,
        e: "בימים הראשונים הסגירה הפיכה. בכי יוצר זרימה מימין לשמאל דרך הנקב, וזה גורם לכיחלון.", c: [{ s: "EMB", p: 269, q: "which accounts for cyanotic periods in the newborn" }] },
      { sec: "השינויים בלידה", q: "מה מתווך את סגירת צינור העורקים אחרי הלידה?", o: ["ברדיקינין שמשתחרר מהריאות בניפוח הראשון", "עלייה בלחץ בפרוזדור השמאלי", "קשירת חבל הטבור", "hCG"], a: 0,
        e: "צינור העורקים נסגר בכיווץ שריר, בתיווך ברדיקינין מהריאות. במבוגר הוא ליגמנטום ארטריוזום.", c: [{ s: "EMB", p: 269, q: "it is mediated by bradykinin" }] },
      { sec: "השינויים בלידה", q: "למה דם מהשליה יכול להמשיך להגיע ליילוד זמן מה אחרי הלידה?", o: ["וריד הטבור נסגר מאוחר יותר מעורקי הטבור", "עורקי הטבור נסגרים אחרונים", "צינור העורקים נשאר פתוח", "הנקב הסגלגל פתוח"], a: 0,
        e: "וריד הטבור וצינור הוורידים נסגרים זמן קצר אחרי עורקי הטבור.", c: [{ s: "EMB", p: 269, q: "Hence blood from the placenta may enter the" }] }
    ]
  },
  {
    id: "lungs", unit: 1, src: "EMB", draft: 1, title: "מערכת הנשימה והבשלת הריאות", pages: "EMB 275–284",
    concept: {
      what: "מערכת הנשימה צומחת מהדופן הקדמית של המעי הקדמי בשבוע הרביעי. הריאות מבשילות בשלבים, ובחודש השביעי חילוף גזים כבר אפשרי. סורפקטנט מונע קריסת נאדיות.",
      why: "מיילדת פוגשת את תוצאות הבשלת הריאות בכל לידה מוקדמת: תסמונת מצוקה נשימתית, סורפקטנט וטיפול בסטרואידים. גם ריבוי מי שפיר עשוי לרמוז על מום בוושט.",
      c: [{ s: "EMB", p: 275, q: "the respiratory diverticulum (lung bud) appears as" }, { s: "EMB", p: 283, q: "Surfactant is particularly important for survival of the premature infant" }]
    },
    lesson: [
      { h: "ניצן הריאה ומומי הוושט והקנה", covers: ["Respiratory System", "Formation of the Lung Buds"], pts: [
        { t: "בעובר בן כ־4 שבועות מופיע ניצן הריאה (respiratory diverticulum) כבליטה מהדופן הקדמית של המעי הקדמי (foregut). מיקומו נקבע באותות מהמזנכים, ובהם גורמי גדילה של פיברובלסטים (FGFs).", c: [{ s: "EMB", p: 275, q: "the respiratory diverticulum (lung bud) appears as" }, { s: "EMB", p: 276, fig: "12.1" }] },
        { t: "האפיתל של הגרון, הקנה, הסימפונות והריאות כולו מהאנדודרם. הסחוס, השריר ורקמת החיבור מהמזודרם הספלנכני.", c: [{ s: "EMB", p: 275, q: "is entirely of endodermal origin" }] },
        { t: "שני רכסים (tracheoesophageal ridges) מפרידים את הניצן מהמעי הקדמי. כשהם מתאחים למחיצה, המעי הקדמי מתחלק לוושט (מאחור) ולקנה וניצני הריאה (מלפנים). הקשר ללוע נשמר דרך פתח הגרון.", c: [{ s: "EMB", p: 275, q: "the foregut is divided into a" }, { s: "EMB", p: 276, fig: "12.2" }] },
        { t: "חלוקה לא תקינה גורמת לאטרזיה של הוושט (esophageal atresia), עם או בלי פיסטולה בין הקנה לוושט (TEF, tracheoesophageal fistula). שכיחות: כ־1 ל־3000 לידות.", c: [{ s: "EMB", p: 276, q: "These defects occur in approximately in 1/3000" }] },
        { t: "ב־90% הוושט העליון מסתיים בכיס עיוור, והתחתון מחובר לקנה בפיסטולה. אטרזיה בודדת ופיסטולה מסוג H בלי אטרזיה: 4% כל אחת. וריאציות אחרות: כ־1% כל אחת.", c: [{ s: "EMB", p: 277, q: "Isolated esophageal atresia" }, { s: "EMB", p: 277, fig: "12.3" }] },
        { t: "ב־33% יש גם מומי לב. TEF הוא חלק מאסוציאציית VACTERL.", c: [{ s: "EMB", p: 277, q: "which occur in 33% of these cases" }] },
        { t: "סיבוך: ריבוי מי שפיר (polyhydramnios), כי מי השפיר אינם מגיעים לקיבה ולמעי. תוכן קיבה או מי שפיר עלולים להיכנס לקנה דרך הפיסטולה ולגרום לדלקת ריאות.", c: [{ s: "EMB", p: 277, q: "A complication of some TEFs is polyhydramnios" }] }
      ] },
      { h: "הגרון, הקנה והסימפונות", covers: ["Larynx", "Trachea, Bronchi, and Lungs"], pts: [
        { t: "ציפוי הגרון מהאנדודרם. הסחוסים והשרירים ממזנכים של קשתות הלוע הרביעית והשישית. פתח הגרון משתנה מסדק לצורת T, ואחר כך לצורתו הבוגרת כשנוצרים סחוסי התריס, הטבעת והאריטנואיד.", c: [{ s: "EMB", p: 277, q: "The internal lining of the larynx originates from endoderm" }, { s: "EMB", p: 278, fig: "12.4" }] },
        { t: "אפיתל הגרון מתרבה וסוגר זמנית את החלל. אחר כך הוא נפתח מחדש, ונוצרים חדרי הגרון (laryngeal ventricles), שתחומים בקפלים שהופכים למיתרי הקול האמיתיים והמדומים.", c: [{ s: "EMB", p: 278, q: "false and true vocal cords" }] },
        { t: "כל שרירי הגרון מעוצבבים בענפי עצב הוואגוס (העצב ה־10): העצב הגרוני העליון לקשת הרביעית, והעצב הגרוני החוזר לקשת השישית.", c: [{ s: "EMB", p: 278, q: "all laryngeal muscles are innervated by branches" }] },
        { t: "בתחילת השבוע החמישי ניצני הסימפונות יוצרים את הסימפון הראשי הימני והשמאלי. מימין נוצרים שלושה סימפונות משניים, ומשמאל שניים: מכאן שלוש אונות בריאה הימנית ושתיים בשמאלית.", c: [{ s: "EMB", p: 278, q: "The right then forms three secondary bronchi" }, { s: "EMB", p: 279, fig: "12.5" }] },
        { t: "הריאות מתרחבות לתוך חלל הגוף. המזודרם שמכסה אותן הופך לקרום הצדר הקרבי (visceral pleura), והמזודרם הסומטי שמצפה את דופן הגוף לקרום הצדר הקירי (parietal pleura). ביניהם חלל הצדר.", c: [{ s: "EMB", p: 279, q: "develops into the visceral pleura" }] },
        { t: "הסימפונות המשניים מתפצלים שוב ושוב: 10 סימפונות מקטעיים בריאה הימנית ו־8 בשמאלית. עד סוף החודש השישי נוצרים כ־17 דורות של פיצולים, ועוד 6 אחרי הלידה.", c: [{ s: "EMB", p: 280, q: "By the end of the sixth month, approximately 17 generations" }] },
        { t: "הפיצול מווסת באינטראקציה בין האנדודרם למזודרם הספלנכני, באותות FGF. בלידה התפצלות הקנה נמצאת מול החוליה החזית הרביעית.", c: [{ s: "EMB", p: 280, q: "bifurcation of the trachea is opposite the fourth thoracic vertebra" }] }
      ] },
      { h: "הבשלת הריאות וסורפקטנט", fig: "lungmat", covers: ["Maturation of the Lungs (Table 12.1)"], pts: [
        { t: "טבלה 12.1: שלב דמוי בלוטה (pseudoglandular, שבועות 5 עד 16): נוצרים סימפונוני קצה, בלי סימפונוני נשימה ובלי נאדיות. שלב התעלות (canalicular, שבועות 16 עד 26): כל סימפונון קצה מתחלק לסימפונוני נשימה, ואלה לצינורות נאדיות.", c: [{ s: "EMB", p: 281, tab: "12.1" }] },
        { t: "שלב שקי הקצה (terminal sac, משבוע 26 עד הלידה): נוצרים נאדיות ראשוניות, והנימים נצמדים אליהן. שלב הנאדיות (alveolar, מחודש 8 עד הילדות): נאדיות בוגרות עם מגע הדוק בין האפיתל לנימים.", c: [{ s: "EMB", p: 281, tab: "12.1" }] },
        { t: "נשימה אפשרית כשחלק מתאי סימפונוני הנשימה הקוביים הופכים לתאים דקים ושטוחים, צמודים לנימי דם ולימפה. בחודש השביעי יש מספיק נימים לחילוף גזים, והפג יכול לשרוד.", c: [{ s: "EMB", p: 281, q: "the premature infant is able to survive" }, { s: "EMB", p: 281, fig: "12.8" }] },
        { t: "תאי נאדיות מסוג I (type I alveolar epithelial cells) נעשים דקים, והנימים בולטים לתוך השקים. המגע ההדוק הזה הוא מחסום הדם־אוויר (blood-air barrier).", c: [{ s: "EMB", p: 282, q: "This intimate contact" }, { s: "EMB", p: 282, fig: "12.9" }] },
        { t: "בגוף הפרק (עמוד 282) כתוב שאין נאדיות בוגרות לפני הלידה. בטבלה 12.1 שלב הנאדיות מתחיל בחודש 8. שני הנתונים מהספר.", c: [{ s: "EMB", p: 282, q: "Mature alveoli are not present before birth" }, { s: "EMB", p: 281, tab: "12.1" }] },
        { t: "בסוף החודש השישי מופיעים תאי נאדיות מסוג II. הם מייצרים סורפקטנט (surfactant), נוזל עשיר בפוספוליפידים שמוריד את מתח הפנים בין האוויר לנאדית.", c: [{ s: "EMB", p: 282, q: "type II alveolar epithelial cells, produce surfactant" }] },
        { t: "לפני הלידה הריאות מלאות נוזל: הרבה כלוריד, מעט חלבון, מעט ריר וסורפקטנט. כמות הסורפקטנט עולה במיוחד בשבועיים האחרונים לפני הלידה.", c: [{ s: "EMB", p: 282, q: "particularly during the last 2 weeks before birth" }] },
        { t: "תנועות נשימה של העובר מתחילות לפני הלידה וגורמות לשאיפת מי שפיר. הן חשובות לגירוי התפתחות הריאות ולאימון שרירי הנשימה.", c: [{ s: "EMB", p: 282, q: "Fetal breathing movements begin before birth" }] },
        { t: "בתחילת הנשימה רוב נוזל הריאות נספג לנימי הדם והלימפה, ומעט נפלט דרך הקנה בלידה. הסורפקטנט נשאר כשכבה דקה על קרומי הנאדיות. בלעדיו הנאדיות היו קורסות בנשיפה (atelectasis).", c: [{ s: "EMB", p: 282, q: "the alveoli would collapse during expiration (atelectasis)" }] },
        { t: "אחרי הלידה הריאות גדלות בעיקר בגלל עלייה במספר סימפונוני הנשימה והנאדיות, ולא בגודלן. בלידה יש רק כשישית ממספר הנאדיות הבוגר; השאר נוצרות ב־10 השנים הראשונות.", c: [{ s: "EMB", p: 283, q: "only one-sixth of the" }] }
      ] },
      { h: "תסמונת מצוקה נשימתית ומומי ריאה", covers: [], pts: [
        { t: "סורפקטנט חשוב במיוחד להישרדות הפג. כשאין מספיק, מתח הפנים גבוה והנאדיות קורסות בנשיפה: תסמונת מצוקה נשימתית (RDS, respiratory distress syndrome), סיבת מוות שכיחה בפגים.", c: [{ s: "EMB", p: 283, q: "respiratory distress syndrome (RDS) develops" }] },
        { t: "בנאדיות הקרוסות נוזל עשיר בחלבון, ממברנות היאליניות (hyaline membranes) וגופים למלריים. לכן RDS נקראת גם מחלת הממברנות ההיאליניות (hyaline membrane disease). היא אחראית לכ־20% ממקרי המוות ביילודים.", c: [{ s: "EMB", p: 283, q: "accounts for approx" }] },
        { t: "סורפקטנט מלאכותי וטיפול בגלוקוקורטיקואידים לעידוד ייצור סורפקטנט הפחיתו את התמותה, ואפשרו הישרדות של תינוקות שנולדו אפילו ב־5.5 חודשי היריון (לפי הספר).", c: [{ s: "EMB", p: 283, q: "as young as 5.5 months of gestation" }] },
        { t: "מומים גסים (קנה עיוור בלי ריאות, היעדר ריאה אחת) נדירים. פיצולים חריגים של הסימפונות שכיחים יותר; משמעותם התפקודית קטנה, אבל הם עלולים להפריע בברונכוסקופיה. יש גם אונות ריאה חוץ־רחמיות מהקנה או מהוושט.", c: [{ s: "EMB", p: 283, q: "Abnormal divisions of the bronchial tree are more common" }] },
        { t: "החשובות ביותר קלינית: ציסטות מולדות בריאה, מהרחבת סימפונות. הן מתנקזות רע וגורמות לזיהומים כרוניים.", c: [{ s: "EMB", p: 283, q: "Most important clinically are congenital cysts of the lung" }] },
        { t: "שאלות לתרגול מהספר: ריבוי מי שפיר ועודף נוזל בפה בלידה; ותינוק שנולד בחודש 6 להיריון עם קשיי נשימה. התשובות אינן בעותק. רמזים: TEF בעמוד 277; סורפקטנט בעמוד 283.", c: [{ s: "EMB", p: 284, q: "A prenatal ultrasound revealed polyhydramnios" }, { s: "EMB", p: 277, q: "A complication of some TEFs is polyhydramnios" }, { s: "EMB", p: 283, q: "Surfactant is particularly important for survival of the premature infant" }] }
      ] },
      { h: "סיכום פרק 12", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "מערכת הנשימה היא בליטה מהדופן הקדמית של המעי הקדמי. האפיתל מהאנדודרם; הסחוס, השריר ורקמת החיבור מהמזודרם.", c: [{ s: "EMB", p: 283, q: "The respiratory system is an outgrowth of the ventral wall of the foregut" }] },
        { t: "אחרי השלב דמוי הבלוטה (שבועות 5 עד 16) ושלב התעלות (16 עד 26), התאים הקוביים הופכים לתאי נאדיות מסוג I. בחודש השביעי חילוף גזים אפשרי.", c: [{ s: "EMB", p: 284, q: "After a pseudoglandular (5–16 weeks) and canalicular (16–26 weeks)" }] },
        { t: "חוסר סורפקטנט בפג גורם ל־RDS בגלל קריסת הנאדיות הראשוניות.", c: [{ s: "EMB", p: 284, q: "Absent or" }] }
      ] }
    ],
    quiz: [
      { sec: "ניצן הריאה ומומי הוושט והקנה", q: "מאיזו שכבת נבט מגיע האפיתל של דרכי הנשימה?", o: ["אנדודרם", "אקטודרם", "מזודרם ספלנכני", "ציצת העצבים"], a: 0,
        e: "האפיתל מהאנדודרם. הסחוס, השריר ורקמת החיבור מהמזודרם הספלנכני.", c: [{ s: "EMB", p: 275, q: "is entirely of endodermal origin" }] },
      { sec: "ניצן הריאה ומומי הוושט והקנה", q: "למה TEF עלול לגרום לריבוי מי שפיר?", o: ["מי השפיר אינם מגיעים לקיבה ולמעי", "העובר מייצר יותר שתן", "השליה מייצרת יותר נוזל", "הריאות מפרישות יותר נוזל"], a: 0,
        e: "בחלק מסוגי TEF העובר אינו יכול להעביר את מי השפיר לקיבה ולמעי.", c: [{ s: "EMB", p: 277, q: "A complication of some TEFs is polyhydramnios" }] },
      { sec: "הגרון, הקנה והסימפונות", q: "כמה אונות יש בריאה השמאלית, ולמה?", o: ["שתיים: משמאל נוצרים שני סימפונות משניים", "שלוש: משמאל נוצרים שלושה סימפונות משניים", "אחת", "ארבע"], a: 0,
        e: "מימין שלושה סימפונות משניים ושלוש אונות; משמאל שניים ושתיים.", c: [{ s: "EMB", p: 278, q: "The right then forms three secondary bronchi" }] },
      { sec: "הבשלת הריאות וסורפקטנט", q: "אילו תאים מייצרים סורפקטנט?", o: ["תאי נאדיות מסוג II", "תאי נאדיות מסוג I", "תאי אנדותל", "תאי בלוטות הסימפונות"], a: 0,
        e: "תאי נאדיות מסוג II מופיעים בסוף החודש השישי ומייצרים סורפקטנט.", c: [{ s: "EMB", p: 282, q: "type II alveolar epithelial cells, produce surfactant" }] },
      { sec: "הבשלת הריאות וסורפקטנט", q: "באיזה חודש יש מספיק נימים לחילוף גזים, כך שפג יכול לשרוד?", o: ["החודש השביעי", "החודש החמישי", "החודש התשיעי", "החודש הרביעי"], a: 0,
        e: "בחודש השביעי יש מספיק נימים לחילוף גזים.", c: [{ s: "EMB", p: 281, q: "the premature infant is able to survive" }] },
      { sec: "הבשלת הריאות וסורפקטנט", q: "איזה חלק ממספר הנאדיות הבוגר קיים בלידה?", o: ["כשישית", "כמחצית", "כולן", "כעשירית"], a: 0,
        e: "בלידה יש כשישית; השאר נוצרות ב־10 השנים הראשונות.", c: [{ s: "EMB", p: 283, q: "only one-sixth of the" }] },
      { sec: "תסמונת מצוקה נשימתית ומומי ריאה", q: "מה גורם ל־RDS בפג?", o: ["חוסר סורפקטנט, ולכן הנאדיות קורסות בנשיפה", "עודף סורפקטנט", "פיסטולה בין הקנה לוושט", "חוסר בתאי נאדיות מסוג I בלבד"], a: 0,
        e: "בלי מספיק סורפקטנט מתח הפנים גבוה והנאדיות קורסות.", c: [{ s: "EMB", p: 283, q: "respiratory distress syndrome (RDS) develops" }] }
    ]
  },
  {
    id: "foregut", unit: 1, src: "EMB", draft: 1, title: "מערכת העיכול: המעי הקדמי, הוושט והקיבה", pages: "EMB 285–298",
    concept: {
      what: "צינור העיכול נוצר כשקיפול העובר סוגר חלק משק החלמון בתוך הגוף. הוא מתחלק למעי לועי, קדמי, אמצעי ואחורי. מהמעי הקדמי נוצרים הוושט, הקיבה ותחילת התריסריון.",
      why: "אטרזיה של הוושט גורמת לריבוי מי שפיר, והיצרות של שוער הקיבה גורמת להקאות קשות בתינוקות. מיילדת צריכה לקשר בין הממצא בהיריון או ביילוד לבין מקורו.",
      c: [{ s: "EMB", p: 285, q: "a portion of the endoderm-lined yolk sac cavity is incorporated" }, { s: "EMB", p: 291, q: "resulting in accumulation of excess fluid in the amniotic sac" }]
    },
    lesson: [
      { h: "חלוקת צינור העיכול ובקרתה", fig: "gutparts", covers: ["Digestive System", "Divisions of the Gut Tube", "Molecular Regulation of Gut Tube Development"], pts: [
        { t: "בעקבות קיפול העובר מהראש לזנב ומהצדדים, חלק מחלל שק החלמון, המצופה אנדודרם, נכנס לגוף העובר ויוצר את המעי הראשוני (primitive gut). שק החלמון והאלנטואיס נשארים מחוץ לעובר.", c: [{ s: "EMB", p: 285, q: "a portion of the endoderm-lined yolk sac cavity is incorporated" }, { s: "EMB", p: 286, fig: "13.1" }] },
        { t: "בקצה הראשי והזנבי המעי הוא צינור עיוור: המעי הקדמי (foregut) והמעי האחורי (hindgut). האמצעי, המעי האמצעי (midgut), מחובר זמנית לשק החלמון בצינור החלמון (vitelline duct).", c: [{ s: "EMB", p: 285, q: "remains temporally connected to the yolk sac by means of the vitelline duct" }] },
        { t: "ארבעה חלקים: המעי הלועי, מקרום הלוע־פה עד ניצן הקנה והסמפונות (בפרק 15); המעי הקדמי, עד ניצן הכבד; המעי האמצעי, מתחת לניצן הכבד עד שני השלישים הימניים של המעי הרוחבי; המעי האחורי, מהשליש השמאלי של המעי הרוחבי עד קרום הקלואקה.", c: [{ s: "EMB", p: 285, q: "The foregut lies caudal to the pharyngeal tube" }, { s: "EMB", p: 285, q: "The hindgut extends from the left third of the transverse colon" }] },
        { t: "האנדודרם יוצר את אפיתל מערכת העיכול ואת רקמת הבלוטות (הכבד והלבלב). השריר, רקמת החיבור והצפק בדופן המעי מהמזודרם הקרביי (splanchnic mesoderm).", c: [{ s: "EMB", p: 285, q: "Endoderm forms the epithelial lining of the digestive tract" }] },
        { t: "ההתמיינות תלויה ביחסי גומלין בין האנדודרם למזודרם שסביבו. SHH מהאנדודרם משרה במזודרם קוד של גני HOX, והמזודרם \"מורה\" לאנדודרם מה ליצור: מעי דק, מעי עיוור, מעי גס וקלואקה.", c: [{ s: "EMB", p: 286, q: "Induction of this HOX code is a result of sonic hedgehog" }, { s: "EMB", p: 287, fig: "13.2" }] }
      ] },
      { h: "המזנטריות", covers: ["Mesenteries"], pts: [
        { t: "מזנטריום (mesentery) הוא שכבה כפולה של צפק שעוטפת איבר ומחברת אותו לדופן הגוף. איבר כזה נקרא תוך־צפקי (intraperitoneal). איבר שצמוד לדופן האחורית ומכוסה בצפק רק מלפנים, כמו הכליות, נקרא מאחורי הצפק (retroperitoneal). במזנטריות עוברים כלי דם, עצבים ולימפה.", c: [{ s: "EMB", p: 287, q: "double layers of peritoneum that enclose an organ" }] },
        { t: "עד השבוע החמישי רוב המעי תלוי מהדופן האחורית במזנטריום הגבי (dorsal mesentery), מסוף הוושט עד הקלואקה. באזור הקיבה הוא המזוגסטריום הגבי, או האומנטום הגדול (greater omentum); בתריסריון, במעי הגס ובלולאות המעי הדק יש לו שמות משלו.", c: [{ s: "EMB", p: 289, q: "In the region of the stomach it forms the dorsal mesogastrium or greater omentum" }, { s: "EMB", p: 289, fig: "13.4" }] },
        { t: "המזנטריום הבטני (ventral mesentery) קיים רק בסוף הוושט, בקיבה ובתחילת התריסריון, ומקורו במחיצה הרוחבית (septum transversum). הכבד גדל לתוכו ומחלק אותו לאומנטום הקטן (lesser omentum) ולרצועה הסהרונית (falciform ligament).", c: [{ s: "EMB", p: 289, q: "is derived from the septum transversum" }] }
      ] },
      { h: "הוושט ומומיו", covers: ["Foregut", "ESOPHAGUS", "Esophageal Abnormalities"], pts: [
        { t: "בעובר בן 4 שבועות מופיע ניצן הריאה בדופן הקדמית של המעי הקדמי. המחיצה בין הקנה לוושט (tracheoesophageal septum) מפרידה בין החלק הקדמי, שיהיה מערכת הנשימה, לחלק האחורי: הוושט.", c: [{ s: "EMB", p: 290, q: "The tracheoesophageal septum gradually partitions this diverticulum" }] },
        { t: "בהתחלה הוושט קצר, ועם ירידת הלב והריאות הוא מתארך מהר. בשני השלישים העליונים השריר מפוספס ומעוצבב על ידי עצב הוואגוס; בשליש התחתון השריר חלק.", c: [{ s: "EMB", p: 290, q: "with descent of the heart and lungs it lengthens rapidly" }, { s: "EMB", p: 291, q: "the muscle coat is smooth in the lower third" }] },
        { t: "אטרזיה של הוושט ופיסטולה בין הקנה לוושט נובעות מסטייה של המחיצה לאחור או מגורם מכני. בצורה השכיחה (90%) הוושט העליון מסתיים בכיס עיוור, והתחתון מחובר לקנה ממש מעל ההתפצלות.", c: [{ s: "EMB", p: 291, q: "In its most common form the proximal part of the esophagus ends as a blind sac" }, { s: "EMB", p: 291, fig: "13.7" }] },
        { t: "באטרזיה של הוושט מי השפיר אינם עוברים למעי, ולכן הם מצטברים: ריבוי מי שפיר (polyhydramnios).", c: [{ s: "EMB", p: 291, q: "resulting in accumulation of excess fluid in the amniotic sac" }] },
        { t: "היצרות של הוושט (esophageal stenosis), לרוב בשליש התחתון, נגרמת מפתיחה חוזרת חלקית, ממומי כלי דם או מפגיעה באספקת הדם. אם הוושט אינו מתארך מספיק, הקיבה נמשכת דרך הסרעפת: בקע סרעפתי מולד (congenital hiatal hernia).", c: [{ s: "EMB", p: 291, q: "producing esophageal stenosis, usually in the lower third" }, { s: "EMB", p: 292, q: "The result is a congenital hiatal hernia" }] }
      ] },
      { h: "הקיבה, הטחול והאומנטום", fig: "stomachrot", covers: ["STOMACH", "Stomach Abnormalities"], pts: [
        { t: "הקיבה מופיעה בשבוע הרביעי כהרחבה של המעי הקדמי. היא מסתובבת 90 מעלות עם כיוון השעון סביב הציר האורכי: הצד השמאלי פונה קדימה. לכן עצב הוואגוס השמאלי מעצבב את הדופן הקדמית, והימני את האחורית. הדופן האחורית גדלה מהר יותר ויוצרת את העקמומיות הגדולה.", c: [{ s: "EMB", p: 292, q: "The stomach rotates 90" }, { s: "EMB", p: 293, q: "forming the greater and lesser curvatures" }, { s: "EMB", p: 292, fig: "13.8" }] },
        { t: "סיבוב נוסף סביב ציר קדמי־אחורי מזיז את השוער (pylorus) ימינה ולמעלה ואת הקרדיה שמאלה ומעט למטה. הציר הסופי: משמאל למעלה לימין למטה.", c: [{ s: "EMB", p: 293, q: "such that the caudal or pyloric part moves to the right and upward" }] },
        { t: "הסיבוב מושך את המזוגסטריום הגבי שמאלה ויוצר מאחורי הקיבה את שק האומנטום (omental bursa, lesser peritoneal sac). בשבוע החמישי מופיע הטחול (spleen) בין שני עלי המזוגסטריום הגבי. הוא נשאר תוך־צפקי, מחובר לכליה השמאלית ולקיבה ברצועות.", c: [{ s: "EMB", p: 293, q: "creating a space behind the stomach called the omental bursa" }, { s: "EMB", p: 293, q: "the spleen primordium appears as a mesodermal proliferation" }, { s: "EMB", p: 294, fig: "13.10" }] },
        { t: "זנב הלבלב, שגדל לתוך המזוגסטריום הגבי, נצמד לדופן האחורית ונעשה מאחורי הצפק. איבר שהיה מכוסה בצפק ואחר כך נצמד לדופן נקרא מאחורי הצפק משני (secondarily retroperitoneal).", c: [{ s: "EMB", p: 295, q: "are said to be secondarily retroperitoneal" }] },
        { t: "המזוגסטריום הגבי ממשיך לגדול כלפי מטה כסינר כפול מעל המעי הרוחבי ולולאות המעי הדק: האומנטום הגדול. מאוחר יותר שכבותיו מתאחות.", c: [{ s: "EMB", p: 295, q: "This double-leafed apron is the greater omentum" }, { s: "EMB", p: 296, fig: "13.13" }] },
        { t: "מהמזוגסטריום הבטני (מהמחיצה הרוחבית) נוצרים הצפק של הכבד, הרצועה הסהרונית והאומנטום הקטן. בשולי הרצועה הסהרונית עובר וריד הטבור, שאחרי הלידה הופך לליגמנטום טרס (ligamentum teres hepatis). בשולי האומנטום הקטן עוברים צינור המרה, וריד השער ועורק הכבד (portal triad), והם יוצרים את גג נקב וינסלו (epiploic foramen of Winslow).", c: [{ s: "EMB", p: 295, q: "which is obliterated after birth to form the round ligament of the liver" }, { s: "EMB", p: 295, q: "contains the bile duct, portal vein, and hepatic artery" }] },
        { t: "היצרות השוער (pyloric stenosis): עיבוי של שריר השוער, בעיקר המעגלי. מהמומים השכיחים בקיבה של תינוקות, וכנראה מתפתח בחיי העובר. הפתח צר מאוד והמזון אינו עובר, ולכן יש הקאות קשות.", c: [{ s: "EMB", p: 297, q: "Pyloric stenosis occurs when the circular" }, { s: "EMB", p: 297, q: "resulting in severe vomiting" }] }
      ] },
      { h: "התריסריון", covers: ["DUODENUM"], pts: [
        { t: "התריסריון (duodenum) נוצר מסוף המעי הקדמי ומתחילת המעי האמצעי; הגבול ביניהם ממש אחרי ניצן הכבד. עם סיבוב הקיבה הוא מקבל צורת C ומסתובב ימינה.", c: [{ s: "EMB", p: 297, q: "The terminal part of the foregut and the cephalic part of the midgut form the duodenum" }] },
        { t: "התריסריון וראש הלבלב נלחצים לדופן האחורית ונעשים מאחורי הצפק. רק חלק קטן ליד השוער (duodenal cap) נשאר תוך־צפקי.", c: [{ s: "EMB", p: 298, q: "the duodenum and head of the pancreas become fixed in a retroperitoneal position" }] },
        { t: "בחודש השני חלל התריסריון נסגר בגלל שגשוג תאים בדופן, ונפתח שוב זמן קצר אחר כך. התריסריון מקבל דם גם מהעורק הצליאקי (של המעי הקדמי) וגם מהעורק המזנטרי העליון (של המעי האמצעי).", c: [{ s: "EMB", p: 298, q: "During the second month, the lumen of the duodenum is obliterated" }, { s: "EMB", p: 298, q: "the duodenum is supplied by branches of both arteries" }, { s: "EMB", p: 299, fig: "13.18" }] }
      ] }
    ],
    quiz: [
      { sec: "חלוקת צינור העיכול ובקרתה", q: "מאיזו שכבת נבט נוצר אפיתל מערכת העיכול?", o: ["אנדודרם", "אקטודרם", "מזודרם קרביי", "ציצת העצבים"], a: 0,
        e: "האנדודרם יוצר את האפיתל ואת רקמת הכבד והלבלב; השריר ורקמת החיבור מהמזודרם הקרביי.", c: [{ s: "EMB", p: 285, q: "Endoderm forms the epithelial lining of the digestive tract" }] },
      { sec: "הוושט ומומיו", q: "למה אטרזיה של הוושט גורמת לריבוי מי שפיר?", o: ["מי השפיר אינם עוברים למעי", "הכליות מייצרות יותר שתן", "השליה גדולה מדי", "העובר נושם מי שפיר"], a: 0,
        e: "בלי מעבר בוושט, מי השפיר שהעובר בולע אינם מגיעים למעי ומצטברים.", c: [{ s: "EMB", p: 291, q: "resulting in accumulation of excess fluid in the amniotic sac" }] },
      { sec: "הוושט ומומיו", q: "מה הצורה השכיחה של אטרזיה של הוושט?", o: ["וושט עליון עיוור ווושט תחתון מחובר לקנה", "וושט עליון מחובר לקנה ותחתון עיוור", "היצרות בלבד", "שני חלקים עיוורים בלי פיסטולה"], a: 0,
        e: "ב־90% הוושט העליון עיוור והתחתון מחובר לקנה ממש מעל ההתפצלות.", c: [{ s: "EMB", p: 291, q: "In its most common form the proximal part of the esophagus ends as a blind sac" }] },
      { sec: "הקיבה, הטחול והאומנטום", q: "מה התסמין העיקרי של היצרות השוער?", o: ["הקאות קשות", "שלשול", "צהבת", "ריבוי מי שפיר"], a: 0,
        e: "שריר השוער מעובה, הפתח צר מאוד והמזון אינו עובר.", c: [{ s: "EMB", p: 297, q: "resulting in severe vomiting" }] },
      { sec: "הקיבה, הטחול והאומנטום", q: "מה הופך וריד הטבור אחרי הלידה?", o: ["ליגמנטום טרס של הכבד", "האומנטום הקטן", "וריד השער", "צינור המרה"], a: 0,
        e: "וריד הטבור עובר בשולי הרצועה הסהרונית, ואחרי הלידה נסגר והופך לליגמנטום טרס.", c: [{ s: "EMB", p: 295, q: "which is obliterated after birth to form the round ligament of the liver" }] },
      { sec: "התריסריון", q: "מאילו עורקים מקבל התריסריון דם?", o: ["העורק הצליאקי והעורק המזנטרי העליון", "רק העורק המזנטרי התחתון", "רק העורק הצליאקי", "עורקי הכליה"], a: 0,
        e: "התריסריון נוצר משני חלקי מעי, ולכן מקבל ענפים משני העורקים.", c: [{ s: "EMB", p: 298, q: "the duodenum is supplied by branches of both arteries" }] }
    ]
  },
  {
    id: "liverpanc", unit: 1, src: "EMB", draft: 1, title: "הכבד, כיס המרה והלבלב", pages: "EMB 298–304",
    concept: {
      what: "הכבד והלבלב צומחים מהאנדודרם של סוף המעי הקדמי. הכבד של העובר הוא גם איבר לייצור דם, ולכן הוא גדול מאוד יחסית לגוף.",
      why: "אטרזיה של דרכי המרה גורמת לצהבת שאינה חולפת אצל תינוק, ולבלב טבעתי עלול לחסום את התריסריון. ידע על ייצור המרה ותאי האינסולין עוזר להבין את מצב הכבד והלבלב ביילוד.",
      c: [{ s: "EMB", p: 298, q: "The liver primordium appears in the middle of the third week" }, { s: "EMB", p: 300, q: "In the 10th week of development the weight of the liver" }]
    },
    lesson: [
      { h: "הכבד וכיס המרה", fig: "liverwt", covers: ["LIVER AND GALLBLADDER"], pts: [
        { t: "ניצן הכבד (hepatic diverticulum, liver bud) מופיע באמצע השבוע השלישי כבליטה של האנדודרם בקצה המעי הקדמי. תאיו מתרבים מהר וחודרים למחיצה הרוחבית (septum transversum), לוחית המזודרם בין חלל קרום הלב לגבעול שק החלמון.", c: [{ s: "EMB", p: 298, q: "The liver primordium appears in the middle of the third week" }, { s: "EMB", p: 299, q: "the mesodermal plate between the pericardial cavity" }, { s: "EMB", p: 296, fig: "13.14" }] },
        { t: "הקשר בין הניצן לתריסריון מצטמצם ויוצר את צינור המרה (bile duct). בליטה קטנה ממנו יוצרת את כיס המרה (gallbladder) ואת צינור כיס המרה (cystic duct).", c: [{ s: "EMB", p: 299, q: "forming the bile duct" }, { s: "EMB", p: 300, q: "this outgrowth gives rise to the gallbladder and the cystic duct" }] },
        { t: "חבלי תאי הכבד מתערבבים עם ורידי החלמון והטבור ויוצרים את הסינוסואידים. החבלים הופכים לתאי הכבד ולציפוי דרכי המרה. תאי ייצור הדם, תאי קופפר (Kupffer) ורקמת החיבור מגיעים מהמזודרם של המחיצה הרוחבית.", c: [{ s: "EMB", p: 300, q: "Hematopoietic cells, Kupffer cells, and connective tissue cells are derived from mesoderm" }] },
        { t: "המזודרם בין הכבד למעי הקדמי ובין הכבד לדופן הבטן הקדמית הופך לאומנטום הקטן ולרצועה הסהרונית. פני הכבד העליונים נשארים במגע עם שאר המחיצה הרוחבית, שתיצור את הגיד המרכזי של הסרעפת. אזור זה אינו מכוסה בצפק: האזור החשוף של הכבד (bare area).", c: [{ s: "EMB", p: 300, q: "will form the central tendon of the diaphragm" }, { s: "EMB", p: 300, q: "it is the bare area of the liver" }, { s: "EMB", p: 297, fig: "13.15" }] },
        { t: "בשבוע העשירי הכבד שוקל כ־10% ממשקל הגוף, בגלל הסינוסואידים הרבים ובעיקר בגלל ייצור הדם בו. הפעילות הזו פוחתת בחודשיים האחרונים, ובלידה נשארים רק איים קטנים. משקל הכבד בלידה: כ־5% ממשקל הגוף.", c: [{ s: "EMB", p: 300, q: "In the 10th week of development the weight of the liver" }, { s: "EMB", p: 300, q: "The weight of the liver is then only 5% of the total body weight" }] },
        { t: "בשבוע ה־12 בערך תאי הכבד מתחילים לייצר מרה. המרה נכנסת למעי, ותוכן המעי נעשה ירוק כהה. צינור המרה עובר בהדרגה אל מאחורי התריסריון.", c: [{ s: "EMB", p: 300, q: "when bile is formed by hepatic cells" }, { s: "EMB", p: 300, q: "its contents take on a dark green color" }] }
      ] },
      { h: "בקרת השראת הכבד ומומי הכבד ודרכי המרה", covers: ["Molecular Regulation of Liver Induction", "Liver and Gallbladder Abnormalities"], pts: [
        { t: "כל האנדודרם של המעי הקדמי יכול להפוך לכבד, אבל רקמות סביבו (אקטודרם, מזודרם שאינו של הלב, ובמיוחד המיתר) מעכבות זאת. FGF מהמזודרם של הלב חוסם את המעכבים באזור הכבד העתידי. זו השראה בדרך של הסרת עיכוב.", c: [{ s: "EMB", p: 300, q: "All of the foregut endoderm has the potential to express liver" }, { s: "EMB", p: 301, q: "by inhibiting an inhibitory factor of these same genes" }, { s: "EMB", p: 301, fig: "13.19" }] },
        { t: "שונות באונות הכבד, צינורות מרה נוספים וכפילות של כיס המרה שכיחים ובדרך כלל בלי תסמינים, אבל חשובים כשיש מחלה.", c: [{ s: "EMB", p: 301, q: "Accessory hepatic ducts and duplication of the gallbladder" }, { s: "EMB", p: 302, fig: "13.20" }] },
        { t: "דרכי המרה עוברות שלב מוצק. אם אינן נפתחות שוב נוצרת אטרזיה של דרכי המרה החוץ־כבדיות (extrahepatic biliary atresia): 1 ל־15,000 לידות חי. ב־15% עד 20% הצינורות הקרובים פתוחים והמום ניתן לתיקון; השאר בדרך כלל מתים בלי השתלת כבד (לפי הספר).", c: [{ s: "EMB", p: 301, q: "extrahepatic biliary atresia, occurs in 1/15,000 live births" }, { s: "EMB", p: 302, q: "but the remainder usually die unless they receive a liver transplant" }] },
        { t: "אטרזיה והיפופלזיה של דרכי המרה בתוך הכבד: נדירה (1 ל־100,000 לידות חי), אולי בגלל זיהומים בעובר. עלולה להיות קטלנית, אבל לרוב מהלכה ממושך ושפיר.", c: [{ s: "EMB", p: 302, q: "This rare abnormality (1/100,000 live births) may be caused by fetal infections" }] }
      ] },
      { h: "הלבלב", fig: "pancreas", covers: ["PANCREAS", "MOLECULAR REGULATION OF PANCREAS DEVELOPMENT", "Pancreatic Abnormalities"], pts: [
        { t: "הלבלב (pancreas) נוצר משני ניצנים מהאנדודרם של התריסריון: ניצן גבי במזנטריום הגבי וניצן בטני ליד צינור המרה. כשהתריסריון מסתובב, הניצן הבטני עובר לאחור ומתמקם מתחת לניצן הגבי ומאחוריו, ושניהם מתאחים.", c: [{ s: "EMB", p: 302, q: "The pancreas is formed by two buds originating from the endodermal lining of the duodenum" }, { s: "EMB", p: 303, q: "Finally the ventral bud comes to lie immediately below and behind the dorsal bud" }, { s: "EMB", p: 302, fig: "13.21" }] },
        { t: "הניצן הבטני יוצר את הזיז האונקינטי (uncinate process) ואת החלק התחתון של הראש; השאר מהניצן הגבי. הצינור הראשי (של וירסונג, Wirsung) נוצר מהחלק הרחוק של הצינור הגבי ומכל הצינור הבטני, ונכנס לתריסריון יחד עם צינור המרה בפטמה הגדולה. הצינור הנוסף (של סנטוריני, Santorini) נכנס בפטמה הקטנה. בכ־10% הצינורות אינם מתאחים.", c: [{ s: "EMB", p: 303, q: "The ventral bud forms the uncinate process" }, { s: "EMB", p: 303, q: "In about 10% of cases the duct system fails to fuse" }, { s: "EMB", p: 303, fig: "13.22" }] },
        { t: "בחודש השלישי נוצרים איי לנגרהנס (islets of Langerhans), והפרשת האינסולין מתחילה בחודש החמישי בערך. גם תאים שמפרישים גלוקגון וסומטוסטטין נוצרים מרקמת הלבלב.", c: [{ s: "EMB", p: 304, q: "Insulin secretion begins at approximately the fifth month" }] },
        { t: "בקרה: FGF ואקטיבין (activin) מהמיתר מדכאים את SHH באנדודרם של הלבלב העתידי, והגן PDX, גן מפתח להתפתחות הלבלב, עולה. תאים שמבטאים PAX4 ו־PAX6 הופכים לתאי β (אינסולין), δ ו־γ; תאים שמבטאים רק PAX6 הופכים לתאי α (גלוקגון).", c: [{ s: "EMB", p: 304, q: "produced by the notochord repress SHH expression in gut endoderm destined to form pancreas" }, { s: "EMB", p: 304, q: "whereas those expressing only PAX6 become" }] },
        { t: "לבלב טבעתי (annular pancreas): החלק הימני של הניצן הבטני נודד כרגיל והשמאלי בכיוון ההפוך, ורקמת לבלב מקיפה את התריסריון. לפעמים זה מצר את התריסריון ואף חוסם אותו לגמרי.", c: [{ s: "EMB", p: 304, q: "an annular pancreas is formed" }, { s: "EMB", p: 303, fig: "13.23" }] },
        { t: "רקמת לבלב נוספת יכולה להימצא מסוף הוושט עד קצה לולאת המעי הראשונית, לרוב ברירית הקיבה ובדיברטיקולום של מקל.", c: [{ s: "EMB", p: 304, q: "Most frequently it lies in the mucosa of the stomach and in Meckel" }] }
      ] }
    ],
    quiz: [
      { sec: "הכבד וכיס המרה", q: "למה הכבד של העובר גדול כל כך בשבוע העשירי?", o: ["הוא מייצר דם", "הוא אוגר מרה", "הוא מפרק חלבונים", "הוא מאחסן שומן"], a: 0,
        e: "בשבוע העשירי הכבד כ־10% ממשקל הגוף, בעיקר בגלל ייצור תאי דם בין תאי הכבד.", c: [{ s: "EMB", p: 300, q: "In the 10th week of development the weight of the liver" }] },
      { sec: "הכבד וכיס המרה", q: "מאיזה שבוע בערך הכבד מייצר מרה?", o: ["שבוע 12", "שבוע 4", "שבוע 30", "רק אחרי הלידה"], a: 0,
        e: "בשבוע ה־12 בערך תאי הכבד מתחילים לייצר מרה, ותוכן המעי נעשה ירוק כהה.", c: [{ s: "EMB", p: 300, q: "when bile is formed by hepatic cells" }] },
      { sec: "בקרת השראת הכבד ומומי הכבד ודרכי המרה", q: "מה גורם לאטרזיה של דרכי המרה החוץ־כבדיות?", o: ["הצינורות אינם נפתחים שוב אחרי השלב המוצק", "זיהום אחרי הלידה", "עודף מרה", "לבלב טבעתי"], a: 0,
        e: "דרכי המרה עוברות שלב מוצק; אם אינן נפתחות שוב נוצרת אטרזיה (1 ל־15,000 לידות חי).", c: [{ s: "EMB", p: 301, q: "extrahepatic biliary atresia, occurs in 1/15,000 live births" }] },
      { sec: "הלבלב", q: "מתי מתחילה הפרשת אינסולין בעובר?", o: ["בחודש החמישי בערך", "בשבוע הרביעי", "בחודש התשיעי", "רק אחרי הלידה"], a: 0,
        e: "איי לנגרהנס נוצרים בחודש השלישי, והפרשת האינסולין מתחילה בחודש החמישי בערך.", c: [{ s: "EMB", p: 304, q: "Insulin secretion begins at approximately the fifth month" }] },
      { sec: "הלבלב", q: "מה עלול לגרום לבלב טבעתי?", o: ["היצרות או חסימה של התריסריון", "סוכרת מולדת", "צהבת", "בקע טבורי"], a: 0,
        e: "רקמת הלבלב מקיפה את התריסריון ולפעמים מצרה או חוסמת אותו.", c: [{ s: "EMB", p: 304, q: "an annular pancreas is formed" }] }
    ]
  },
  {
    id: "midhind", unit: 1, src: "EMB", draft: 1, title: "המעי האמצעי והאחורי, ומומי דופן הבטן", pages: "EMB 304–319",
    concept: {
      what: "המעי האמצעי גדל כל כך מהר שהוא יוצא זמנית לחבל הטבור, מסתובב וחוזר לבטן. המעי האחורי מסתיים בקלואקה, שמתחלקת לפתח פי הטבעת ולסינוס האורוגניטלי.",
      why: "אומפלוצלה וגסטרוסכיזיס מתגלים באולטרסאונד ומשנים את תכנון הלידה. דיברטיקולום של מקל, אטרזיות, פי טבעת אטום ופיסטולות מתגלים ביילוד. מיילדת בודקת את פתח פי הטבעת ואת הטבור אחרי הלידה.",
      c: [{ s: "EMB", p: 307, q: "they enter the extraembryonic cavity in the umbilical cord during the sixth week" }, { s: "EMB", p: 310, q: "Omphalocele" }]
    },
    lesson: [
      { h: "לולאת המעי הראשונית ובקע טבורי פיזיולוגי", fig: "midgut", covers: ["Midgut", "PHYSIOLOGICAL HERNIATION", "ROTATION OF THE MIDGUT", "RETRACTION OF HERNIATED LOOPS"], pts: [
        { t: "במבוגר המעי האמצעי מתחיל ממש אחרי כניסת צינור המרה לתריסריון ומסתיים בגבול שני השלישים הקרובים של המעי הרוחבי. לכל אורכו הוא מקבל דם מהעורק המזנטרי העליון.", c: [{ s: "EMB", p: 304, q: "Over its entire length the midgut is supplied by the superior mesenteric artery" }, { s: "EMB", p: 305, fig: "13.24" }] },
        { t: "המעי והמזנטריום שלו מתארכים מהר ויוצרים את לולאת המעי הראשונית (primary intestinal loop). בקודקודה היא מחוברת לשק החלמון בצינור החלמון. הזרוע העליונה יוצרת את סוף התריסריון, את הג׳גונום וחלק מהאילאום; הזרוע התחתונה את סוף האילאום, המעי העיוור, התוספתן, המעי העולה ושני שלישים מהמעי הרוחבי.", c: [{ s: "EMB", p: 305, q: "resulting in formation of the primary intestinal loop" }, { s: "EMB", p: 307, q: "The caudal limb becomes the lower portion of the ileum" }] },
        { t: "הכבד גדל מהר וחלל הבטן קטן מדי, ולכן בשבוע השישי לולאות המעי נכנסות לחלל שמחוץ לעובר בתוך חבל הטבור: בקע טבורי פיזיולוגי (physiological umbilical herniation).", c: [{ s: "EMB", p: 307, q: "they enter the extraembryonic cavity in the umbilical cord during the sixth week" }, { s: "EMB", p: 306, fig: "13.26" }] },
        { t: "הלולאה מסתובבת סביב העורק המזנטרי העליון נגד כיוון השעון (במבט מלפנים), בסך הכול כ־270 מעלות: כ־90 בזמן הבקע ו־180 בזמן החזרה. בינתיים הג׳גונום והאילאום מתפתלים.", c: [{ s: "EMB", p: 307, q: "When viewed from the front, this rotation is counterclockwise" }, { s: "EMB", p: 305, fig: "13.25" }] },
        { t: "בשבוע העשירי הלולאות מתחילות לחזור לבטן, כנראה בגלל נסיגת המזונפרוס, האטת גדילת הכבד והתרחבות חלל הבטן. הג׳גונום חוזר ראשון ומתמקם משמאל. ניצן המעי העיוור חוזר אחרון, נמצא זמנית מתחת לכבד, ויורד לגומה הכסלית הימנית.", c: [{ s: "EMB", p: 307, q: "During the 10th week, herniated intestinal loops begin to return" }, { s: "EMB", p: 308, q: "is the last part of the gut to reenter the abdominal cavity" }, { s: "EMB", p: 308, fig: "13.27" }] },
        { t: "התוספתן (appendix) נוצר מהקצה של ניצן המעי העיוור בזמן הירידה. לכן הוא נמצא לעתים קרובות מאחורי המעי העיוור או המעי הגס; בכ־50% מהמקרים.", c: [{ s: "EMB", p: 308, q: "its final position frequently is posterior to the cecum or colon" }, { s: "EMB", p: 309, fig: "13.29" }] }
      ] },
      { h: "המזנטריות של לולאות המעי ומומיהן", covers: ["MESENTERIES OF THE INTESTINAL LOOPS", "Abnormalities of the Mesenteries"], pts: [
        { t: "כשהמעי העולה והיורד מגיעים למקומם, המזנטריות שלהם נצמדות לצפק של הדופן האחורית, והם נעשים מאחורי הצפק. התוספתן, סוף המעי העיוור והסיגמואיד שומרים על מזנטריום חופשי. המזנטריום של המעי הרוחבי מתאחה עם האומנטום הגדול אבל נשאר נייד.", c: [{ s: "EMB", p: 310, q: "The appendix, lower end of the cecum, and sigmoid colon, however, retain their free mesenteries" }, { s: "EMB", p: 309, fig: "13.30" }] },
        { t: "המזנטריום של לולאות המעי הדק מקבל קו חיבור חדש: מהמקום שבו התריסריון נעשה תוך־צפקי ועד צומת האילאום והמעי העיוור.", c: [{ s: "EMB", p: 310, q: "obtains a new line of attachment" }] },
        { t: "אם חלק מהמזנטריום של המעי העולה נשאר, המעי העיוור נייד. בצורה הקיצונית המזנטריום כלל אינו מתאחה, וזה מאפשר תנועות לא תקינות ואף תסביב (volvulus) של המעי העיוור והגס. איחוי חלקי יוצר כיסים מאחורי המעי, ולולאות מעי דק עלולות להילכד בהם (retrocolic hernia).", c: [{ s: "EMB", p: 310, q: "Persistence of a portion of the mesocolon gives rise to a mobile cecum" }, { s: "EMB", p: 310, q: "A retrocolic hernia is entrapment" }] }
      ] },
      { h: "מומי דופן הבטן: אומפלוצלה וגסטרוסכיזיס", fig: "wall", covers: ["Body Wall Defects"], pts: [
        { t: "אומפלוצלה (omphalocele): איברי בטן בולטים דרך טבעת טבור מורחבת, מכוסים באמניון. הסיבה: המעי לא חזר לבטן אחרי הבקע הפיזיולוגי (שבועות 6 עד 10).", c: [{ s: "EMB", p: 310, q: "involves herniation of abdominal viscera through an enlarged umbilical ring" }, { s: "EMB", p: 310, q: "The origin of the defect is a failure of the bowel to return" }, { s: "EMB", p: 311, fig: "13.31" }] },
        { t: "אומפלוצלה: 2.5 ל־10,000 לידות, תמותה גבוהה (25%) ומומים קשים נוספים: מומי לב (50%) ומומי צינור עצבי (40%). בכמחצית מהיילודים החיים יש הפרעה כרומוזומלית.", c: [{ s: "EMB", p: 310, q: "Omphalocele occurs in 2.5/10,000 births" }, { s: "EMB", p: 310, q: "Approximately half of live-born infants with omphalocele have chromosomal abnormalities" }] },
        { t: "גסטרוסכיזיס (gastroschisis): תוכן הבטן יוצא דרך דופן הבטן ישר לחלל מי השפיר, לצד הטבור, בדרך כלל מימין, באזור שנחלש עם נסיגת וריד הטבור הימני. האיברים אינם מכוסים בצפק או באמניון, ומי השפיר עלולים לפגוע במעי.", c: [{ s: "EMB", p: 310, q: "is a herniation of abdominal contents through the body wall directly into the amniotic cavity" }, { s: "EMB", p: 310, q: "Viscera are not covered by peritoneum or amnion" }] },
        { t: "גסטרוסכיזיס: 1 ל־10,000 לידות, בעלייה, במיוחד אצל נשים צעירות; הספר מציין שאולי בקשר לשימוש בקוקאין. בניגוד לאומפלוצלה, אין קשר להפרעות כרומוזומליות או למומים קשים, וההישרדות מצוינת. תסביב של המעי עלול עם זאת לגרום לאובדן מעי ולמות העובר.", c: [{ s: "EMB", p: 310, q: "Gastroschisis occurs in 1/10,000 births but is increasing in frequency" }, { s: "EMB", p: 311, q: "so the survival rate is excellent" }] }
      ] },
      { h: "שאריות צינור החלמון ומומי סיבוב", covers: ["Vitelline Duct Abnormalities", "Gut Rotation Defects"], pts: [
        { t: "ב־2% עד 4% מהאנשים נשאר חלק מצינור החלמון: דיברטיקולום של מקל (Meckel's diverticulum), בליטה של האילאום, 40 עד 60 ס״מ מהשסתום שבין האילאום למעי העיוור. בדרך כלל בלי תסמינים, אבל אם יש בו רקמת לבלב או רירית קיבה הוא עלול לגרום לכיב, דימום או נקב.", c: [{ s: "EMB", p: 311, q: "In 2 to 4% of people, a small portion of the vitelline duct persists" }, { s: "EMB", p: 312, q: "it may cause ulceration, bleeding, or even perforation" }, { s: "EMB", p: 312, fig: "13.32" }] },
        { t: "לפעמים שני קצות הצינור הופכים לחבלים סיביים והאמצע לציסטה (vitelline cyst). לולאות מעי עלולות להסתובב סביב החבלים ולהיחסם. אם הצינור נשאר פתוח לכל אורכו נוצרת פיסטולה טבורית (vitelline fistula), ואז יש הפרשת צואה מהטבור.", c: [{ s: "EMB", p: 312, q: "an enterocystoma, or vitelline cyst" }, { s: "EMB", p: 312, q: "A fecal discharge may then be found at the umbilicus" }] },
        { t: "סיבוב לא תקין עלול לגרום לתסביב ולפגיעה באספקת הדם. אם הסיבוב הוא רק 90 מעלות, המעי הגס חוזר ראשון ומתמקם משמאל (מעי גס שמאלי). בסיבוב הפוך (90 מעלות עם כיוון השעון) המעי הרוחבי עובר מאחורי התריסריון.", c: [{ s: "EMB", p: 312, q: "Occasionally, however, rotation amounts to 90" }, { s: "EMB", p: 312, q: "Reversed rotation of the intestinal loop occurs" }, { s: "EMB", p: 313, fig: "13.33" }] },
        { t: "כפילויות וציסטות של המעי יכולות להופיע בכל מקום, לרוב באילאום. התסמינים מוקדמים, ו־33% מלוות במומים אחרים (אטרזיות, פי טבעת אטום, גסטרוסכיזיס, אומפלוצלה).", c: [{ s: "EMB", p: 312, q: "Duplications of intestinal loops and cysts may occur anywhere" }] }
      ] },
      { h: "אטרזיות והיצרויות של המעי", covers: ["Gut Atresias and Stenoses"], pts: [
        { t: "אטרזיות והיצרויות יכולות להופיע בכל המעי. הכי הרבה בתריסריון, הכי מעט במעי הגס, ומספר שווה בג׳גונום ובאילאום (1 ל־1500 לידות).", c: [{ s: "EMB", p: 313, q: "Most occur in the duodenum, fewest occur in the colon" }] },
        { t: "בתריסריון העליון הסיבה כנראה היא שהחלל לא נפתח שוב. מסוף התריסריון והלאה הסיבה כנראה \"תאונה\" של כלי דם (תסביב, סיבוב לא תקין, גסטרוסכיזיס, אומפלוצלה): מקטע מאבד אספקת דם ומת.", c: [{ s: "EMB", p: 313, q: "Atresias in the upper duodenum are probably due to a lack of recanalization" }, { s: "EMB", p: 313, q: "stenoses and atresias are most likely caused by vascular" }] },
        { t: "ב־50% חלק מהמעי חסר; ב־20% נשאר חבל סיבי; ב־20% יש מחיצה דקה; היצרויות ואטרזיות מרובות 5% כל אחת. אטרזיית \"קליפת תפוח\" (apple peel atresia), 10% מהאטרזיות: בג׳גונום הקרוב, המעי קצר ומתפתל סביב שארית מזנטריום; התינוקות במשקל לידה נמוך ועם מומים נוספים.", c: [{ s: "EMB", p: 313, q: "In 50% of cases a region of the bowel is lost" }, { s: "EMB", p: 313, q: "Apple peel atresia accounts for 10% of atresias" }, { s: "EMB", p: 314, fig: "13.34" }] }
      ] },
      { h: "המעי האחורי והקלואקה", fig: "cloaca", covers: ["Hindgut", "Hindgut Abnormalities"], pts: [
        { t: "מהמעי האחורי נוצרים השליש הרחוק של המעי הרוחבי, המעי היורד, הסיגמואיד, החלחולת והחלק העליון של תעלת פי הטבעת. האנדודרם שלו יוצר גם את ציפוי השלפוחית והשופכה.", c: [{ s: "EMB", p: 313, q: "The hindgut gives rise to the distal third of the transverse colon" }] },
        { t: "המעי האחורי נכנס לחלק האחורי של הקלואקה (תעלת פי הטבעת והחלחולת העתידית), והאלנטואיס לחלק הקדמי (הסינוס האורוגניטלי). קרום הקלואקה (אקטודרם ואנדודרם) סוגר אותה, והמחיצה השתנית־חלחולתית (urorectal septum) מפרידה בין החלקים.", c: [{ s: "EMB", p: 314, q: "the primitive anorectal canal" }, { s: "EMB", p: 315, fig: "13.36" }] },
        { t: "בסוף השבוע השביעי קרום הקלואקה נקרע: נפתחים פתח פי הטבעת ופתח הסינוס האורוגניטלי, וקצה המחיצה ביניהם יוצר את גוף החיץ (perineal body). החלק התחתון של תעלת פי הטבעת נסגר באקטודרם ונפתח שוב בשבוע התשיעי.", c: [{ s: "EMB", p: 316, q: "At the end of the seventh week, the cloacal membrane ruptures" }, { s: "EMB", p: 316, q: "During the ninth week, this region recanalizes" }] },
        { t: "לכן לתעלת פי הטבעת שני מקורות: החלק התחתון מאקטודרם (עורקים מהעורק הפודנדלי הפנימי), והעליון מאנדודרם (העורק הרקטלי העליון, המשך העורק המזנטרי התחתון). הקו המסורק (pectinate line) מסמן את הגבול.", c: [{ s: "EMB", p: 316, q: "is delineated by the pectinate line" }] },
        { t: "אטרזיות ופיסטולות של החלחולת ופי הטבעת (1 ל־5000 לידות חי) נובעות מקלואקה לא תקינה: אם החלק האחורי קטן, פתח המעי זז קדימה, לנרתיק או לשופכה. נמוכות שכיחות פי שניים מגבוהות. בכ־50% יש מומים נוספים.", c: [{ s: "EMB", p: 316, q: "which occur in 1/5000 live births, are caused by abnormalities in formation of the cloaca" }, { s: "EMB", p: 316, q: "Low lesions are twice as common as high ones" }, { s: "EMB", p: 317, fig: "13.37" }] },
        { t: "פי טבעת אטום (imperforate anus): אין פתח, כי החלק התחתון של התעלה לא נפתח שוב. מגה־קולון מולד (הירשפרונג): היעדר גנגליונים פאראסימפתטיים מציצת העצבים; ב־80% הפגם מגיע עד אמצע הסיגמואיד, ב־10% עד 20% מגיע למעי הרוחבי והימני, וב־3% כל המעי הגס (ראו גם פרק 19).", c: [{ s: "EMB", p: 316, q: "With imperforate anus, there is no anal opening" }, { s: "EMB", p: 316, q: "and in 3% the entire colon is affected" }] }
      ] },
      { h: "סיכום פרק 13 ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "אפיתל מערכת העיכול ורקמת הבלוטות מהאנדודרם; רקמת החיבור, השריר והצפק מהמזודרם. SHH מהאנדודרם משרה גני HOX במזודרם, שמארגנים את המעי מהראש לזנב.", c: [{ s: "EMB", p: 318, q: "HOX genes in the mesoderm are induced by sonic hedgehog" }] },
        { t: "המעי האמצעי יוצא לחבל הטבור בשבוע השישי, חוזר בשבוע העשירי ומסתובב 270 מעלות נגד כיוון השעון. שאריות צינור החלמון, אי־חזרה של המעי, סיבוב לא תקין, היצרויות וכפילויות הם מומים שכיחים.", c: [{ s: "EMB", p: 318, q: "During the sixth week, the loop grows so rapidly" }] },
        { t: "שאלות לתרגול מהספר: ריבוי מי שפיר בשבוע 36, ויילוד עם הרבה נוזל בפה וקושי לנשום; גוש באמצע הבטן עם מעי ועטוף בקרום באולטרסאונד בשבוע 20; ותינוקת עם מקוניום בנרתיק ובלי פתח פי טבעת.", c: [{ s: "EMB", p: 319, q: "Prenatal ultrasound showed polyhydramnios at 36 weeks" }] },
        { t: "התשובות אינן בעותק הספר. רמזים מהפרק: אטרזיה של הוושט בעמוד 291; אומפלוצלה בעמוד 310; אטרזיות ופיסטולות של פי הטבעת בעמוד 316.", c: [{ s: "EMB", p: 291, q: "resulting in accumulation of excess fluid in the amniotic sac" }, { s: "EMB", p: 310, q: "involves herniation of abdominal viscera through an enlarged umbilical ring" }, { s: "EMB", p: 316, q: "which occur in 1/5000 live births, are caused by abnormalities in formation of the cloaca" }] }
      ] }
    ],
    quiz: [
      { sec: "לולאת המעי הראשונית ובקע טבורי פיזיולוגי", q: "מתי לולאות המעי יוצאות לחבל הטבור, ומתי מתחילות לחזור?", o: ["יוצאות בשבוע 6, חוזרות מהשבוע ה־10", "יוצאות בשבוע 12, חוזרות בשבוע 20", "יוצאות בשבוע 3, חוזרות בשבוע 4", "אינן יוצאות כלל"], a: 0,
        e: "בשבוע השישי הכבד הגדול דוחק את הלולאות לחבל הטבור; בשבוע העשירי הן מתחילות לחזור.", c: [{ s: "EMB", p: 307, q: "they enter the extraembryonic cavity in the umbilical cord during the sixth week" }, { s: "EMB", p: 307, q: "During the 10th week, herniated intestinal loops begin to return" }] },
      { sec: "לולאת המעי הראשונית ובקע טבורי פיזיולוגי", q: "בכמה מעלות ובאיזה כיוון מסתובב המעי האמצעי?", o: ["270 מעלות נגד כיוון השעון", "90 מעלות עם כיוון השעון", "180 מעלות עם כיוון השעון", "360 מעלות"], a: 0,
        e: "270 מעלות נגד כיוון השעון סביב העורק המזנטרי העליון: 90 בזמן הבקע ו־180 בזמן החזרה.", c: [{ s: "EMB", p: 307, q: "When viewed from the front, this rotation is counterclockwise" }] },
      { sec: "מומי דופן הבטן: אומפלוצלה וגסטרוסכיזיס", q: "מה מבדיל גסטרוסכיזיס מאומפלוצלה?", o: ["בגסטרוסכיזיס המעי אינו מכוסה באמניון ואין קשר להפרעות כרומוזומליות", "בגסטרוסכיזיס יש תמיד מום לב", "אומפלוצלה אינה מכוסה בקרום", "אין הבדל"], a: 0,
        e: "באומפלוצלה האיברים מכוסים באמניון ויש הרבה מומים נלווים; בגסטרוסכיזיס אין כיסוי, ההישרדות מצוינת.", c: [{ s: "EMB", p: 310, q: "Viscera are not covered by peritoneum or amnion" }, { s: "EMB", p: 311, q: "so the survival rate is excellent" }] },
      { sec: "מומי דופן הבטן: אומפלוצלה וגסטרוסכיזיס", q: "מה הסיבה לאומפלוצלה?", o: ["המעי לא חזר לבטן אחרי הבקע הפיזיולוגי", "נסיגת וריד הטבור הימני", "צינור חלמון פתוח", "עודף מי שפיר"], a: 0,
        e: "המעי לא חזר לחלל הבטן אחרי הבקע הפיזיולוגי של שבועות 6 עד 10.", c: [{ s: "EMB", p: 310, q: "The origin of the defect is a failure of the bowel to return" }] },
      { sec: "שאריות צינור החלמון ומומי סיבוב", q: "מהו דיברטיקולום של מקל?", o: ["שארית של צינור החלמון באילאום", "שארית של האלנטואיס", "כפילות של הקיבה", "פיסטולה בין הקנה לוושט"], a: 0,
        e: "ב־2% עד 4% נשאר חלק מצינור החלמון כבליטה של האילאום.", c: [{ s: "EMB", p: 311, q: "In 2 to 4% of people, a small portion of the vitelline duct persists" }] },
      { sec: "שאריות צינור החלמון ומומי סיבוב", q: "יילוד עם הפרשת צואה מהטבור. מה המום הסביר?", o: ["פיסטולה של צינור החלמון", "אומפלוצלה", "פי טבעת אטום", "הירשפרונג"], a: 0,
        e: "צינור חלמון פתוח לכל אורכו מחבר את המעי לטבור.", c: [{ s: "EMB", p: 312, q: "A fecal discharge may then be found at the umbilicus" }] },
      { sec: "המעי האחורי והקלואקה", q: "מה מסמן הקו המסורק?", o: ["הגבול בין החלק האנדודרמי לאקטודרמי של תעלת פי הטבעת", "הגבול בין המעי הקדמי לאמצעי", "קצה חוט השדרה", "גבול השלפוחית"], a: 0,
        e: "מעל הקו האפיתל מהאנדודרם, ומתחתיו מהאקטודרם.", c: [{ s: "EMB", p: 316, q: "is delineated by the pectinate line" }] },
      { sec: "המעי האחורי והקלואקה", q: "מה גורם לפיסטולה בין החלחולת לנרתיק?", o: ["חלק אחורי קטן של הקלואקה שמזיז את פתח המעי קדימה", "פגם במחיצה השתנית־חלחולתית", "זיהום", "היעדר גנגליונים"], a: 0,
        e: "הספר מדגיש שהסיבה היא מיקום לא תקין של הפתח, לא פגם במחיצה.", c: [{ s: "EMB", p: 316, q: "Thus, rectoanal atresias and fistulas are due to ectopic positioning" }] }
    ]
  },
  {
    id: "kidney", unit: 1, src: "EMB", draft: 1, title: "מערכת השתן: כליות, שלפוחית ושופכה", pages: "EMB 321–337",
    concept: {
      what: "שלוש מערכות כליה נוצרות זו אחר זו מהראש לזנב. רק השלישית, המטנפרוס, נשארת ככליה הקבועה. השלפוחית והשופכה נוצרות מהסינוס האורוגניטלי.",
      why: "הכליות של העובר מייצרות שתן שהופך למי שפיר. לכן מומי כליה מתגלים כמיעוט מי שפיר, ומיילדת צריכה להבין את הקשר.",
      c: [{ s: "EMB", p: 321, q: "Three slightly overlapping kidney systems" }, { s: "EMB", p: 333, q: "Urine is passed into the amniotic cavity" }]
    },
    lesson: [
      { h: "שלוש מערכות הכליה", fig: "kidneys3", covers: ["Urogenital System", "Urinary System", "KIDNEY SYSTEMS", "Pronephros", "Mesonephros"], pts: [
        { t: "מערכת השתן ומערכת המין שונות בתפקודן, אבל קשורות בהתפתחותן. שתיהן נוצרות ממזודרם הביניים (intermediate mesoderm) בדופן הבטן האחורית, ובהתחלה צינורות שתיהן נכנסים לחלל משותף, הקלואקה (cloaca).", c: [{ s: "EMB", p: 321, q: "mesodermal ridge (intermediate mesoderm) along" }] },
        { t: "שלוש מערכות כליה נוצרות מהראש לזנב: פרונפרוס (pronephros), מזונפרוס (mesonephros) ומטנפרוס (metanephros). הראשונה שרידית ואינה מתפקדת, השנייה עשויה לתפקד זמן קצר בתחילת התקופה הפטלית, והשלישית היא הכליה הקבועה.", c: [{ s: "EMB", p: 321, q: "Three slightly overlapping kidney systems" }, { s: "EMB", p: 322, fig: "14.1" }] },
        { t: "הפרונפרוס: בתחילת השבוע הרביעי 7 עד 10 קבוצות תאים באזור הצוואר. עד סוף השבוע הרביעי הוא נעלם.", c: [{ s: "EMB", p: 321, q: "all indications of the pronephric system have disappeared" }] },
        { t: "המזונפרוס: בתחילת השבוע הרביעי מופיעים צינוריות הפרשה. כל צינורית מקבלת פקעת נימים (glomerulus) ויוצרת סביבו את קופסית באומן (Bowman's capsule). הצינוריות נכנסות לצינור המזונפרי, הוא הצינור של וולף (wolffian duct).", c: [{ s: "EMB", p: 322, q: "known as the mesonephric or wolffian duct" }] },
        { t: "באמצע החודש השני המזונפרוס הוא איבר גדול. יחד עם הגונדה שלצידו הוא יוצר את הרכס האורוגניטלי (urogenital ridge). עד סוף החודש השני רוב הצינוריות נעלמות. בזכרים חלק מהצינוריות והצינור המזונפרי נשארים כחלק ממערכת המין; בנקבות הם נעלמים.", c: [{ s: "EMB", p: 322, q: "the ridge formed by both organs is known as the uro" }, { s: "EMB", p: 322, q: "by the end of the second month the majority have disappeared" }] }
      ] },
      { h: "המטנפרוס: הכליה הקבועה", covers: ["Metanephros: The Definitive Kidney", "MOLECULAR REGULATION OF KIDNEY DEVELOPMENT"], pts: [
        { t: "המטנפרוס מופיע בשבוע החמישי. יחידות ההפרשה שלו נוצרות מהמזודרם המטנפרי, ומערכת האיסוף נוצרת אחרת.", c: [{ s: "EMB", p: 323, q: "appears in the fifth week" }] },
        { t: "מערכת האיסוף נוצרת מניצן השופכן (ureteric bud), בליטה של הצינור המזונפרי ליד הקלואקה. הניצן חודר לרקמה המטנפרית ומתפצל: אגן הכליה, הגביעים הגדולים והקטנים, ו־1 עד 3 מיליון צינוריות איסוף.", c: [{ s: "EMB", p: 323, q: "Collecting ducts of the permanent kidney develop from the" }, { s: "EMB", p: 325, q: "1 million to 3 million collecting tubules" }, { s: "EMB", p: 325, fig: "14.5" }] },
        { t: "מערכת ההפרשה: כל צינורית איסוף משרה בכיפת הרקמה שמעליה שלפוחיות כליה, שהופכות לצינוריות בצורת S. נימים חודרים לקצה אחד ויוצרים פקעת. יחד הן הנפרונים (nephrons). הקצה הרחוק מתחבר לצינורית איסוף.", c: [{ s: "EMB", p: 326, q: "form nephrons, or excretory units" }, { s: "EMB", p: 326, fig: "14.6" }] },
        { t: "הצינורית מתארכת ויוצרת את הצינורית המפותלת הקרובה, לולאת הנלה והצינורית המפותלת הרחוקה. הכליה נוצרת אפוא משני מקורות: המזודרם המטנפרי (יחידות ההפרשה) וניצן השופכן (מערכת האיסוף).", c: [{ s: "EMB", p: 326, q: "Hence, the kid" }] },
        { t: "נפרונים נוצרים עד הלידה; אז יש כמיליון בכל כליה. ייצור השתן מתחיל מוקדם, זמן קצר אחרי שנימי הפקעות מתחילים להיווצר בשבוע 10. בלידה הכליות אונתיות, והאונות נעלמות בינקות בלי עלייה במספר הנפרונים.", c: [{ s: "EMB", p: 326, q: "start to form by the" }] },
        { t: "בקרה מולקולרית: המזנכים מבטאים WT1, שמאפשר להם להגיב לניצן. הם מייצרים GDNF ו־HGF, שמגרים את גדילת הניצן דרך הקולטנים RET ו־MET. הניצן משרה את המזנכים דרך FGF-2 ו־BMP-7, ו־PAX2 ו־WNT4 הופכים אותם לאפיתל.", c: [{ s: "EMB", p: 327, q: "The mesenchyme expresses WT1" }, { s: "EMB", p: 327, fig: "14.7" }] }
      ] },
      { h: "מומי כליה ומיקום הכליה", covers: ["Renal Tumors and Defects", "POSITION OF THE KIDNEY", "Abnormal Location of the Kidneys", "FUNCTION OF THE KIDNEY"], pts: [
        { t: "גידול וילמס (Wilms' tumor): סרטן כליה בילדים, בדרך כלל עד גיל 5, ולעתים גם בעובר. נגרם ממוטציות ב־WT1 (11p13).", c: [{ s: "EMB", p: 328, q: "Wilms' tumor is a cancer of the kidneys" }] },
        { t: "דיספלזיה והיעדר כליות (renal agenesis) הם המחלות העיקריות שמחייבות דיאליזה והשתלה בשנים הראשונות. בכליה רב־ציסטית דיספלסטית הנפרונים אינם מתפתחים והניצן אינו מתפצל.", c: [{ s: "EMB", p: 328, q: "Multicystic dysplastic kidney" }] },
        { t: "היעדר כליות דו־צדדי: 1 ל־10,000 לידות, ואי־ספיקת כליות. התינוק מציג רצף פוטר (Potter sequence): אין שתן (anuria), מיעוט מי שפיר, וריאות קטנות בגלל מיעוט מי השפיר. ב־85% יש מומים קשים נוספים.", c: [{ s: "EMB", p: 328, q: "Potter sequence" }] },
        { t: "כליה פוליציסטית מולדת: בצורה הרצסיבית (1 ל־5,000) הציסטות מצינורות האיסוף, הכליות גדולות מאוד, ואי־ספיקה בינקות או בילדות. בצורה הדומיננטית (1 ל־500 עד 1,000) הציסטות מכל חלקי הנפרון, ואי־ספיקה בדרך כלל רק בבגרות.", c: [{ s: "EMB", p: 328, q: "Autosomal recessive polycystic kidney dis" }, { s: "EMB", p: 328, q: "The autosomal dominant disease is more" }] },
        { t: "שופכן כפול: פיצול מוקדם של ניצן השופכן. לעתים רחוקות שופכן אחד נפתח בשלפוחית והשני במקום חריג: נרתיק, שופכה או פרוזדור הנרתיק (vestibule).", c: [{ s: "EMB", p: 329, q: "Duplication of the ureter results from early splitting" }, { s: "EMB", p: 330, fig: "14.9" }] },
        { t: "הכליה נמצאת תחילה באגן, ועולה לבטן. בדרך היא מקבלת עורקים מאבי העורקים בגבהים עולים; התחתונים בדרך כלל נעלמים. עורקי כליה נוספים (accessory renal arteries) שכיחים.", c: [{ s: "EMB", p: 330, q: "This ascent of the kidney is caused by" }, { s: "EMB", p: 333, q: "Accessory renal arteries are common" }] },
        { t: "כליה אגנית (pelvic kidney): כליה שלא עברה בין עורקי הטבור ונשארה באגן. כליית פרסה (horseshoe kidney): הקטבים התחתונים מתאחים, ועליית הכליה נעצרת בעורק המזנטרי התחתון. שכיחות: 1 ל־600.", c: [{ s: "EMB", p: 333, q: "Horseshoe kidney is found in 1/600 people" }, { s: "EMB", p: 332, fig: "14.11" }] },
        { t: "הכליה הקבועה מתחילה לתפקד סביב שבוע 12. השתן עובר למי השפיר, העובר בולע אותם, והם חוזרים דרך הכליות. בחיים העובריים הכליות אינן מפנות פסולת; השליה עושה זאת.", c: [{ s: "EMB", p: 333, q: "becomes functional near" }] }
      ] },
      { h: "השלפוחית והשופכה", covers: ["BLADDER AND URETHRA", "URETHRA", "Bladder Defects"], pts: [
        { t: "בשבועות 4 עד 7 הקלואקה מתחלקת לסינוס האורוגניטלי (urogenital sinus) מלפנים ולתעלת פי הטבעת מאחור. ביניהם המחיצה השתנית־חלחולתית (urorectal septum), שקצה שלה יוצר את גוף החיץ (perineal body).", c: [{ s: "EMB", p: 333, q: "the cloaca divides into" }, { s: "EMB", p: 334, q: "The tip of the septum will form" }] },
        { t: "לסינוס שלושה חלקים: העליון, השלפוחית; החלק האגני, שבזכר יוצר את השופכה הערמונית והקרומית; והחלק הפאלי, שמתפתח אחרת בכל מין.", c: [{ s: "EMB", p: 334, q: "The upper and largest part is the urinary bladder" }] },
        { t: "השלפוחית רציפה בהתחלה עם האלנטואיס. כשחלל האלנטואיס נסגר נשאר חבל סיבי, האוראכוס (urachus), בין קודקוד השלפוחית לטבור. במבוגר: רצועת הטבור החציונית (median umbilical ligament).", c: [{ s: "EMB", p: 334, q: "a thick fibrous cord, the urachus, remains" }] },
        { t: "הקצוות של הצינורות המזונפריים נבלעים בדופן השלפוחית, ולכן השופכנים נכנסים אליה בנפרד. המשולש (trigone) נוצר מהם, ולכן היה מזודרמי, אבל עם הזמן הוא מצופה באנדודרם כמו שאר השלפוחית.", c: [{ s: "EMB", p: 334, q: "the trigone of the bladder" }, { s: "EMB", p: 335, fig: "14.14" }] },
        { t: "אפיתל השופכה בשני המינים מהאנדודרם; הרקמה סביבו מהמזודרם הספלנכני. בסוף החודש השלישי ניצנים מהשופכה הערמונית יוצרים בזכר את הערמונית (prostate), ובנקבה את בלוטות השופכה והבלוטות שליד השופכה.", c: [{ s: "EMB", p: 335, q: "these buds form the prostate gland" }, { s: "EMB", p: 335, q: "gives rise to the urethral" }] },
        { t: "מומי אוראכוס: פיסטולה (שתן מטפטף מהטבור), ציסטה, או סינוס.", c: [{ s: "EMB", p: 335, q: "a urachal fistula may cause urine to drain from the umbilicus" }] },
        { t: "אקסטרופיה של השלפוחית (exstrophy of the bladder): פגם בדופן הבטן הגחונית, ורירית השלפוחית חשופה. תמיד עם אפיספדיאס. כנראה ממחסור בנדידת מזודרם בין הטבור לפקעת המין. 2 ל־100,000.", c: [{ s: "EMB", p: 335, q: "Exstrophy of the bladder" }] },
        { t: "אקסטרופיה של הקלואקה: פגם חמור יותר, עם אקסטרופיה של השלפוחית, פגמים בעמוד השדרה, פי טבעת אטום ובדרך כלל אומפלוצלה. 1 ל־30,000; קשורה לקרע מוקדם של השפיר.", c: [{ s: "EMB", p: 336, q: "Occurrence is rare (1/30,000)" }] }
      ] }
    ],
    quiz: [
      { sec: "שלוש מערכות הכליה", q: "איזו ממערכות הכליה היא הכליה הקבועה?", o: ["מטנפרוס", "פרונפרוס", "מזונפרוס", "שלושתן יחד"], a: 0,
        e: "הפרונפרוס שרידי, המזונפרוס מתפקד זמן קצר, והמטנפרוס הוא הכליה הקבועה.", c: [{ s: "EMB", p: 321, q: "Three slightly overlapping kidney systems" }] },
      { sec: "המטנפרוס: הכליה הקבועה", q: "מה נוצר מניצן השופכן?", o: ["השופכן, אגן הכליה, הגביעים וצינוריות האיסוף", "הנפרונים", "השלפוחית", "הצינור המזונפרי"], a: 0,
        e: "ניצן השופכן יוצר את מערכת האיסוף. הנפרונים נוצרים מהמזודרם המטנפרי.", c: [{ s: "EMB", p: 325, q: "1 million to 3 million collecting tubules" }] },
      { sec: "מומי כליה ומיקום הכליה", q: "מה מאפיין רצף פוטר (Potter sequence)?", o: ["אין שתן, מיעוט מי שפיר וריאות קטנות", "ריבוי מי שפיר ואטרזיה של הוושט", "כליית פרסה", "שופכן כפול"], a: 0,
        e: "בהיעדר כליות דו־צדדי אין שתן, מי השפיר מעטים, והריאות לא מתפתחות.", c: [{ s: "EMB", p: 328, q: "Potter sequence" }] },
      { sec: "מומי כליה ומיקום הכליה", q: "מתי הכליה הקבועה מתחילה לתפקד?", o: ["סביב שבוע 12", "בשבוע 5", "רק אחרי הלידה", "בשבוע 30"], a: 0,
        e: "הכליה מתחילה לתפקד סביב שבוע 12, והשתן עובר למי השפיר.", c: [{ s: "EMB", p: 333, q: "becomes functional near" }] },
      { sec: "השלפוחית והשופכה", q: "שתן מטפטף מטבור של יילוד. איזה מום סביר?", o: ["פיסטולה של האוראכוס", "אקסטרופיה של הקלואקה", "שופכן כפול", "כליה אגנית"], a: 0,
        e: "כשחלל האלנטואיס בתוך העובר נשאר פתוח, שתן מטפטף מהטבור.", c: [{ s: "EMB", p: 335, q: "a urachal fistula may cause urine to drain from the umbilicus" }] }
    ]
  },
  {
    id: "gonads", unit: 1, src: "EMB", draft: 1, title: "הגונדות וצינורות המין", pages: "EMB 337–349",
    concept: {
      what: "המין הגנטי נקבע בהפריה, אבל הגונדות וצינורות המין עוברים שלב \"אדיש\" שזהה בשני המינים. הגן SRY על כרומוזום Y מכוון להתפתחות אשך; בהיעדרו מתפתחת שחלה.",
      why: "מיילדת צריכה להבין מאיפה הרחם, החצוצרות והנרתיק נוצרים, ומה גורם למומי רחם שעלולים להשפיע על פוריות והיריון.",
      c: [{ s: "EMB", p: 337, q: "The SRY protein is the testis-determining factor" }, { s: "EMB", p: 348, q: "Duplications of the uterus result from lack of fusion" }]
    },
    lesson: [
      { h: "הגונדה האדישה", fig: "sexdiff", covers: ["Genital System", "GONADS"], pts: [
        { t: "המפתח להבדל בין המינים הוא כרומוזום Y, שעליו הגן SRY (sex-determining region on Y). החלבון שלו, גורם קובע האשך (testis-determining factor), מפעיל שרשרת גנים. בנוכחותו מתפתח זכר; בהיעדרו מתפתחת נקבה.", c: [{ s: "EMB", p: 337, q: "The SRY protein is the testis-determining factor" }] },
        { t: "המין נקבע גנטית בהפריה, אבל לגונדות אין מאפיינים זכריים או נקביים עד השבוע השביעי להתפתחות.", c: [{ s: "EMB", p: 337, q: "do not acquire male or female morphological characteristics" }] },
        { t: "הגונדות מופיעות כזוג רכסים, רכסי המין (genital ridges). תאי נבט מגיעים אליהם רק בשבוע השישי.", c: [{ s: "EMB", p: 337, q: "Germ cells do not appear in" }, { s: "EMB", p: 338, fig: "14.17" }] },
        { t: "תאי הנבט הראשוניים מופיעים בדופן שק החלמון ליד האלנטואיס, נודדים לאורך המזנטריום של המעי האחורי, מגיעים בתחילת השבוע החמישי ופולשים לרכסים בשבוע השישי. אם אינם מגיעים, הגונדות אינן מתפתחות.", c: [{ s: "EMB", p: 337, q: "If they fail" }, { s: "EMB", p: 339, fig: "14.18" }] },
        { t: "אפיתל הרכס חודר למזנכים ויוצר את חבלי המין הראשוניים (primitive sex cords). בשלב זה אי אפשר להבחין בין גונדה זכרית לנקבית: הגונדה האדישה (indifferent gonad).", c: [{ s: "EMB", p: 337, q: "the primitive sex" }, { s: "EMB", p: 337, q: "the gonad is known as the indifferent" }] }
      ] },
      { h: "האשך והשחלה", covers: ["Testis", "Ovary"], pts: [
        { t: "בזכר (XY), בהשפעת SRY, החבלים חודרים עמוק וממשיכים להתרבות: חבלי האשך (testis cords). ליד ההילוס הם יוצרים את רשת האשך (rete testis). שכבה סיבית, הטוניקה אלבוגינאה (tunica albuginea), מפרידה אותם מאפיתל הפנים.", c: [{ s: "EMB", p: 337, q: "the primitive sex cords continue to" }, { s: "EMB", p: 340, fig: "14.20" }] },
        { t: "בחודש הרביעי חבלי האשך בצורת פרסה, ובנויים מתאי נבט ומתאי סרטולי (Sertoli). תאי ליידיג (Leydig) שביניהם מתחילים לייצר טסטוסטרון עד השבוע השמיני להיריון.", c: [{ s: "EMB", p: 338, q: "Sertoli derived from the surface epithelium" }, { s: "EMB", p: 339, q: "Leydig cells begin production of testosterone" }] },
        { t: "חבלי האשך מוצקים עד ההתבגרות, ואז נפתח בהם חלל: הצינוריות יוצרות הזרע. הן מתחברות לרשת האשך ולצינוריות המוליכות (ductuli efferentes), שאריות צינוריות המזונפרוס, שמתחברות לצינור המזונפרי. הוא הופך לצינור הזרע (ductus deferens).", c: [{ s: "EMB", p: 339, q: "Testis cords remain solid until puberty" }] },
        { t: "בנקבה (XX), החבלים הראשוניים מתפרקים ונעלמים, ובמקומם נוצרת ליבת השחלה (medulla). אפיתל הפנים ממשיך להתרבות, ובשבוע השביעי יוצר דור שני של חבלים: חבלי הקליפה (cortical cords).", c: [{ s: "EMB", p: 340, q: "primitive sex cords dissociate into irregular cell clusters" }, { s: "EMB", p: 340, q: "cortical cords" }] },
        { t: "בחודש הרביעי חבלי הקליפה מתפרקים לאשכולות, שכל אחד מקיף תא נבט אחד או יותר. תאי הנבט הופכים לאווגוניה, והתאים סביבם לתאי זקיק.", c: [{ s: "EMB", p: 341, q: "In the fourth month, these cords split into" }, { s: "EMB", p: 341, fig: "14.22" }] },
        { t: "בקיצור: ב־XX חבלי הליבה נסוגים ונוצרים חבלי קליפה. ב־XY חבלי הליבה הופכים לחבלי אשך, וחבלי קליפה אינם נוצרים.", c: [{ s: "EMB", p: 341, q: "medullary cords of the gonad regress" }] }
      ] },
      { h: "צינורות המין ובקרתם ההורמונלית", covers: ["GENITAL DUCTS", "Indifferent Stage", "Molecular Regulation of Genital Duct Development"], pts: [
        { t: "בהתחלה לשני המינים שני זוגות צינורות: הצינורות המזונפריים (של וולף, wolffian) והצינורות הפרה־מזונפריים (של מילר, müllerian).", c: [{ s: "EMB", p: 341, q: "Initially both male and female embryos have two pairs of genital ducts" }, { s: "EMB", p: 342, fig: "14.23" }] },
        { t: "הצינור הפרה־מזונפרי נפתח למעלה לחלל הבטן במשפך. למטה הוא חוצה את הצינור המזונפרי ונפגש באמצע עם הצינור מהצד השני. השניים מתאחים לתעלת הרחם (uterine canal), וקצם יוצר בליטה בסינוס האורוגניטלי: הפקעת של מילר (müllerian tubercle).", c: [{ s: "EMB", p: 341, q: "The paramesonephric duct arises as a longitudinal invagination" }, { s: "EMB", p: 343, q: "müllerian tubercle" }] },
        { t: "SRY משרה את האשך, וגם גורם לצינוריות מזונפריות לחדור לרכס; בלעדיהן האשך לא מתפתח. SRY מפעיל את SF1, שפועל דרך SOX9 להתמיינות תאי סרטולי וליידיג.", c: [{ s: "EMB", p: 343, q: "without penetration by these tubules, differentiation" }, { s: "EMB", p: 343, q: "SRY also upregulates steroidogenesis factor 1 (SF1)" }] },
        { t: "תאי סרטולי מייצרים חומר מעכב מילר (MIS, müllerian inhibiting substance, נקרא גם AMH, antimüllerian hormone), שגורם לנסיגת הצינורות הפרה־מזונפריים.", c: [{ s: "EMB", p: 343, q: "that causes regression" }] },
        { t: "תאי ליידיג מייצרים טסטוסטרון. האנזים 5α רדוקטאז הופך אותו לדיהידרוטסטוסטרון (DHT). טסטוסטרון מכוון את התפתחות הצינורות המזונפריים, ו־DHT את איברי המין החיצוניים בזכר.", c: [{ s: "EMB", p: 343, q: "converted to di" }, { s: "EMB", p: 343, q: "Testosterone" }, { s: "EMB", p: 343, fig: "14.25" }] },
        { t: "התפתחות נקבית אינה רק \"ברירת מחדל\": DAX1 על כרומוזום X מעכב את SF1, ו־WNT4 תורם להתמיינות השחלה. בלי MIS, אסטרוגנים מגרים את הצינורות הפרה־מזונפריים ליצור חצוצרות, רחם, צוואר רחם וחלק עליון של הנרתיק. אסטרוגנים יוצרים גם את השפתיים, הדגדגן והחלק התחתון של הנרתיק.", c: [{ s: "EMB", p: 343, q: "once thought to be a default mecha" }, { s: "EMB", p: 344, q: "ducts are stimulated by estrogens to form the uterine tubes" }] }
      ] },
      { h: "צינורות המין בזכר ובנקבה", fig: "ducts", covers: ["Genital Ducts in the Male", "Genital Ducts in the Female"], pts: [
        { t: "בזכר כמה צינוריות מזונפריות מתחברות לרשת האשך ויוצרות את הצינוריות המוליכות. שאריות צינוריות זנביות הן הפרדידימיס (paradidymis).", c: [{ s: "EMB", p: 345, q: "Their vestiges are collectively known as the paradidymis" }, { s: "EMB", p: 345, fig: "14.27" }] },
        { t: "הצינור המזונפרי יוצר את האפידידימיס (epididymis), את צינור הזרע (ductus deferens) ואת צינור השפיכה. החלק העליון ביותר נשאר כתוספתן האפידידימיס. הצינור הפרה־מזונפרי נעלם, פרט לתוספתן האשך (appendix testis).", c: [{ s: "EMB", p: 345, q: "The region of the ducts beyond the seminal vesicles is the ejaculatory duct" }, { s: "EMB", p: 345, q: "the appendix testis" }] },
        { t: "בנקבה הצינורות הפרה־מזונפריים הם צינורות המין העיקריים. שני החלקים העליונים של כל צינור יוצרים את החצוצרה (uterine tube), והחלקים התחתונים מתאחים לתעלת הרחם.", c: [{ s: "EMB", p: 345, q: "the first two parts develop into the uterine tube" }] },
        { t: "אחרי האיחוי נוצר קפל רוחבי באגן: הרצועה הרחבה של הרחם (broad ligament). החצוצרה בשפתה העליונה והשחלה על פניה האחוריים. הרחם והרצועות מחלקים את האגן לכיס הרחמי־חלחולתי ולכיס הרחמי־שלפוחיתי.", c: [{ s: "EMB", p: 346, q: "is the broad ligament of the uterus" }, { s: "EMB", p: 346, fig: "14.28" }] },
        { t: "הצינורות המאוחים יוצרים את גוף הרחם ואת צוואר הרחם. המזנכים סביבם יוצרים את שריר הרחם (myometrium) ואת הכיסוי הצפקי שלו.", c: [{ s: "EMB", p: 346, q: "give rise to the corpus and cervix of the uterus" }] }
      ] },
      { h: "הנרתיק ומומי רחם ונרתיק", covers: ["VAGINA", "Uterine and Vaginal Defects"], pts: [
        { t: "כשקצה הצינורות המאוחים מגיע לסינוס האורוגניטלי, צומחות מהסינוס שתי בליטות מוצקות, הבולבוסים הסינו־וגינליים (sinovaginal bulbs), ויוצרות את לוחית הנרתיק (vaginal plate). עד החודש החמישי הנרתיק נפתח לגמרי.", c: [{ s: "EMB", p: 346, q: "the sinovaginal bulbs" }, { s: "EMB", p: 346, q: "By the fifth month, the vaginal outgrowth is" }] },
        { t: "לנרתיק מקור כפול: החלק העליון ומרתפי הנרתיק (vaginal fornices) מתעלת הרחם (פרה־מזונפרי), והחלק התחתון מהסינוס האורוגניטלי.", c: [{ s: "EMB", p: 346, q: "Thus, the vagina has a dual origin" }, { s: "EMB", p: 347, fig: "14.29" }] },
        { t: "לוחית דקה, קרום הבתולים (hymen), מפרידה בין חלל הנרתיק לסינוס. בדרך כלל נוצר בה פתח קטן בתקופה הסב־לידתית.", c: [{ s: "EMB", p: 347, q: "the hymen" }] },
        { t: "בנקבה עשויות להישאר שאריות של צינוריות מזונפריות במזוואריום: האפואופורון והפרואופורון. משארית קטנה של הצינור המזונפרי בדופן הרחם או הנרתיק עלולה להיווצר ציסטת גרטנר (Gartner's cyst).", c: [{ s: "EMB", p: 348, q: "Gartner's cyst" }] },
        { t: "כפילות הרחם נובעת מאיחוי חסר של הצינורות הפרה־מזונפריים. הצורה הקיצונית: רחם כפול (uterus didelphys). הקלה: רחם קשתי (uterus arcuatus), שקע קל באמצע. שכיח יחסית: רחם דו־קרני (uterus bicornis), שתי קרניים ונרתיק משותף.", c: [{ s: "EMB", p: 348, q: "uterus didelphys" }, { s: "EMB", p: 348, q: "One of the relatively common anomalies is the uterus bicornis" }, { s: "EMB", p: 348, fig: "14.31" }] },
        { t: "באטרזיה של צינור אחד, הקרן השרידית צמודה לצד המפותח. חללה בדרך כלל אינו מחובר לנרתיק, ולכן סיבוכים שכיחים. באטרזיה דו־צדדית: אטרזיה של צוואר הרחם.", c: [{ s: "EMB", p: 348, q: "complica" }] },
        { t: "אם הבולבוסים הסינו־וגינליים אינם מתאחים נוצר נרתיק כפול; אם אינם מתפתחים, אטרזיה של הנרתיק, ואז בדרך כלל כיס נרתיקי קטן מהצינורות הפרה־מזונפריים מקיף את פתח הצוואר.", c: [{ s: "EMB", p: 348, q: "a double vagina or atresia of the vagina" }] }
      ] }
    ],
    quiz: [
      { sec: "הגונדה האדישה", q: "עד איזה שבוע אי אפשר להבחין בגונדה בין זכר לנקבה?", o: ["השבוע השביעי", "השבוע השני", "השבוע ה־12", "החודש החמישי"], a: 0,
        e: "המין נקבע בהפריה, אבל לגונדות אין מאפייני מין עד השבוע השביעי.", c: [{ s: "EMB", p: 337, q: "do not acquire male or female morphological characteristics" }] },
      { sec: "הגונדה האדישה", q: "מה קורה אם תאי הנבט הראשוניים אינם מגיעים לרכסי המין?", o: ["הגונדות אינן מתפתחות", "מתפתח אשך", "מתפתחת שחלה תקינה", "הגונדות מתפתחות רגיל"], a: 0,
        e: "לתאי הנבט השפעה משרה. בלעדיהם הגונדות אינן מתפתחות.", c: [{ s: "EMB", p: 337, q: "If they fail" }] },
      { sec: "צינורות המין ובקרתם ההורמונלית", q: "מה גורם לנסיגת הצינורות הפרה־מזונפריים בזכר?", o: ["MIS (AMH) מתאי סרטולי", "טסטוסטרון מתאי ליידיג", "אסטרוגן מהשליה", "DHT"], a: 0,
        e: "תאי סרטולי מייצרים MIS, שגורם לנסיגת צינורות מילר.", c: [{ s: "EMB", p: 343, q: "that causes regression" }] },
      { sec: "צינורות המין בזכר ובנקבה", q: "מה נוצר מהצינורות הפרה־מזונפריים המאוחים?", o: ["גוף הרחם וצוואר הרחם", "השחלות", "החלק התחתון של הנרתיק", "השלפוחית"], a: 0,
        e: "החלקים העליונים יוצרים את החצוצרות, והחלקים התחתונים המאוחים את גוף הרחם והצוואר.", c: [{ s: "EMB", p: 346, q: "give rise to the corpus and cervix of the uterus" }] },
      { sec: "הנרתיק ומומי רחם ונרתיק", q: "מאיזה מקור נוצר החלק התחתון של הנרתיק?", o: ["הסינוס האורוגניטלי (הבולבוסים הסינו־וגינליים)", "הצינורות הפרה־מזונפריים", "הצינורות המזונפריים", "האלנטואיס"], a: 0,
        e: "לנרתיק מקור כפול: עליון מתעלת הרחם, ותחתון מהסינוס האורוגניטלי.", c: [{ s: "EMB", p: 346, q: "Thus, the vagina has a dual origin" }] },
      { sec: "הנרתיק ומומי רחם ונרתיק", q: "מה גורם לרחם דו־קרני?", o: ["איחוי חסר של הצינורות הפרה־מזונפריים", "עודף MIS", "כשל בבולבוסים הסינו־וגינליים", "היעדר כליה"], a: 0,
        e: "כפילויות הרחם נובעות מאיחוי חסר של הצינורות הפרה־מזונפריים.", c: [{ s: "EMB", p: 348, q: "Duplications of the uterus result from lack of fusion" }] }
    ]
  },
  {
    id: "genitalia", unit: 1, src: "EMB", draft: 1, title: "איברי המין החיצוניים וירידת האשכים", pages: "EMB 349–361",
    concept: {
      what: "גם איברי המין החיצוניים מתחילים בשלב אדיש. הורמונים מהעובר קובעים אם יתפתחו פין ושק אשכים או דגדגן ושפתיים. אחר כך האשכים יורדים מהבטן אל שק האשכים.",
      why: "מיילדת בודקת את איברי המין של היילוד ואת מיקום האשכים. היא צריכה לזהות היפוספדיאס, אשך טמיר, בקע מפשעתי ואיברי מין לא חד־משמעיים, ולהבין מאין הם נובעים.",
      c: [{ s: "EMB", p: 349, q: "it is impossible to distinguish between the two sexes" }, { s: "EMB", p: 359, q: "In 97% of male newborns" }]
    },
    lesson: [
      { h: "השלב האדיש של איברי המין החיצוניים", fig: "homolog", covers: ["EXTERNAL GENITALIA", "Indifferent Stage"], pts: [
        { t: "בשבוע השלישי להתפתחות, תאי מזנכים מאזור הפס הקדמון נודדים סביב קרום הקלואקה (cloacal membrane) ויוצרים זוג קפלים מורמים: קפלי הקלואקה (cloacal folds).", c: [{ s: "EMB", p: 349, q: "to form a pair of slightly elevated cloacal folds" }] },
        { t: "מקדימה לקרום הקפלים מתאחדים ויוצרים את פקעת המין (genital tubercle). מאחור הם מתחלקים לקפלי השופכה (urethral folds) מקדימה ולקפלי פי הטבעת (anal folds) מאחור.", c: [{ s: "EMB", p: 349, q: "the folds unite to form the genital tubercle" }, { s: "EMB", p: 349, fig: "14.32" }] },
        { t: "בצדי קפלי השופכה מופיע זוג בליטות נוסף: נפיחויות המין (genital swellings). בזכר הן יהיו נפיחויות שק האשכים, ובנקבה השפתיים הגדולות.", c: [{ s: "EMB", p: 349, q: "These swellings later form the scrotal swellings in the male" }] },
        { t: "בסוף השבוע השישי אי אפשר עדיין להבחין בין המינים לפי איברי המין החיצוניים.", c: [{ s: "EMB", p: 349, q: "it is impossible to distinguish between the two sexes" }] }
      ] },
      { h: "איברי המין החיצוניים בזכר ומומיהם", covers: ["External Genitalia in the Male", "Defects in the Male Genitalia"], pts: [
        { t: "בזכר האנדרוגנים מהאשכים העובריים גורמים להתארכות מהירה של פקעת המין, שנקראת עכשיו הפאלוס (phallus). הוא מושך קדימה את קפלי השופכה, והם הופכים לדפנות של חריץ השופכה (urethral groove).", c: [{ s: "EMB", p: 350, q: "is characterized by rapid elongation of the genital tubercle" }] },
        { t: "בסוף החודש השלישי שני קפלי השופכה נסגרים מעל לוחית השופכה ויוצרים את שופכת הפין (penile urethra). החלק הקיצוני, עד קצה העטרה (glans), נוצר בחודש הרביעי מחבל תאי אקטודרם שחודר פנימה ונפתח לפתח השופכה החיצוני.", c: [{ s: "EMB", p: 351, q: "At the end of the third month the two urethral folds close" }, { s: "EMB", p: 351, q: "This most distal portion of the urethra is formed during the fourth month" }, { s: "EMB", p: 350, fig: "14.33" }] },
        { t: "נפיחויות שק האשכים מופיעות באזור המפשעה, נעות כלפי מטה, וכל אחת יוצרת חצי שק אשכים. מחיצת שק האשכים (scrotal septum) מפרידה ביניהן.", c: [{ s: "EMB", p: 351, q: "each swelling then makes up half of the scrotum" }] },
        { t: "בהיפוספדיאס (hypospadias) איחוי קפלי השופכה חסר, ופתח השופכה נמצא בצד התחתון של הפין: ליד העטרה, לאורך הגבעול או ליד בסיס הפין. במקרים נדירים לאורך תפר שק האשכים. אם האיחוי נכשל לגמרי, יש חריץ לכל אורך הפין ושק האשכים, ונפיחויות שק האשכים דומות לשפתיים גדולות.", c: [{ s: "EMB", p: 351, q: "In hypospadias fusion of the urethral folds is incomplete" }, { s: "EMB", p: 352, fig: "14.35" }] },
        { t: "שכיחות היפוספדיאס: 3 עד 5 לכל 1000 לידות, פי שניים לעומת 15 עד 20 שנה קודם (לפי הספר). הסיבה אינה ידועה. השערה אחת: עלייה באסטרוגנים סביבתיים (משבשי מערכת האנדוקרינית, endocrine disruptors).", c: [{ s: "EMB", p: 351, q: "this rate represents a doubling over the past 15 to 20 years" }] },
        { t: "באפיספדיאס (epispadias), מום נדיר (1 ל־30,000 לידות), פתח השופכה נמצא בגב הפין. בדרך כלל הוא מלווה בשלפוחית פתוחה החוצה (exstrophy of the bladder).", c: [{ s: "EMB", p: 351, q: "Epispadias is a rare abnormality" }, { s: "EMB", p: 351, q: "it is most often associated with exstrophy of the bladder" }] },
        { t: "מיקרופניס (micropenis) נגרם מגירוי אנדרוגני לא מספיק, בדרך כלל בגלל היפוגונדיזם ראשוני או הפרעה בהיפותלמוס או בבלוטת יותרת המוח. ההגדרה: אורך הפין נמוך ב־2.5 סטיות תקן מהממוצע.", c: [{ s: "EMB", p: 351, q: "Micropenis occurs when there is insufficient androgen stimulation" }] }
      ] },
      { h: "איברי המין החיצוניים בנקבה", covers: ["External Genitalia in the Female"], pts: [
        { t: "בנקבה אסטרוגנים מגרים את התפתחות איברי המין החיצוניים. פקעת המין מתארכת מעט ויוצרת את הדגדגן (clitoris).", c: [{ s: "EMB", p: 352, q: "Estrogens stimulate development of the external genitalia of the female" }, { s: "EMB", p: 353, fig: "14.36" }] },
        { t: "קפלי השופכה אינם מתאחים, ויוצרים את השפתיים הקטנות (labia minora). נפיחויות המין גדלות ויוצרות את השפתיים הגדולות (labia majora). חריץ השופכה־מין נשאר פתוח ויוצר את פרוזדור הנרתיק (vestibule).", c: [{ s: "EMB", p: 353, q: "urethral folds do not fuse, as in the male, but develop into the labia minora" }] },
        { t: "בשלבים המוקדמים פקעת המין בנקבה גדולה יותר מאשר בזכר. לכן זיהוי המין לפי אורך הפקעת באולטרסאונד הוביל לטעויות בחודשים השלישי והרביעי להיריון.", c: [{ s: "EMB", p: 353, q: "has resulted in mistakes in identification of the sexes" }] }
      ] },
      { h: "הפרעות בהתמיינות המין", covers: ["Defects in Sex Differentiation"], pts: [
        { t: "תסמונת קליינפלטר (Klinefelter syndrome), קריוטיפ 47,XXY או וריאנטים אחרים, היא ההפרעה העיקרית השכיחה ביותר בהתמיינות המין: 1 ל־500 זכרים. מאפיינים: אי־פוריות, גינקומסטיה, הבשלה מינית חלקית. הסיבה השכיחה: אי־היפרדות (nondisjunction) של כרומוזומי X.", c: [{ s: "EMB", p: 353, q: "is the most common major abnormality of sexual differentiation" }] },
        { t: "בדיסגנזיס של הגונדות (gonadal dysgenesis) אין ביציות, והשחלות הן גונדות פס (streak gonads). המראה נקבי. תסמונת סוויר (Swyer syndrome), דיסגנזיס XY, נגרמת ממוטציות או חסרים ב־SRY: מראה נקבי תקין, בלי וסת ובלי סימני מין משניים בגיל ההתבגרות.", c: [{ s: "EMB", p: 353, q: "XY female gonadal dysgenesis (Swyer syndrome)" }] },
        { t: "בתסמונת טרנר (Turner syndrome), קריוטיפ 45,X, יש דיסגנזיס של הגונדות, קומה נמוכה, חך גבוה, צוואר רחב עם קפלי עור (webbed neck), חזה רחב, מומי לב וכליות ופטמות שקועות. היעדר הביציות נובע מאובדן מוגבר שלהן, לא מפגם בתאי הנבט.", c: [{ s: "EMB", p: 353, q: "Patients with Turner syndrome also have gonadal dysgenesis" }, { s: "EMB", p: 354, q: "Absence of oocytes in 45,X cases is due to increased oocyte loss" }, { s: "EMB", p: 354, fig: "14.37" }] },
        { t: "הספר משתמש במונחים \"הרמפרודיט אמיתי\" (true hermaphrodite) ו\"פסאודו־הרמפרודיט\" (pseudohermaphrodite). בהרמפרודיטיות אמיתית יש גם רקמת אשך וגם רקמת שחלה, בדרך כלל באוֹבוֹטֶסטיס (ovotestis). ב־70% מהמקרים הקריוטיפ 46,XX ויש בדרך כלל רחם.", c: [{ s: "EMB", p: 354, q: "True hermaphrodites have both testicular and ovarian tissue" }] },
        { t: "בפסאודו־הרמפרודיטיות נקבית (46,XX, עם שחלות) הסיבה השכיחה היא היפרפלזיה מולדת של יותרת הכליה (CAH, congenital adrenal hyperplasia). לרוב חסר פעילות 21־הידרוקסילאז: 17־הידרוקסיפרוגסטרון (17-OHP) מצטבר, ACTH עולה ויש עודף אנדרוגנים. התוצאה: הגדלת הדגדגן ועד איברי מין כמעט זכריים, איחוי חלקי של השפתיים הגדולות.", c: [{ s: "EMB", p: 355, q: "Female pseudohermaphroditism is most commonly caused by congenital adrenal hyperplasia" }, { s: "EMB", p: 355, q: "17-hydroxyprogesterone (17-OHP)" }, { s: "EMB", p: 355, fig: "14.38" }] },
        { t: "בפסאודו־הרמפרודיטיות זכרית (46,XY) ייצור מופחת של אנדרוגנים ושל MIS גורם למראה משתנה של איברי המין.", c: [{ s: "EMB", p: 356, q: "Reduced production of androgenic hormones and MIS" }] },
        { t: "בתסמונת חוסר רגישות לאנדרוגנים (androgen insensitivity syndrome), 46,XY, המראה נקבי. חסרים קולטני אנדרוגן או שהרקמות אינן מגיבות. יש אשכים, לרוב באזור המפשעה או השפתיים, בלי ייצור זרע. MIS קיים, ולכן אין רחם וחצוצרות. הנרתיק קצר ועיוור. 33% מפתחות ממאירות לפני גיל 50. תורשה רצסיבית בתאחיזה ל־X, 1 ל־20,000 לידות חי.", c: [{ s: "EMB", p: 356, q: "Androgen insensitivity syndrome (formerly testicular feminization)" }, { s: "EMB", p: 356, q: "develop malignancies prior to age 50" }] }
      ] },
      { h: "ירידת האשכים", fig: "tdescent", covers: ["DESCENT OF THE TESTES"], pts: [
        { t: "בסוף החודש השני מזנטריום אורוגניטלי מחבר את האשך והמזונפרוס לדופן הבטן האחורית. מהקוטב התחתון של האשך יוצא עיבוי מזנכימלי, הגוברנקולום (gubernaculum), שמגיע לאזור המפשעה.", c: [{ s: "EMB", p: 357, q: "the gubernaculum" }] },
        { t: "הגורמים לירידה אינם ברורים לגמרי. נראה שגדילת החלק החוץ־בטני של הגוברנקולום מושכת את האשך בתוך הבטן, עליית הלחץ התוך־בטני דוחפת אותו בתעלת המפשעה, ונסיגת הגוברנקולום משלימה את הירידה לשק האשכים.", c: [{ s: "EMB", p: 357, q: "Factors controlling descent of the testis are not entirely clear" }] },
        { t: "לוח זמנים (בשבועות היריון, כפי שהספר כותב): האשכים מגיעים לאזור המפשעה בערך בשבוע 12, עוברים בתעלת המפשעה עד שבוע 28, ומגיעים לשק האשכים עד שבוע 33. אנדרוגנים ו־MIS משפיעים על התהליך.", c: [{ s: "EMB", p: 357, q: "the testes reach the inguinal region by approximately 12 weeks gestation" }, { s: "EMB", p: 358, fig: "14.40" }] },
        { t: "אספקת הדם מאבי העורקים נשמרת, וכלי האשך מתארכים ממקומם המותני עד שק האשכים.", c: [{ s: "EMB", p: 357, q: "blood supply to the testis from the aorta is retained" }] },
        { t: "בנפרד, הצפק יוצר שקע בדופן הבטן הקדמית: התהליך הנרתיקי (processus vaginalis). הוא עוקב אחרי הגוברנקולום אל שק האשכים ויחד עם שכבות דופן הבטן יוצר את תעלת המפשעה (inguinal canal).", c: [{ s: "EMB", p: 357, q: "This evagination, the processus vaginalis" }] },
        { t: "שכבת הצפק שמכסה את האשך היא השכבה הקרבית של הטוניקה וגינליס (tunica vaginalis); שאר השק הוא השכבה הקירית. התעלה הצרה בין התהליך הנרתיקי לחלל הבטן נסגרת בלידה או מעט אחריה.", c: [{ s: "EMB", p: 357, q: "The narrow canal connecting the lumen of the vaginal process" }] },
        { t: "האשך מקבל גם עטיפות מדופן הבטן: הפסציה הרוחבית יוצרת את הפסציה הזרעית הפנימית, השריר האלכסוני הפנימי יוצר את פסציית ושריר הקרמסטר, והשריר האלכסוני החיצוני יוצר את הפסציה הזרעית החיצונית.", c: [{ s: "EMB", p: 357, q: "the transversalis fascia forms the internal spermatic fascia" }, { s: "EMB", p: 359, fig: "14.41" }] }
      ] },
      { h: "בקע, אשך טמיר וירידת השחלות", covers: ["Hernias and Cryptorchism", "DESCENT OF THE OVARIES"], pts: [
        { t: "החיבור בין חלל הבטן לתהליך הנרתיקי בשק האשכים נסגר בדרך כלל בשנה הראשונה אחרי הלידה. אם הוא נשאר פתוח, לולאות מעי עלולות לרדת לשק האשכים: בקע מפשעתי מולד (congenital inguinal hernia).", c: [{ s: "EMB", p: 359, q: "normally closes in the first year after birth" }] },
        { t: "אם הסגירה לא אחידה נשארות ציסטות קטנות לאורך התעלה. הן עלולות להפריש נוזל וליצור הידרוצלה (hydrocele) של האשך או של חבל הזרע.", c: [{ s: "EMB", p: 359, q: "forming a hydrocele of the testis" }] },
        { t: "ב־97% מהיילודים הזכרים האשכים בשק האשכים לפני הלידה. ברוב השאר הירידה מסתיימת בשלושת החודשים הראשונים אחרי הלידה. בפחות מ־1% אשך אחד או שניים אינם יורדים: אשך טמיר (cryptorchidism).", c: [{ s: "EMB", p: 359, q: "In 97% of male newborns" }, { s: "EMB", p: 359, q: "in less than 1% of infants" }] },
        { t: "אשך טמיר עשוי לנבוע מייצור מופחת של אנדרוגנים (טסטוסטרון). אשך שלא ירד אינו מייצר זרע בשל. הספר כותב שהמצב קשור ב\"שכיחות של 3% עד 5% של מומי כליה\".", c: [{ s: "EMB", p: 359, q: "The undescended testes fail to produce mature spermatozoa" }] },
        { t: "בנקבה ירידת הגונדות קטנה בהרבה: השחלות מתמקמות מעט מתחת לשפת האגן האמיתי (true pelvis).", c: [{ s: "EMB", p: 359, q: "the ovaries finally settle just below the rim of the true pelvis" }] },
        { t: "הרצועה הגניטלית העליונה הופכת לרצועה המשעה של השחלה (suspensory ligament of the ovary). הרצועה הגניטלית התחתונה הופכת לרצועת השחלה העצמית (ligament of the ovary proper) ולרצועה העגולה של הרחם (round ligament), שנמשכת אל השפתיים הגדולות.", c: [{ s: "EMB", p: 360, q: "caudal genital ligament forms the ligament of the ovary proper" }] }
      ] },
      { h: "סיכום פרק 14 ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "מערכת השתן ומערכת המין מתפתחות שתיהן מהמזודרם. שלוש מערכות כליה מתפתחות זו אחר זו מלמעלה למטה: פרונפרוס (שרידי), מזונפרוס (מתפקד לזמן קצר; צינוריו נשארים בזכר כדרכי הזרע) ומטנפרוס, הכליה הקבועה.", c: [{ s: "EMB", p: 360, q: "Three urinary systems develop in a temporal sequence" }] },
        { t: "מערכת המין כוללת גונדות, צינורות ואיברי מין חיצוניים. שלושתם עוברים שלב אדיש. SRY מכוון להתפתחות זכרית; בהיעדרו, DAX1 ו־WNT4 מובילים ליצירת שחלה.", c: [{ s: "EMB", p: 360, q: "All three components go through an indifferent stage" }] },
        { t: "טסטוסטרון מכוון את הצינורות המזונפריים; MIS גורם לנסיגת הצינורות הפרה־מזונפריים; DHT מכוון את איברי המין החיצוניים. אסטרוגנים משפיעים על החצוצרות, הרחם, צוואר הרחם והחלק העליון של הנרתיק.", c: [{ s: "EMB", p: 361, q: "Dihydrotestosterone stimulates development of the external genitalia" }] },
        { t: "שאלות לתרגול מהספר: שלוש מערכות הכליה ומה נשאר מהן; תינוק בלי אשכים בשק האשכים; ההומולוגיות בין איברי המין החיצוניים בזכר ובנקבה; ואישה עם רחם דו־קרני שמתקשה להרות.", c: [{ s: "EMB", p: 361, q: "It is said that male and female external genitalia have homologies" }] },
        { t: "התשובות אינן בעותק הספר. רמזים מהפרק: מערכות הכליה בעמוד 321; אשך טמיר בעמוד 359; השלב האדיש בעמוד 349; רחם דו־קרני בעמוד 348.", c: [{ s: "EMB", p: 321, q: "Three slightly overlapping kidney systems" }, { s: "EMB", p: 359, q: "in less than 1% of infants" }, { s: "EMB", p: 349, q: "to form a pair of slightly elevated cloacal folds" }, { s: "EMB", p: 348, q: "One of the relatively common anomalies is the uterus bicornis" }] }
      ] }
    ],
    quiz: [
      { sec: "השלב האדיש של איברי המין החיצוניים", q: "מה נוצר מנפיחויות המין בנקבה?", o: ["השפתיים הגדולות", "השפתיים הקטנות", "הדגדגן", "קרום הבתולים"], a: 0,
        e: "נפיחויות המין הופכות לשק האשכים בזכר ולשפתיים הגדולות בנקבה.", c: [{ s: "EMB", p: 349, q: "These swellings later form the scrotal swellings in the male" }] },
      { sec: "איברי המין החיצוניים בזכר ומומיהם", q: "מה קורה בהיפוספדיאס?", o: ["איחוי חסר של קפלי השופכה; פתח השופכה בצד התחתון של הפין", "פתח השופכה בגב הפין", "אשך שלא ירד", "פין קצר מ־2.5 סטיות תקן"], a: 0,
        e: "בהיפוספדיאס קפלי השופכה אינם מתאחים לגמרי. פתח בגב הפין הוא אפיספדיאס.", c: [{ s: "EMB", p: 351, q: "In hypospadias fusion of the urethral folds is incomplete" }] },
      { sec: "איברי המין החיצוניים בנקבה", q: "מה נוצר מקפלי השופכה בנקבה?", o: ["השפתיים הקטנות", "השפתיים הגדולות", "הדגדגן", "צוואר הרחם"], a: 0,
        e: "בנקבה קפלי השופכה אינם מתאחים ויוצרים את השפתיים הקטנות.", c: [{ s: "EMB", p: 353, q: "urethral folds do not fuse, as in the male, but develop into the labia minora" }] },
      { sec: "הפרעות בהתמיינות המין", q: "מה הסיבה השכיחה ביותר לאיברי מין חיצוניים מוזכרים אצל יילודה 46,XX עם שחלות?", o: ["היפרפלזיה מולדת של יותרת הכליה (CAH)", "תסמונת טרנר", "תסמונת סוויר", "חוסר רגישות לאנדרוגנים"], a: 0,
        e: "לרוב חסר 21־הידרוקסילאז, ACTH עולה ויש עודף אנדרוגנים.", c: [{ s: "EMB", p: 355, q: "Female pseudohermaphroditism is most commonly caused by congenital adrenal hyperplasia" }] },
      { sec: "הפרעות בהתמיינות המין", q: "מה הקריוטיפ בתסמונת קליינפלטר?", o: ["47,XXY", "45,X", "46,XY עם מוטציה ב־SRY", "47,XXX"], a: 0,
        e: "קליינפלטר: 47,XXY (או וריאנטים), 1 ל־500 זכרים.", c: [{ s: "EMB", p: 353, q: "is the most common major abnormality of sexual differentiation" }] },
      { sec: "ירידת האשכים", q: "עד איזה שבוע היריון האשכים מגיעים בדרך כלל לשק האשכים, לפי הספר?", o: ["שבוע 33", "שבוע 12", "שבוע 20", "שבוע 40"], a: 0,
        e: "מפשעה בערך בשבוע 12, תעלת המפשעה עד שבוע 28, שק האשכים עד שבוע 33.", c: [{ s: "EMB", p: 357, q: "the testes reach the inguinal region by approximately 12 weeks gestation" }] },
      { sec: "בקע, אשך טמיר וירידת השחלות", q: "בכמה אחוזים מהיילודים הזכרים האשכים כבר בשק האשכים לפני הלידה?", o: ["97%", "50%", "75%", "פחות מ־1%"], a: 0,
        e: "97%. ברוב השאר הירידה מסתיימת בשלושת החודשים הראשונים; אשך טמיר בפחות מ־1%.", c: [{ s: "EMB", p: 359, q: "In 97% of male newborns" }] },
      { sec: "בקע, אשך טמיר וירידת השחלות", q: "מה גורם לבקע מפשעתי מולד?", o: ["התהליך הנרתיקי נשאר פתוח לחלל הבטן", "ירידה מוקדמת של האשך", "עודף טסטוסטרון", "רצועה עגולה קצרה"], a: 0,
        e: "אם החיבור בין חלל הבטן לתהליך הנרתיקי לא נסגר, לולאות מעי יכולות לרדת לשק האשכים.", c: [{ s: "EMB", p: 359, q: "normally closes in the first year after birth" }] }
    ]
  },
  {
    id: "arches", unit: 1, src: "EMB", draft: 1, title: "הראש והצוואר: קשתות, כיסים וסדקי הלוע", pages: "EMB 363–382",
    concept: {
      what: "בשבועות הרביעי והחמישי מופיעות בצוואר העובר קשתות הלוע (pharyngeal arches): רצועות מזנכים, ולכל אחת סחוס, שריר, עצב ועורק משלה. ביניהן כיסים מבפנים וסדקים מבחוץ. מהם נוצרים הלסתות, עצמות השמע, הלוע, הגרון ובלוטות כמו התימוס ובלוטות יותרת התריס.",
      why: "ציצת העצבים בונה את רוב הפנים, והיא רגישה במיוחד לאלכוהול ולחומצה רטינואית. מומים כמו DiGeorge ו־Robin sequence, וציסטות בצוואר, מוסברים כאן, וחלקם מופיעים יחד עם מומי לב.",
      c: [{ s: "EMB", p: 363, q: "The most typical feature in development of the head and neck is" }, { s: "EMB", p: 380, q: "by compounds such as alcohol and retinoic acid" }]
    },
    lesson: [
      { h: "מקורות הראש וקשתות הלוע", fig: "archtable", covers: ["Head and Neck", "Pharyngeal Arches", "Their Innervation"], pts: [
        { t: "המזנכים של הראש מגיעים מארבעה מקורות: מזודרם פראקסיאלי (סומיטים וסומיטומרים), מזודרם הצד, ציצת העצבים (neural crest) ועיבויים של האקטודרם, הפלקודות (ectodermal placodes).", c: [{ s: "EMB", p: 363, q: "Mesenchyme for formation of the head region" }, { s: "EMB", p: 364, fig: "15.1" }] },
        { t: "המזודרם הפראקסיאלי יוצר את רצפת קופסת המוח וחלק קטן מהעורף, את כל השרירים הרצוניים של הראש והפנים, את הדרמיס והרקמה בגב הראש ואת קרומי המוח מאחורי המוח הקדמי. מזודרם הצד יוצר את סחוסי הגרון (arytenoid ו־cricoid).", c: [{ s: "EMB", p: 363, q: "voluntary muscles of the craniofacial region" }, { s: "EMB", p: 363, q: "laryngeal cartilages (arytenoid and cricoid)" }] },
        { t: "תאי ציצת העצבים יוצאים מהמוח הקדמי, האמצעי והאחורי ונודדים לקשתות ולפנים. שם הם יוצרים את שלד אמצע הפנים והקשתות ואת כל שאר הרקמות: סחוס, עצם, דנטין, גידים, דרמיס, קרום רך וקרום עכבישי, תאי עצב תחושתיים ורקמת הבלוטות. עם הפלקודות הם יוצרים את גנגליוני התחושה של עצבים V, VII, IX ו־X.", c: [{ s: "EMB", p: 363, q: "In these locations they form midfacial and pharyngeal arch skeletal" }, { s: "EMB", p: 365, fig: "15.2" }] },
        { t: "קשתות הלוע מופיעות בשבועות הרביעי והחמישי להתפתחות. ביניהן מבחוץ סדקי הלוע (pharyngeal clefts), ומבפנים, בדופן המעי הלועי, כיסי הלוע (pharyngeal pouches). הכיסים אינם נפתחים החוצה, ולכן בעובר האנושי לא נוצרים זימים; מכאן השם \"לועי\" ולא \"זימי\" (branchial).", c: [{ s: "EMB", p: 363, q: "in the fourth and" }, { s: "EMB", p: 364, q: "the human embryo real gills (branchia) are never formed" }, { s: "EMB", p: 367, fig: "15.3" }] },
        { t: "הקשתות בונות גם את הפנים. בסוף השבוע הרביעי מרכז הפנים הוא פתח הפה הקדום (stomodeum), מוקף בזוג הקשתות הראשון. אחר כך מזהים חמש בליטות: שתי בליטות לסת תחתונה (mandibular), שתי בליטות לסת עליונה (maxillary) ובליטת המצח־אף (frontonasal) מעל.", c: [{ s: "EMB", p: 364, q: "the center of the face is formed by the stomodeum" }, { s: "EMB", p: 368, fig: "15.5" }] },
        { t: "כל קשת בנויה מליבת מזנכים, מכוסה מבחוץ באקטודרם ומבפנים באנדודרם. המזודרם המקורי יוצר את שרירי הפנים והצוואר, וציצת העצבים את השלד. לכל קשת עצב גולגולת משלה, ושריר שנודד לוקח איתו את העצב שלו; לכן תמיד אפשר לזהות את מקור השריר לפי העצב. לכל קשת גם עורק משלה.", c: [{ s: "EMB", p: 365, q: "Each pharyngeal arch consists of a core of mesenchymal tissue covered on the" }, { s: "EMB", p: 366, q: "cranial nerve, and wherever the muscle cells migrate, they carry their nerve" }, { s: "EMB", p: 366, tab: "15.1" }] }
      ] },
      { h: "הקשתות הראשונה עד השישית", covers: ["FIRST PHARYNGEAL ARCH", "SECOND PHARYNGEAL ARCH", "THIRD PHARYNGEAL ARCH", "FOURTH AND SIXTH PHARYNGEAL ARCHES"], pts: [
        { t: "הקשת הראשונה: חלק גבי (בליטת הלסת העליונה) וחלק בטני (בליטת הלסת התחתונה) עם סחוס מקל (Meckel's cartilage). הסחוס נעלם פרט לשני חלקים קטנים שיוצרים את הסדן והפטיש. מהמזנכים נוצרים בהתגרמות תוך־קרומית הלסת העליונה, עצם הלחי וחלק מעצם הרקה, וגם הלסת התחתונה.", c: [{ s: "EMB", p: 367, q: "the mandibular process, which contains Meckel" }, { s: "EMB", p: 367, q: "two small portions at its dorsal end that persist and form the incus and malleus" }, { s: "EMB", p: 371, fig: "15.8" }] },
        { t: "שרירי הקשת הראשונה: שרירי הלעיסה, הבטן הקדמית של הדיגסטריקוס, המיילוהיואיד, שריר הפטיש (tensor tympani) ושריר מותח החיך (tensor palatini). העצב: ענף הלסת התחתונה של העצב התלת־ראשי (V). העור של הפנים מקבל תחושה משלושת ענפי העצב התלת־ראשי.", c: [{ s: "EMB", p: 367, q: "(temporalis, masseter, and pterygoids)" }, { s: "EMB", p: 368, q: "ophthalmic, maxillary, and mandibular branches of the trigeminal nerve" }] },
        { t: "הקשת השנייה (קשת עצם הלשון): הסחוס (Reichert's cartilage) יוצר את הארכובה, הזיז הסטילואידי, הרצועה הסטילו־היואידית והחלק העליון של עצם הלשון. השרירים: שריר הארכובה, הסטילוהיואיד, הבטן האחורית של הדיגסטריקוס, שרירי האוזן ושרירי הבעת הפנים. העצב: עצב הפנים (VII).", c: [{ s: "EMB", p: 370, q: "gives rise to the stapes, styloid process of the temporal bone" }, { s: "EMB", p: 370, q: "The facial nerve, the nerve of the second arch, supplies all of these muscles" }] },
        { t: "הקשת השלישית: החלק התחתון והקרן הגדולה של עצם הלשון, ושריר אחד (stylopharyngeus). העצב: העצב הלשוני־לועי (IX).", c: [{ s: "EMB", p: 370, q: "The cartilage of the third pharyngeal arch produces the lower part of the" }] },
        { t: "הקשתות הרביעית והשישית: הסחוסים מתאחים לסחוסי הגרון. שרירי הקשת הרביעית (cricothyroid, מרים החיך ומכווצי הלוע) מעוצבבים בענף הגרוני העליון של עצב התועה (X); שרירי הגרון הפנימיים (הקשת השישית) בענף הגרוני החוזר של עצב התועה.", c: [{ s: "EMB", p: 370, q: "Cartilaginous components of the fourth and sixth pharyngeal arches fuse to" }, { s: "EMB", p: 372, q: "of the larynx are supplied by the recurrent laryngeal branch of the vagus" }, { s: "EMB", p: 372, fig: "15.9" }] }
      ] },
      { h: "כיסי הלוע וסדקי הלוע", fig: "pouches", covers: ["Pharyngeal Pouches", "FIRST PHARYNGEAL POUCH", "SECOND PHARYNGEAL POUCH", "THIRD PHARYNGEAL POUCH", "FOURTH PHARYNGEAL POUCH", "FIFTH PHARYNGEAL POUCH", "Pharyngeal Clefts"], pts: [
        { t: "לעובר חמישה זוגות כיסי לוע; האחרון לא טיפוסי ונחשב לעיתים קרובות חלק מהרביעי. מהאנדודרם שלהם נוצרים איברים חשובים.", c: [{ s: "EMB", p: 372, q: "The human embryo has" }] },
        { t: "הכיס הראשון: יוצר את חלל התוף ואת חצוצרת השמע, ומשתתף ביצירת עור התוף (פרק 16).", c: [{ s: "EMB", p: 372, q: "recess, which comes in contact with the epithelial lining of the" }, { s: "EMB", p: 373, fig: "15.10" }] },
        { t: "הכיס השני: ניצני אפיתל, שהמזודרם חודר אליהם, יוצרים את שקד החיך (palatine tonsil). בחודשים השלישי עד החמישי נכנסת אליו רקמה לימפתית. חלק מהכיס נשאר כגומת השקד.", c: [{ s: "EMB", p: 373, q: "tonsil (Fig. 15.10)" }, { s: "EMB", p: 373, q: "tonsillar fossa" }] },
        { t: "הכיס השלישי: בשבוע החמישי הכנף הגבית הופכת לבלוטת יותרת התריס התחתונה (inferior parathyroid), והכנף הבטנית לתימוס (thymus). התימוס נודד לחזה ומושך איתו את יותרת התריס, שנעצרת על הצד האחורי של בלוטת התריס.", c: [{ s: "EMB", p: 374, q: "wing of the third pouch differentiates into the inferior parathyroid gland" }, { s: "EMB", p: 374, fig: "15.11" }] },
        { t: "התימוס גדל עד גיל ההתבגרות. בילד צעיר הוא תופס מקום רב בחזה, מאחורי עצם החזה ולפני קרום הלב; במבוגר קשה לזהות אותו, כי הוא מתנוון ומוחלף בשומן. הזנב שלו נשאר לפעמים בתוך בלוטת התריס או כקיני תימוס נפרדים.", c: [{ s: "EMB", p: 374, q: "Growth and development of the thymus continue until puberty" }, { s: "EMB", p: 374, q: "gland or as isolated thymic nests" }] },
        { t: "הכיס הרביעי: הכנף הגבית יוצרת את בלוטת יותרת התריס העליונה (superior parathyroid). הכיס החמישי יוצר את הגוף האולטימוברנכיאלי, שנכלל בבלוטת התריס ויוצר את תאי C, שמפרישים קלציטונין (calcitonin) לוויסות רמת הסידן בדם.", c: [{ s: "EMB", p: 375, q: "parathyroid gland. When the parathyroid gland loses contact with the wall of" }, { s: "EMB", p: 375, q: "calcitonin, a hormone involved in regulation of the calcium level in the blood" }] },
        { t: "בעובר בן 5 שבועות ארבעה סדקי לוע, ורק הראשון יוצר מבנה קבוע: תעלת השמע החיצונית. הקשת השנייה גדלה מעל השלישית והרביעית, ושלושת הסדקים האחרים יוצרים חלל זמני, הסינוס הצווארי (cervical sinus), שנעלם בהמשך.", c: [{ s: "EMB", p: 375, q: "The 5-week embryo is characterized by the presence of four pharyngeal clefts" }, { s: "EMB", p: 375, q: "this sinus disappears" }] }
      ] },
      { h: "בקרה מולקולרית ומומי אזור הלוע", covers: ["Molecular Regulation of Facial Development", "Birth Defects Involving the Pharyngeal Region Ectopic Thymic and Parathyroid Tissue", "Branchial Fistulas", "Neural Crest Cells and Craniofacial Defects"], pts: [
        { t: "במוח האחורי תאי ציצת העצבים יוצאים משמונה מקטעים (rhombomeres, R1 עד R8), וכל מקטע מאכלס קשת מסוימת: R1–R2 לקשת הראשונה, R4 לשנייה, R6–R7 לשלישית, R8 לרביעית ולשישית. הקשת הראשונה מקבלת גם תאים מהמוח האמצעי. מ־R3 ו־R5 כמעט לא יוצאים תאי ציצה.", c: [{ s: "EMB", p: 376, q: "R1 and R2 migrate to the" }, { s: "EMB", p: 376, fig: "15.12" }] },
        { t: "הדפוס של הקשתות (פרט לראשונה) נקבע בגנים HOX שתאי הציצה נושאים, אבל שמירת הקוד תלויה במגע עם המזודרם של הקשת. חומצה רטינואית מווסתת את גני HOX; חוסר או עודף של רטינואידים פוגעים בנדידת תאי הציצה וגורמים למומים קשים בפנים ובגולגולת. בקשת הראשונה אולי פועל גם OTX2.", c: [{ s: "EMB", p: 376, q: "Patterning of pharyngeal arches" }, { s: "EMB", p: 378, q: "in severe craniofacial defects" }, { s: "EMB", p: 377, fig: "15.13" }] },
        { t: "רקמת הבלוטות נודדת, ולכן בלוטות נוספות או שרידים יכולים להישאר לאורך המסלול, בעיקר תימוס בצוואר ובלוטות יותרת התריס. יותרת התריס התחתונה משתנה במיקומה יותר מהעליונה, ולפעמים נמצאת בהתפצלות עורק התרדמה המשותף.", c: [{ s: "EMB", p: 378, q: "pathway. This is true particularly for thymic tissue" }, { s: "EMB", p: 378, q: "bifurcation of the common carotid artery" }] },
        { t: "פיסטולה צווארית (branchial fistula): הקשת השנייה לא גדלה מעל השלישית והרביעית, ושרידי הסדקים נשארים מחוברים לעור בתעלה צרה, בצד הצוואר לפני השריר הסטרנוקלידומסטואידי. ציסטה צווארית צדית (lateral cervical cyst), שריד של הסינוס הצווארי, נמצאת לרוב מתחת לזווית הלסת; לעיתים קרובות אינה נראית בלידה ומתגלה כשהיא גדלה בילדות. פיסטולה פנימית לאזור השקד נדירה.", c: [{ s: "EMB", p: 378, q: "occur when the second pharyngeal arch fails to grow" }, { s: "EMB", p: 378, q: "enlarges during childhood" }, { s: "EMB", p: 379, fig: "15.14" }] },
        { t: "ציצת העצבים בונה גם את הכריות שמחלקות את מוצא הלב, ולכן תינוקות רבים עם מומי פנים וגולגולת סובלים גם ממומי לב (גזע עורקים משותף, טטרלוגיה של פאלו, היפוך העורקים הגדולים). התאים פגיעים במיוחד לאלכוהול ולחומצה רטינואית, אולי כי חסרים להם האנזימים SOD וקטלז שמפנים רדיקלים חופשיים.", c: [{ s: "EMB", p: 380, q: "conotruncal endocardial cushions" }, { s: "EMB", p: 380, q: "by compounds such as alcohol and retinoic acid" }] },
        { t: "תסמונת טריצ׳ר קולינס (Treacher Collins): עצמות לחי ולסת תחתונה קטנות, סדקי עפעפיים נוטים מטה, קולובומה בעפעף התחתון ואוזניים לא תקינות. תורשה אוטוזומלית דומיננטית, 60% מוטציות חדשות.", c: [{ s: "EMB", p: 380, q: "Treacher Collins syndrome (mandibulofacial dysostosis)" }, { s: "EMB", p: 381, fig: "15.16" }] },
        { t: "Robin sequence: לסת קטנה (micrognathia), חך שסוע ולשון שנסוגה לאחור (glossoptosis). הלשון לא יורדת מבין מדפי החך ומונעת את איחויים. יכול לנבוע מגורמים גנטיים או סביבתיים, וגם מלחץ הסנטר אל החזה במיעוט מי שפיר. בערך 1 ל־8500 לידות.", c: [{ s: "EMB", p: 380, q: "and glossoptosis (posteriorly placed tongue)" }, { s: "EMB", p: 380, q: "in cases of oligohydramnios" }, { s: "EMB", p: 380, q: "in approximately 1/8500 births" }] },
        { t: "DiGeorge: בערך 1 ל־2000 עד 3000 לידות; החמור בקבוצה שנקראת CATCH22: מומי לב, פנים חריגות, תימוס קטן, חך שסוע וחוסר סידן בדם, בגלל חסר בזרוע הארוכה של כרומוזום 22 (22q11). בצורה המלאה יש ליקוי חיסוני ופרוגנוזה גרועה. גם רטינואידים (ויטמין A), אלכוהול וסוכרת של האם יכולים לגרום למומים.", c: [{ s: "EMB", p: 380, q: "DiGeorge anomaly occurs in approximately 1 in 2000 to 3000 births" }, { s: "EMB", p: 382, q: "diabetes can produce the defects" }] },
        { t: "מיקרוזומיה חצי־פנים (hemifacial microsomia, Goldenhar): עצמות הלסת העליונה, הרקה והלחי קטנות ושטוחות, עם מומי אוזן, עין וחוליות. אסימטריה ב־65%; 1 ל־5600 לידות; מומים נוספים, כמו מומי לב, ב־50%. הסיבה לא ידועה.", c: [{ s: "EMB", p: 382, q: "Asymmetry is present in 65% of the cases" }] }
      ] }
    ],
    quiz: [
      { sec: "מקורות הראש וקשתות הלוע", q: "מאיזו רקמה נוצר רוב השלד של הפנים?", o: ["ציצת העצבים", "המזודרם הפראקסיאלי", "האנדודרם", "מזודרם הצד"], a: 0,
        e: "תאי ציצת העצבים נודדים לקשתות ולפנים ויוצרים את שלד אמצע הפנים והקשתות.", c: [{ s: "EMB", p: 363, q: "In these locations they form midfacial and pharyngeal arch skeletal" }] },
      { sec: "הקשתות הראשונה עד השישית", q: "איזה עצב מעצבב את שרירי הבעת הפנים?", o: ["עצב הפנים (VII), עצב הקשת השנייה", "העצב התלת־ראשי (V)", "עצב התועה (X)", "העצב הלשוני־לועי (IX)"], a: 0,
        e: "שרירי הבעת הפנים מהקשת השנייה, ולכן מעוצבבים בעצב הפנים.", c: [{ s: "EMB", p: 370, q: "The facial nerve, the nerve of the second arch, supplies all of these muscles" }] },
      { sec: "כיסי הלוע וסדקי הלוע", q: "מאיזה כיס לוע נוצר התימוס?", o: ["השלישי (הכנף הבטנית)", "הראשון", "השני", "הרביעי"], a: 0,
        e: "הכנף הגבית של הכיס השלישי יוצרת את יותרת התריס התחתונה, והבטנית את התימוס.", c: [{ s: "EMB", p: 374, q: "wing of the third pouch differentiates into the inferior parathyroid gland" }] },
      { sec: "כיסי הלוע וסדקי הלוע", q: "למה בלוטת יותרת התריס מהכיס השלישי נמצאת מתחת לזו מהכיס הרביעי?", o: ["התימוס מושך אותה איתו כלפי מטה", "היא נוצרת נמוך יותר מלכתחילה", "בגלל גדילת הלב", "היא אינה נמוכה יותר"], a: 0,
        e: "התימוס נודד לחזה ומושך איתו את יותרת התריס התחתונה, שעוברת את העליונה.", c: [{ s: "EMB", p: 374, q: "wing of the third pouch differentiates into the inferior parathyroid gland" }] },
      { sec: "בקרה מולקולרית ומומי אזור הלוע", q: "למה תינוקות עם מומי פנים מציצת העצבים סובלים לעיתים קרובות גם ממומי לב?", o: ["ציצת העצבים בונה גם את הכריות שמחלקות את מוצא הלב", "הלב נוצר מהקשת הראשונה", "בגלל מחסור בחמצן", "אין קשר"], a: 0,
        e: "תאי הציצה תורמים לכריות שמחלקות את מוצא הלב לעורק הריאה ולאבי העורקים.", c: [{ s: "EMB", p: 380, q: "conotruncal endocardial cushions" }] },
      { sec: "בקרה מולקולרית ומומי אזור הלוע", q: "איפה נמצאת לרוב ציסטה צווארית צדית?", o: ["מתחת לזווית הלסת, לפני השריר הסטרנוקלידומסטואידי", "בקו האמצע מתחת לעצם הלשון", "מעל עצם הבריח בגב", "בבסיס הלשון"], a: 0,
        e: "היא שריד של הסינוס הצווארי. ציסטה בקו האמצע היא ציסטה של צינור התריס־לשון.", c: [{ s: "EMB", p: 378, q: "occur when the second pharyngeal arch fails to grow" }] },
      { sec: "בקרה מולקולרית ומומי אזור הלוע", q: "איזה חסר כרומוזומלי גורם ל־DiGeorge?", o: ["22q11", "5p", "21 נוסף", "X חסר"], a: 0,
        e: "חסר בזרוע הארוכה של כרומוזום 22: מומי לב, פנים חריגות, תימוס קטן, חך שסוע וחוסר סידן.", c: [{ s: "EMB", p: 380, q: "DiGeorge anomaly occurs in approximately 1 in 2000 to 3000 births" }] }
    ]
  },
  {
    id: "tongue", unit: 1, src: "EMB", draft: 1, title: "הלשון ובלוטת התריס", pages: "EMB 382–386",
    concept: {
      what: "הלשון נבנית מבליטות של כמה קשתות לוע, ולכן כל חלק שלה מעוצבב בעצב אחר. בלוטת התריס מתחילה ברצפת הלוע, בבסיס הלשון, ויורדת בצוואר עד לפני קנה הנשימה.",
      why: "לשון קשורה (ankyloglossia) משפיעה על היילוד. ציסטה בקו האמצע של הצוואר ורקמת תריס בבסיס הלשון הם שרידים של מסלול הירידה של בלוטת התריס.",
      c: [{ s: "EMB", p: 382, q: "The tongue appears in embryos of approximately 4 weeks" }, { s: "EMB", p: 384, q: "A thyroglossal cyst may lie at any point along the migratory pathway" }]
    },
    lesson: [
      { h: "התפתחות הלשון ועצבוביה", fig: "tongue", covers: ["Tongue", "Tongue-Tie"], pts: [
        { t: "הלשון מופיעה בעובר בן 4 שבועות בערך: שתי בליטות לשון צדיות ובליטה אמצעית (tuberculum impar), שלושתן מהקשת הראשונה. בליטה אמצעית שנייה (copula) נוצרת מהקשתות השנייה, השלישית וחלק מהרביעית, ובליטה שלישית מהחלק האחורי של הקשת הרביעית מסמנת את המכסה (epiglottis).", c: [{ s: "EMB", p: 382, q: "The tongue appears in embryos of approximately 4 weeks" }, { s: "EMB", p: 383, fig: "15.17" }] },
        { t: "הבליטות הצדיות גדלות, מכסות את הבליטה האמצעית ומתאחות לגוף הלשון: שני השלישים הקדמיים. הרירית מהקשת הראשונה, ולכן התחושה בענף הלסת התחתונה של העצב התלת־ראשי. חריץ בצורת V (terminal sulcus) מפריד בין הגוף לשליש האחורי.", c: [{ s: "EMB", p: 382, q: "As the lateral lingual swellings increase in size" }] },
        { t: "שורש הלשון (השליש האחורי) מהקשתות השנייה, השלישית וחלק מהרביעית. התחושה בו מהעצב הלשוני־לועי, סימן שרקמת הקשת השלישית גדלה מעל השנייה. המכסה והחלק האחורי ביותר מעוצבבים בעצב הגרוני העליון (הקשת הרביעית).", c: [{ s: "EMB", p: 382, q: "The posterior part, or root, of the tongue originates from the second" }, { s: "EMB", p: 382, q: "The epiglottis and the extreme posterior part of the tongue are innervated" }] },
        { t: "רוב שרירי הלשון באים ממיובלסטים מהסומיטים העורפיים, ולכן הם מעוצבבים בעצב תת־הלשוני (hypoglossal). טעם: בשני השלישים הקדמיים מענף chorda tympani של עצב הפנים, ובשליש האחורי מהעצב הלשוני־לועי.", c: [{ s: "EMB", p: 382, q: "derived from myoblasts originating in occipital somites" }, { s: "EMB", p: 383, q: "to the anterior two thirds of the tongue is provided by the chorda tympani" }] },
        { t: "לשון קשורה (ankyloglossia, tongue-tie): הלשון לא משתחררת מרצפת הפה. בדרך כלל תאים רבים מתנוונים, ורק הפרנולום (frenulum) מחבר את הלשון לרצפה. בצורה השכיחה הפרנולום מגיע עד קצה הלשון.", c: [{ s: "EMB", p: 383, q: "In ankyloglossia (tongue" }] }
      ] },
      { h: "בלוטת התריס ושרידי ירידתה", fig: "thyroid", covers: ["Thyroid Gland", "Thyroglossal Duct and Thyroid Abnormalities"], pts: [
        { t: "בלוטת התריס מתחילה כשגשוג אפיתל ברצפת הלוע, בין הבליטה האמצעית ל־copula, בנקודה שבהמשך מסומנת כגומה העיוורת (foramen cecum). היא יורדת לפני המעי הלועי כשק דו־אונתי, ונשארת מחוברת ללשון בצינור צר, צינור התריס־לשון (thyroglossal duct), שנעלם בהמשך.", c: [{ s: "EMB", p: 384, q: "The thyroid gland appears as an epithelial proliferation in the" }, { s: "EMB", p: 384, q: "canal, the thyroglossal duct" }, { s: "EMB", p: 384, fig: "15.18" }] },
        { t: "הבלוטה יורדת לפני עצם הלשון וסחוסי הגרון ומגיעה למקומה לפני קנה הנשימה בשבוע השביעי, עם מצר (isthmus) ושתי אונות. בסוף החודש השלישי בערך היא מתחילה לפעול, והזקיקים הראשונים עם קולואיד נראים.", c: [{ s: "EMB", p: 384, q: "bone and the laryngeal cartilages. It reaches its" }, { s: "EMB", p: 384, q: "The thyroid begins to function at approximately" }] },
        { t: "תאי הזקיקים מייצרים את הקולואיד, מקור התירוקסין (T4) והטרייודותירונין (T3). תאי C, מהגוף האולטימוברנכיאלי, מייצרים קלציטונין.", c: [{ s: "EMB", p: 384, q: "thyroxine and triiodothyronine" }] },
        { t: "ציסטה של צינור התריס־לשון (thyroglossal cyst): בכל נקודה לאורך מסלול הירידה, אבל תמיד בקו האמצע של הצוואר או קרוב אליו. בערך 50% קרוב לגוף עצם הלשון או ממש מתחתיו; גם בבסיס הלשון או ליד סחוס התריס. לפעמים מחוברת החוצה בפיסטולה, לרוב אחרי שהציסטה נקרעה.", c: [{ s: "EMB", p: 384, q: "A thyroglossal cyst may lie at any point along the migratory pathway" }, { s: "EMB", p: 384, q: "50% of these cysts are close to or just inferior to the body of the hyoid" }, { s: "EMB", p: 385, fig: "15.19" }] },
        { t: "רקמת תריס חריגה (aberrant thyroid tissue) יכולה להימצא בכל מקום לאורך מסלול הירידה, לרוב בבסיס הלשון מאחורי הגומה העיוורת, ונתונה לאותן מחלות כמו בלוטת התריס.", c: [{ s: "EMB", p: 386, q: "Aberrant thyroid tissue may be found anywhere along the path" }] }
      ] }
    ],
    quiz: [
      { sec: "התפתחות הלשון ועצבוביה", q: "איזה עצב נותן תחושה כללית לשני השלישים הקדמיים של הלשון?", o: ["ענף הלסת התחתונה של העצב התלת־ראשי", "העצב הלשוני־לועי", "העצב תת־הלשוני", "עצב התועה"], a: 0,
        e: "גוף הלשון מהקשת הראשונה, ולכן התחושה מהעצב התלת־ראשי. הטעם שם מ־chorda tympani.", c: [{ s: "EMB", p: 382, q: "As the lateral lingual swellings increase in size" }] },
      { sec: "התפתחות הלשון ועצבוביה", q: "למה שרירי הלשון מעוצבבים בעצב תת־הלשוני?", o: ["רובם באים ממיובלסטים של הסומיטים העורפיים", "הם מהקשת הראשונה", "הם מהקשת השנייה", "הם נוצרים מאקטודרם"], a: 0,
        e: "השרירים נודדים מהסומיטים העורפיים ומביאים את העצב שלהם.", c: [{ s: "EMB", p: 382, q: "derived from myoblasts originating in occipital somites" }] },
      { sec: "בלוטת התריס ושרידי ירידתה", q: "מאיפה מתחילה בלוטת התריס?", o: ["רצפת הלוע, בנקודה שמסומנת אחר כך כגומה העיוורת", "כיס הלוע השלישי", "קנה הנשימה", "הסדק הראשון"], a: 0,
        e: "היא יורדת מבסיס הלשון לפני הלוע, עצם הלשון וסחוסי הגרון.", c: [{ s: "EMB", p: 384, q: "The thyroid gland appears as an epithelial proliferation in the" }] },
      { sec: "בלוטת התריס ושרידי ירידתה", q: "ילד עם נפיחות בקו האמצע מתחת לקשת עצם הלשון. מה החשד?", o: ["ציסטה של צינור התריס־לשון", "ציסטה צווארית צדית", "תימוס בצוואר", "בלוטת לימפה"], a: 0,
        e: "ציסטה זו תמיד בקו האמצע או קרוב אליו; כמחציתן ליד גוף עצם הלשון.", c: [{ s: "EMB", p: 384, q: "A thyroglossal cyst may lie at any point along the migratory pathway" }] },
      { sec: "בלוטת התריס ושרידי ירידתה", q: "מתי בלוטת התריס מתחילה לפעול?", o: ["בסוף החודש השלישי בערך", "בשבוע הרביעי", "בשבוע 30", "רק אחרי הלידה"], a: 0,
        e: "בסוף החודש השלישי נראים הזקיקים הראשונים עם קולואיד.", c: [{ s: "EMB", p: 384, q: "The thyroid begins to function at approximately" }] }
    ]
  },
  {
    id: "face", unit: 1, src: "EMB", draft: 1, title: "הפנים, החך והשיניים", pages: "EMB 386–400",
    concept: {
      what: "הפנים נבנות מבליטות שמופיעות מסוף השבוע הרביעי ומתאחות: בליטת המצח־אף, שתי בליטות לסת עליונה ושתי בליטות לסת תחתונה, ואחר כך בליטות האף. החך נסגר מאיחוי מדפי החך בשבוע השביעי והלאה.",
      why: "שפה שסועה וחך שסוע הם ממומי הלידה השכיחים, והמיילדת פוגשת אותם בחדר הלידה. הפרק מסביר איפה כל שסע נוצר, מה הסיכון לחזרה במשפחה ואילו תרופות מעלות את הסיכון.",
      c: [{ s: "EMB", p: 386, q: "At the end of the fourth week, facial prominences" }, { s: "EMB", p: 390, q: "Cleft lip and cleft palate are common defects" }]
    },
    lesson: [
      { h: "בליטות הפנים, השפה העליונה והאף", fig: "faceprom", covers: ["Face", "Intermaxillary Segment", "Structures Contributing to Formation of the Face"], pts: [
        { t: "בסוף השבוע הרביעי מופיעות בליטות הפנים, בעיקר ממזנכים של ציצת העצבים ומזוג קשתות הלוע הראשון: בליטות הלסת העליונה בצדי פתח הפה, בליטות הלסת התחתונה מתחתיו, ובליטת המצח־אף (frontonasal prominence) מעליו.", c: [{ s: "EMB", p: 386, q: "At the end of the fourth week, facial prominences" }, { s: "EMB", p: 387, fig: "15.21" }] },
        { t: "משני צדי בליטת המצח־אף נוצרות פלקודות האף (nasal placodes). בשבוע החמישי הן שוקעות לגומות האף, וסביבן נוצרות בליטות האף הצדיות (lateral) והאמצעיות (medial).", c: [{ s: "EMB", p: 386, q: "the nasal placodes invaginate to form nasal pits" }, { s: "EMB", p: 388, fig: "15.22" }] },
        { t: "בשבועיים הבאים בליטות הלסת העליונה גדלות פנימה, דוחפות את בליטות האף האמצעיות לקו האמצע ומתאחות איתן. השפה העליונה נוצרת משתי בליטות האף האמצעיות ומשתי בליטות הלסת העליונה; בליטות האף הצדיות אינן משתתפות. השפה התחתונה והלסת התחתונה מבליטות הלסת התחתונה שמתאחות בקו האמצע.", c: [{ s: "EMB", p: 386, q: "Hence, the upper lip is formed by the two medial nasal" }, { s: "EMB", p: 389, fig: "15.23" }] },
        { t: "בין בליטת הלסת העליונה לבליטת האף הצדית יש חריץ (nasolacrimal groove). מהאקטודרם בקרקעיתו נוצר חבל שהופך לצינור הדמעות־אף (nasolacrimal duct), מהזווית הפנימית של העין לחלל האף; קצהו העליון מתרחב לשק הדמעות.", c: [{ s: "EMB", p: 386, q: "After canalization, the cord forms the nasolacrimal duct" }] },
        { t: "האף נבנה מחמש בליטות: בליטת המצח יוצרת את גשר האף, בליטות האף האמצעיות את הרכס והקצה, והצדיות את כנפי האף (alae).", c: [{ s: "EMB", p: 386, q: "prominence gives rise to the bridge" }, { s: "EMB", p: 389, tab: "15.2" }] },
        { t: "שתי בליטות האף האמצעיות מתאחות גם בעומק ויוצרות את המקטע הבין־לסתי (intermaxillary segment): חלק שפתי (הפילטרום, philtrum), חלק לסתי שנושא את ארבע החותכות, וחלק חיכי שיוצר את החך הראשוני המשולש (primary palate). המקטע ממשיך לחלק הקדמי של מחיצת האף.", c: [{ s: "EMB", p: 387, q: "maxillary segment. It is composed of (a) a labial component" }, { s: "EMB", p: 390, fig: "15.24" }] }
      ] },
      { h: "החך המשני ושסעים בפנים", covers: ["Secondary Palate", "Facial Clefts"], pts: [
        { t: "רוב החך הסופי נוצר משתי שלוחות של בליטות הלסת העליונה, מדפי החך (palatine shelves). הם מופיעים בשבוע השישי ופונים מטה משני צדי הלשון. בשבוע השביעי הם עולים למצב אופקי מעל הלשון ומתאחים: החך המשני (secondary palate).", c: [{ s: "EMB", p: 390, q: "shelves, appear in the sixth week of development" }, { s: "EMB", p: 392, fig: "15.26" }] },
        { t: "מלפנים המדפים מתאחים עם החך הראשוני, והנקב החותכני (incisive foramen) מסמן את הגבול ביניהם. באותו זמן מחיצת האף גדלה מטה ומתחברת לחך החדש.", c: [{ s: "EMB", p: 390, q: "incisive foramen is the midline landmark between the primary and secondary" }, { s: "EMB", p: 393, fig: "15.27" }] },
        { t: "הנקב החותכני מחלק את השסעים. שסעים לפניו (שפה שסועה צדית, לסת עליונה שסועה, שסע בין החך הראשוני למשני) נובעים מאיחוי חסר של בליטת הלסת העליונה עם בליטת האף האמצעית, בצד אחד או בשניים. שסעים מאחוריו (חך משני שסוע, ענבל שסוע) נובעים מאיחוי חסר של מדפי החך. קטגוריה שלישית: שילוב של שניהם.", c: [{ s: "EMB", p: 390, q: "The incisive foramen is considered the" }, { s: "EMB", p: 390, q: "palate results from a lack of fusion of the palatine shelves" }, { s: "EMB", p: 394, fig: "15.28" }] },
        { t: "חך שסוע יכול לנבוע ממדפים קטנים, מכשל בהרמתם, מעיכוב האיחוי עצמו, או מלשון שלא יורדת מביניהם בגלל לסת קטנה. החומרה משתנה: מפגם בקושי נראה בשפה ועד שסע לאף ולסת שנחצית בין החותכת הצדית לניב; ומשסע של כל החך המשני ועד שסע בענבל בלבד.", c: [{ s: "EMB", p: 390, q: "to smallness of the shelves, failure of the shelves to elevate" }, { s: "EMB", p: 391, q: "split between the lateral incisor and the canine tooth" }, { s: "EMB", p: 394, fig: "15.29" }] },
        { t: "שסע אלכסוני בפנים (oblique facial cleft): בליטת הלסת העליונה לא מתאחה עם בליטת האף הצדית, ובדרך כלל צינור הדמעות־אף נחשף. שפה שסועה אמצעית (median cleft lip) נדירה: שתי בליטות האף האמצעיות לא מתאחות. תינוקות עם שסעים בקו האמצע סובלים לעיתים קרובות ממוגבלות שכלית (בלשון הספר: mentally retarded) וממומי מוח, עד הולופרוזנצפליה; המום נוצר כבר בימים 19 עד 21.", c: [{ s: "EMB", p: 391, q: "Oblique facial clefts are produced by failure of the maxillary prominence" }, { s: "EMB", p: 391, q: "Median cleft lip, a rare abnormality" }, { s: "EMB", p: 392, q: "of the forebrain is being established" }] },
        { t: "שפה שסועה: רוב המקרים רב־גורמיים. בערך 1 ל־1000 לידות; 80% בבנים; עולה מעט עם גיל האם. להורים בריאים עם ילד אחד עם שפה שסועה: 4% לילד הבא; שני ילדים: 9%; הורה וילד עם שפה שסועה: 17%.", c: [{ s: "EMB", p: 392, q: "occurs more frequently in males (80%)" }, { s: "EMB", p: 392, q: "will be affected rises to 17%" }] },
        { t: "חך שסוע בלבד: 1 ל־2500 לידות; 67% בבנות; לא קשור לגיל האם. להורים בריאים עם ילד אחד: כ־2%; עם ילד וקרוב משפחה או הורה עם חך שסוע: 7% ו־15%. בבנות מדפי החך מתאחים כשבוע מאוחר יותר, וזה אולי מסביר את השכיחות. תרופות נגד פרכוסים (פנוברביטל, דיפנילהידנטואין) בהיריון מעלות את הסיכון.", c: [{ s: "EMB", p: 393, q: "(1/2500 births), occurs more often in females (67%)" }, { s: "EMB", p: 393, q: "the palatal shelves fuse approximately 1 week later than in males" }, { s: "EMB", p: 393, q: "diphenylhydantoin, given during pregnancy increase the risk of cleft palate" }] }
      ] },
      { h: "חלל האף והשיניים", fig: "teethtl", covers: ["Nasal Cavities", "Teeth", "Molecular Regulation of Tooth Development", "Tooth Abnormalities"], pts: [
        { t: "בשבוע השישי גומות האף מעמיקות. בהתחלה קרום (oronasal membrane) מפריד אותן מחלל הפה; כשהוא נקרע נוצרים פתחי האף האחוריים הקדומים (primitive choanae) מאחורי החך הראשוני. אחרי יצירת החך המשני, הפתחים הסופיים נמצאים במעבר בין חלל האף ללוע.", c: [{ s: "EMB", p: 395, q: "membrane separates the pits from the primitive oral cavity" }, { s: "EMB", p: 395, fig: "15.30" }] },
        { t: "הסינוסים שליד האף (paranasal sinuses) מתפתחים מדופן האף הצדית לעצמות הלסת העליונה, האתמואיד, המצח והספנואיד. הם מגיעים לגודל המרבי בגיל ההתבגרות ומעצבים את צורת הפנים.", c: [{ s: "EMB", p: 395, q: "Paranasal air sinuses develop as diverticula of the lateral nasal wall" }] },
        { t: "השיניים נוצרות מיחסי גומלין בין אפיתל הפה למזנכים מציצת העצבים. בשבוע השישי נוצר רכס השיניים (dental lamina), וממנו 10 ניצני שיניים בכל לסת. אחר כך שלב הכובע (cap stage) ושלב הפעמון (bell stage).", c: [{ s: "EMB", p: 396, q: "gives rise to a number of dental buds" }, { s: "EMB", p: 396, fig: "15.31" }] },
        { t: "תאי המזנכים הופכים לאודונטובלסטים (odontoblasts), שמייצרים דנטין (dentin) לאורך כל חיי השן; שאר התאים יוצרים את מוך השן. תאי האפיתל הפנימי הופכים לאמלובלסטים (ameloblasts), שמייצרים את האמייל (enamel), מהקצה לכיוון הצוואר.", c: [{ s: "EMB", p: 396, q: "into odontoblasts, which later" }, { s: "EMB", p: 397, q: "into ameloblasts (enamel formers)" }] },
        { t: "השורש נוצר כשהאפיתל חודר עמוק ויוצר נדן שורש. תאי מזנכים הופכים לצמנטובלסטים (cementoblasts), שמייצרים צמנט (cementum), ומחוץ לו נוצרת הרצועה הפריודונטלית שמחזיקה את השן ובולמת זעזועים.", c: [{ s: "EMB", p: 397, q: "a thin layer of specialized bone, the cementum" }, { s: "EMB", p: 397, fig: "15.32" }] },
        { t: "שיני החלב בוקעות 6 עד 24 חודשים אחרי הלידה. ניצני השיניים הקבועות נוצרים בחודש השלישי להתפתחות, רדומים עד גיל 6 בערך, ואז גדלים ודוחפים את שיני החלב.", c: [{ s: "EMB", p: 397, q: "deciduous or milk teeth occurs 6 to 24 months after birth" }, { s: "EMB", p: 397, q: "are formed during the third month of development" }] },
        { t: "בקרה: גני HOX במזנכים קובעים את סוג השן. עד שלב הניצן האפיתל מכוון, ואז המזנכים. קשר האמייל (enamel knot) הוא מרכז הבקרה של השן, בדומה לצומת בגסטרולציה; הוא מבטא FGF-4, SHH ו־BMP ונעלם בסוף שלב הכובע.", c: [{ s: "EMB", p: 398, q: "This organizer region is called the enamel knot" }] },
        { t: "שיני לידה (natal teeth): בקעו כבר בלידה, לרוב החותכות התחתונות, ולעיתים עם מעט אמייל. שיניים יכולות להיות חריגות במספר, בצורה ובגודל, להיצבע מחומרים כמו טטרציקלינים, או לחסור אמייל, לעיתים קרובות בגלל חוסר ויטמין D (רככת).", c: [{ s: "EMB", p: 399, q: "Natal teeth have erupted by the time of birth" }, { s: "EMB", p: 399, q: "such as tetracyclines" }] }
      ] },
      { h: "סיכום פרק 15 ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "בכל קשת לוע עורק, עצב גולגולת, שריר ושלד. הכיסים יוצרים, לפי הסדר: חלל התוף וחצוצרת השמע (1), רקמת שקד החיך (2), יותרת התריס התחתונה והתימוס (3), ויותרת התריס העליונה והגוף האולטימוברנכיאלי (4–5). מהסדקים נוצרת רק תעלת השמע החיצונית.", c: [{ s: "EMB", p: 399, q: "Pharyngeal (branchial) arches, consisting of bars of mesenchymal" }, { s: "EMB", p: 399, q: "Pharyngeal clefts give rise to only one structure" }] },
        { t: "השפה העליונה נוצרת מאיחוי שתי בליטות הלסת העליונה עם שתי בליטות האף האמצעיות. החך הקשה (המשני) והחך הרך נוצרים מאיחוי מדפי החך. שסעים נובעים מאיחוי חלקי, מתורשה ומתרופות (דיפנילהידנטואין).", c: [{ s: "EMB", p: 400, q: "Formation of the upper lip" }, { s: "EMB", p: 400, q: "(diphenylhydantoin)" }] },
        { t: "שאלות לתרגול מהספר: למה ציצת העצבים חשובה כל כך לפנים; ילד עם לסת קטנה מאוד, אוזניים זעירות ודלקות ריאה חוזרות; ילד עם שפה שסועה אמצעית; ונפיחות בקו האמצע מתחת לקשת עצם הלשון. התשובות אינן בעותק הספר; רמזים: עמודים 380–381, 391–392 ו־384.", c: [{ s: "EMB", p: 400, q: "You are called as a consultant for a child with a very small mandible" }] }
      ] }
    ],
    quiz: [
      { sec: "בליטות הפנים, השפה העליונה והאף", q: "מאילו בליטות נוצרת השפה העליונה?", o: ["שתי בליטות האף האמצעיות ושתי בליטות הלסת העליונה", "בליטות האף הצדיות", "בליטות הלסת התחתונה", "בליטת המצח־אף בלבד"], a: 0,
        e: "בליטות האף הצדיות אינן משתתפות ביצירת השפה העליונה.", c: [{ s: "EMB", p: 386, q: "Hence, the upper lip is formed by the two medial nasal" }] },
      { sec: "בליטות הפנים, השפה העליונה והאף", q: "מה נוצר מהמקטע הבין־לסתי?", o: ["הפילטרום, ארבע החותכות והחך הראשוני", "החך המשני", "הלחיים", "כנפי האף"], a: 0,
        e: "המקטע נוצר מאיחוי שתי בליטות האף האמצעיות בעומק.", c: [{ s: "EMB", p: 387, q: "maxillary segment. It is composed of (a) a labial component" }] },
      { sec: "החך המשני ושסעים בפנים", q: "מה מסמן את הגבול בין שסעים קדמיים לאחוריים?", o: ["הנקב החותכני", "הענבל", "הניב", "גומת השקד"], a: 0,
        e: "הנקב החותכני הוא הגבול בין החך הראשוני למשני.", c: [{ s: "EMB", p: 390, q: "The incisive foramen is considered the" }] },
      { sec: "החך המשני ושסעים בפנים", q: "להורים בריאים יש ילד אחד עם שפה שסועה. מה הסיכון לילד הבא לפי הספר?", o: ["4%", "17%", "50%", "0.1%"], a: 0,
        e: "4% אחרי ילד אחד; 9% אחרי שניים; 17% כשגם הורה וגם ילד פגועים.", c: [{ s: "EMB", p: 392, q: "will be affected rises to 17%" }] },
      { sec: "החך המשני ושסעים בפנים", q: "למה חך שסוע בלבד שכיח יותר בבנות?", o: ["מדפי החך בבנות מתאחים כשבוע מאוחר יותר", "בגלל הורמונים של האם", "בגלל גיל האם", "אין הבדל"], a: 0,
        e: "הספר מציע את האיחור באיחוי כהסבר אפשרי.", c: [{ s: "EMB", p: 393, q: "the palatal shelves fuse approximately 1 week later than in males" }] },
      { sec: "חלל האף והשיניים", q: "מתי נוצרים ניצני השיניים הקבועות?", o: ["בחודש השלישי להתפתחות", "בגיל 6", "בלידה", "בגיל שנה"], a: 0,
        e: "הם נוצרים בחודש השלישי ונשארים רדומים עד גיל 6 בערך.", c: [{ s: "EMB", p: 397, q: "are formed during the third month of development" }] },
      { sec: "חלל האף והשיניים", q: "אילו תאים מייצרים את האמייל?", o: ["אמלובלסטים מהאפיתל", "אודונטובלסטים", "צמנטובלסטים", "אוסטאוקלסטים"], a: 0,
        e: "האמייל מהאמלובלסטים; הדנטין מהאודונטובלסטים (ציצת העצבים).", c: [{ s: "EMB", p: 397, q: "into ameloblasts (enamel formers)" }] }
    ]
  },
  {
    id: "ear", unit: 1, src: "EMB", draft: 1, title: "האוזן", pages: "EMB 403–414",
    concept: {
      what: "האוזן היא יחידה אחת של שמיעה ושיווי משקל, אבל היא נוצרת משלושה חלקים שונים: האוזן הפנימית מפלקודה באקטודרם, האוזן התיכונה מכיס הלוע הראשון, והאוזן החיצונית מהסדק ומקשתות הלוע הראשונה והשנייה.",
      why: "מומי אפרכסת שכיחים ונראים בבדיקת היילוד. הספר מדגיש שהם רמז לבדוק את התינוק היטב למומים נוספים. אדמת בשבועות 7 עד 8 עלולה לפגוע באיבר השמיעה.",
      c: [{ s: "EMB", p: 403, q: "In the adult, the ear forms one anatomical unit" }, { s: "EMB", p: 411, q: "Thus, they serve as clues to" }]
    },
    lesson: [
      { h: "האוזן הפנימית: מפלקודה למבוך", fig: "earparts", covers: ["Ear", "Internal Ear", "SACCULE, COCHLEA, AND ORGAN OF CORTI", "UTRICLE AND SEMICIRCULAR CANALS"], pts: [
        { t: "בעובר בן 22 יום בערך מופיע עיבוי של האקטודרם בכל צד של המוח האחורי (rhombencephalon): פלקודת האוזן (otic placode). היא שוקעת במהירות ויוצרת את שלפוחית האוזן (otic vesicle, otocyst).", c: [{ s: "EMB", p: 403, q: "thickenings, the otic placodes, invaginate rapidly" }, { s: "EMB", p: 404, fig: "16.1" }] },
        { t: "השלפוחית מתחלקת לחלק בטני, שיוצר את השקיק (saccule) ואת צינור השבלול (cochlear duct), ולחלק גבי, שיוצר את האוטריקולוס (utricle), התעלות החצי־מעגליות (semicircular canals) וצינור האנדולימפה. יחד הם המבוך הקרומי (membranous labyrinth).", c: [{ s: "EMB", p: 403, q: "saccule and cochlear duct and (b) a dorsal component that forms" }, { s: "EMB", p: 406, fig: "16.3" }] },
        { t: "בשבוע השישי להתפתחות צינור השבלול יוצא מהשקיק וחודר בספירלה למזנכים. בסוף השבוע השמיני הוא משלים 2.5 סיבובים.", c: [{ s: "EMB", p: 404, q: "fashion until at the end of the eighth week it has completed 2.5 turns" }] },
        { t: "המזנכים סביב הצינור הופכים לסחוס. בשבוע העשירי נוצרים בסחוס חללים: שני חללי הפרילימפה (scala vestibuli ו־scala tympani). צינור השבלול נפרד מהם בקרום הווסטיבולרי ובקרום הבזילרי.", c: [{ s: "EMB", p: 404, q: "In the 10th week, this cartilaginous shell undergoes" }, { s: "EMB", p: 407, fig: "16.4" }] },
        { t: "תאי האפיתל של הצינור יוצרים שני רכסים. מהרכס החיצוני נוצרים שורה אחת של תאי שערה פנימיים ושלוש עד ארבע שורות של תאי שערה חיצוניים: תאי החישה של השמיעה. הם מכוסים בקרום הטקטוריאלי, ויחד הם איבר קורטי (organ of Corti). הדחפים עוברים לגנגליון הספירלי ולעצב הגולגולת השמיני.", c: [{ s: "EMB", p: 404, q: "of inner and three or four rows of outer hair cells" }, { s: "EMB", p: 404, q: "constitute the organ of Corti" }] },
        { t: "בשבוע השישי התעלות החצי־מעגליות מופיעות כבליטות שטוחות של האוטריקולוס. מרכזי הדפנות נצמדים ונעלמים, ונוצרות שלוש תעלות. קצה אחד של כל תעלה מתרחב לאמפולה; שני קצוות לא מורחבים מתאחים, ולכן רק חמש רגליות נכנסות לאוטריקולוס.", c: [{ s: "EMB", p: 405, q: "semicircular canals appear as" }, { s: "EMB", p: 405, q: "utricle, three with an ampulla and two without" }, { s: "EMB", p: 408, fig: "16.6" }] },
        { t: "באמפולות נוצרת הציצה (crista ampullaris), ובדפנות האוטריקולוס והשקיק כתמי החישה (maculae acusticae). שניהם חשים שינוי בתנוחת הגוף, והדחפים עוברים בסיבי שיווי המשקל של עצב הגולגולת השמיני.", c: [{ s: "EMB", p: 405, q: "Cells in the ampullae form a crest, the crista ampullaris" }, { s: "EMB", p: 406, q: "in sensory cells of the cristae and maculae as a result of a change in position" }] },
        { t: "קבוצת תאים מדופן השלפוחית, יחד עם תאים מציצת העצבים, יוצרת את הגנגליון הסטטו־אקוסטי (statoacoustic ganglion). הוא מתפצל לחלק שבלולי (לאיבר קורטי) ולחלק וסטיבולרי (לשקיק, לאוטריקולוס ולתעלות).", c: [{ s: "EMB", p: 406, q: "from its wall and forms the statoacoustic ganglion" }, { s: "EMB", p: 407, q: "splits into cochlear and vestibular portions" }] }
      ] },
      { h: "האוזן התיכונה", covers: ["Middle Ear", "TYMPANIC CAVITY AND AUDITORY TUBE", "OSSICLES"], pts: [
        { t: "חלל התוף (tympanic cavity) נוצר מהאנדודרם של כיס הלוע הראשון. הכיס מתרחב החוצה ונוגע ברצפת סדק הלוע הראשון. החלק הרחוק מתרחב לחלל התוף, והחלק הקרוב נשאר צר והופך לחצוצרת השמע (auditory tube, eustachian tube), שמחברת את חלל התוף ללוע האף.", c: [{ s: "EMB", p: 407, q: "The tympanic cavity, which originates in the endoderm, is derived from the" }, { s: "EMB", p: 407, q: "the auditory tube (eustachian tube" }, { s: "EMB", p: 410, fig: "16.7" }] },
        { t: "הפטיש (malleus) והסדן (incus) נוצרים מהסחוס של קשת הלוע הראשונה, והארכובה (stapes) מהשנייה. העצמות מופיעות במחצית הראשונה של התקופה העוברית אבל נשארות במזנכים עד החודש השמיני; אז הרקמה מסביב מתמוססת וחלל התוף גדל לפחות פי שניים.", c: [{ s: "EMB", p: 409, q: "The malleus and incus are derived from cartilage of the" }, { s: "EMB", p: 409, q: "mesenchyme until the eighth month" }, { s: "EMB", p: 411, fig: "16.9" }] },
        { t: "לכן שריר הפטיש (tensor tympani) מעוצבב בענף הלסת התחתונה של העצב התלת־ראשי, ושריר הארכובה (stapedius) בעצב הפנים, העצב של הקשת השנייה.", c: [{ s: "EMB", p: 409, q: "tensor tympani, is innervated by the mandibular branch of the trigeminal" }] },
        { t: "בסוף ההיריון חלל התוף מתרחב לאחור ויוצר את המערה (tympanic antrum). אחרי הלידה האפיתל חודר לעצם הזיז הפטמי (mastoid) ונוצרים תאי אוויר. התפשטות דלקת של האוזן התיכונה למערה ולתאי הזיז הפטמי היא סיבוך שכיח.", c: [{ s: "EMB", p: 409, q: "During late fetal life, the tympanic cavity expands dorsally" }, { s: "EMB", p: 409, q: "common complication of middle ear infections" }] }
      ] },
      { h: "האוזן החיצונית", covers: ["External Ear", "EXTERNAL AUDITORY MEATUS", "EARDRUM OR TYMPANIC MEMBRANE", "AURICLE"], pts: [
        { t: "תעלת השמע החיצונית (external auditory meatus) נוצרת מהחלק הגבי של סדק הלוע הראשון. בתחילת החודש השלישי תאי האפיתל בקרקעיתה יוצרים פקק מוצק (meatal plug). בחודש השביעי הפקק מתמוסס. לפעמים הפקק נשאר עד הלידה, והתוצאה חירשות מולדת.", c: [{ s: "EMB", p: 409, q: "The external auditory meatus develops from the dorsal portion of the" }, { s: "EMB", p: 409, q: "In the seventh month, this plug dissolves" }, { s: "EMB", p: 409, q: "Occasionally the meatal plug persists until birth" }] },
        { t: "עור התוף (eardrum) בנוי משלוש שכבות: אפיתל אקטודרמי בקרקעית התעלה, אפיתל אנדודרמי של חלל התוף, ושכבת ביניים של רקמת חיבור. רובו מחובר בחוזקה לידית הפטיש.", c: [{ s: "EMB", p: 409, q: "The eardrum is made up of (a) ectodermal epithelial lining" }] },
        { t: "האפרכסת (auricle) נוצרת משש בליטות מזנכים, שלוש בכל צד של הסדק הראשון, בקצוות הגביים של הקשתות הראשונה והשנייה (auricular hillocks). האיחוי שלהן מורכב, ולכן מומי אפרכסת שכיחים.", c: [{ s: "EMB", p: 410, q: "The auricle develops from six mesenchymal proliferations" }, { s: "EMB", p: 411, q: "As fusion of the auricular hillocks is complicated" }, { s: "EMB", p: 412, fig: "16.10" }] },
        { t: "בהתחלה האוזניים נמצאות בחלק התחתון של הצוואר. עם התפתחות הלסת התחתונה הן עולות לצד הראש, לגובה העיניים.", c: [{ s: "EMB", p: 411, q: "they ascend to the side of the head at the level of the eyes" }] }
      ] },
      { h: "חירשות מולדת ומומי האפרכסת", covers: ["Deafness and External Ear Abnormalities"], pts: [
        { t: "חירשות מולדת יכולה לנבוע מהתפתחות לא תקינה של המבוך הקרומי והגרמי, או ממומים בעצמות השמע ובעור התוף. במקרים הקיצוניים חסרים חלל התוף והתעלה החיצונית.", c: [{ s: "EMB", p: 411, q: "may be caused by abnormal development of the membranous and bony labyrinths" }] },
        { t: "רוב החירשות המולדת גנטית, אבל גם גורמי סביבה פוגעים. נגיף האדמת בשבוע השביעי או השמיני עלול לפגוע קשה באיבר קורטי. לפי הספר הוצע שגם פוליו, מחלה המוליטית של העובר (erythroblastosis fetalis), סוכרת, תת־פעילות של בלוטת התריס וטוקסופלסמה יכולים לגרום לחירשות מולדת.", c: [{ s: "EMB", p: 411, q: "Rubella virus, affecting the embryo in the seventh or eighth" }, { s: "EMB", p: 411, q: "poliomyelitis, erythroblastosis fetalis, diabetes" }] },
        { t: "מומי אוזן חיצונית שכיחים, קלים או קשים. הם חשובים בגלל הנזק הנפשי והרגשי שהם עלולים לגרום, ובעיקר כי הם קשורים לעיתים קרובות למומים אחרים: רמז לבדוק את התינוק היטב. לכל התסמונות הכרומוזומליות השכיחות ולרוב הנדירות יש מומי אוזן.", c: [{ s: "EMB", p: 411, q: "External ear defects are common" }, { s: "EMB", p: 411, q: "chromosomal syndromes and most of the less common ones have ear" }] },
        { t: "תוספות עור לפני האוזן (preauricular appendages) וגומות לפני האוזן (preauricular pits): גומות עשויות להעיד על התפתחות לא תקינה של הבליטות, ותוספות על בליטות נוספות. כמו מומי אוזן חיצונית אחרים, שתיהן קשורות למומים נוספים.", c: [{ s: "EMB", p: 413, q: "Preauricular appendages and pits" }, { s: "EMB", p: 413, fig: "16.11" }] }
      ] },
      { h: "סיכום פרק 16 ושאלה לתרגול", covers: ["Summary", "Problem to Solve"], pts: [
        { t: "האוזן הפנימית מגיעה משלפוחית האוזן, שמתנתקת מהאקטודרם בשבוע הרביעי. פרט לצינור השבלול (איבר קורטי), כל מבני המבוך הקרומי קשורים לשיווי משקל.", c: [{ s: "EMB", p: 413, q: "in the fourth week of development detaches from surface ectoderm" }, { s: "EMB", p: 413, q: "Except for the cochlear duct, which forms the organ of Corti" }] },
        { t: "האוזן התיכונה (חלל התוף וחצוצרת השמע) מכיס הלוע הראשון, עם אפיתל אנדודרמי. עצמות השמע מהקשתות הראשונה (פטיש וסדן) והשנייה (ארכובה). התעלה החיצונית מסדק הלוע הראשון, והאפרכסת משש בליטות.", c: [{ s: "EMB", p: 413, q: "The middle ear, consisting of the tympanic cavity and auditory tube" }, { s: "EMB", p: 414, q: "The auricle develops from six mesenchymal hillocks" }] },
        { t: "שאלה לתרגול מהספר: ליילוד אוזניים קטנות בשני הצדדים (microtia). האם לחשוש ממומים נוספים, ואיזו אוכלוסיית תאים אולי מעורבת? התשובה אינה בעותק הספר; רמזים: עמוד 411, ופרק 15 על ציצת העצבים.", c: [{ s: "EMB", p: 414, q: "A newborn has bilateral microtia" }] }
      ] }
    ],
    quiz: [
      { sec: "האוזן הפנימית: מפלקודה למבוך", q: "ממה נוצרת האוזן הפנימית?", o: ["מפלקודת האוזן באקטודרם, ליד המוח האחורי", "מכיס הלוע הראשון", "מסדק הלוע הראשון", "מקשת הלוע השנייה"], a: 0,
        e: "פלקודת האוזן שוקעת ויוצרת את שלפוחית האוזן, ממנה המבוך הקרומי.", c: [{ s: "EMB", p: 403, q: "thickenings, the otic placodes, invaginate rapidly" }] },
      { sec: "האוזן הפנימית: מפלקודה למבוך", q: "כמה סיבובים משלים צינור השבלול עד סוף השבוע השמיני?", o: ["2.5", "1", "4", "6"], a: 0,
        e: "צינור השבלול חודר בספירלה ומשלים 2.5 סיבובים.", c: [{ s: "EMB", p: 404, q: "fashion until at the end of the eighth week it has completed 2.5 turns" }] },
      { sec: "האוזן התיכונה", q: "מאיזו קשת לוע נוצרת הארכובה (stapes)?", o: ["השנייה", "הראשונה", "השלישית", "הרביעית"], a: 0,
        e: "פטיש וסדן מהקשת הראשונה; ארכובה מהשנייה. לכן שריר הארכובה מעוצבב בעצב הפנים.", c: [{ s: "EMB", p: 409, q: "The malleus and incus are derived from cartilage of the" }] },
      { sec: "האוזן התיכונה", q: "מה מקור חצוצרת השמע?", o: ["החלק הקרוב של כיס הלוע הראשון", "סדק הלוע הראשון", "קשת הלוע השנייה", "שלפוחית האוזן"], a: 0,
        e: "החלק הרחוק של הכיס הופך לחלל התוף, והקרוב נשאר צר כחצוצרה.", c: [{ s: "EMB", p: 407, q: "the auditory tube (eustachian tube" }] },
      { sec: "האוזן החיצונית", q: "מה עלול לקרות אם פקק התעלה החיצונית נשאר עד הלידה?", o: ["חירשות מולדת", "מום באפרכסת", "דלקת אוזן", "אין השפעה"], a: 0,
        e: "בדרך כלל הפקק מתמוסס בחודש השביעי.", c: [{ s: "EMB", p: 409, q: "Occasionally the meatal plug persists until birth" }] },
      { sec: "חירשות מולדת ומומי האפרכסת", q: "למה מום באפרכסת מחייב בדיקה זהירה של היילוד?", o: ["מומי אוזן חיצונית קשורים לעיתים קרובות למומים אחרים", "הם תמיד גורמים לחירשות", "הם מעידים על זיהום", "הם נעלמים מעצמם"], a: 0,
        e: "לפי הספר הם רמז לבדוק את התינוק היטב, ויש להם קשר לתסמונות כרומוזומליות.", c: [{ s: "EMB", p: 411, q: "Thus, they serve as clues to" }] }
    ]
  },
  {
    id: "eye", unit: 1, src: "EMB", draft: 1, title: "העין", pages: "EMB 415–426",
    concept: {
      what: "העין נוצרת משלושה מקורות: בליטה של המוח הקדמי (גביע העין, שיוצר את הרשתית), האקטודרם של פני השטח (העדשה ושכבת הקרנית החיצונית) והמזנכים שמסביב (הדמית, הלובן ורוב הקרנית).",
      why: "רוב מבני העין נוצרים בשבועות 4 עד 7 להתפתחות. אדמת (rubella) בשבועות האלה עלולה לגרום לקטרקט מולד, והסדק שלא נסגר בשבוע השביעי משאיר קולובומה שהמיילדת עשויה לראות בבדיקת היילוד.",
      c: [{ s: "EMB", p: 415, q: "The developing eye appears in the 22-day" }, { s: "EMB", p: 424, q: "In congenital cataracts the lens becomes opaque during intrauterine life" }]
    },
    lesson: [
      { h: "גביע העין ושלפוחית העדשה", fig: "eyetl", covers: ["Eye", "Optic Cup and Lens Vesicle"], pts: [
        { t: "העין מופיעה בעובר בן 22 יום כזוג חריצים רדודים בצדי המוח הקדמי. עם סגירת הצינור העצבי החריצים הופכים לבליטות של המוח הקדמי: שלפוחיות העין (optic vesicles).", c: [{ s: "EMB", p: 415, q: "The developing eye appears in the 22-day" }, { s: "EMB", p: 416, fig: "17.1" }] },
        { t: "שלפוחיות העין נוגעות באקטודרם של פני השטח ומשרות בו את השינויים שדרושים ליצירת העדשה. אחר כך השלפוחית שוקעת פנימה ויוצרת גביע בעל שתי דפנות: גביע העין (optic cup). בין שתי השכבות יש בהתחלה חלל, שנעלם זמן קצר אחר כך.", c: [{ s: "EMB", p: 415, q: "and induce changes in the ectoderm necessary for" }, { s: "EMB", p: 415, q: "optic cup (Figs. 17.1 and 17.2A)" }] },
        { t: "השקיעה כוללת גם חלק מהדופן התחתונה, ונוצר סדק הדמית (choroid fissure). דרכו עורק הזגוגית (hyaloid artery) מגיע לחלל הפנימי של העין. בשבוע השביעי שפתי הסדק מתאחות, ופי הגביע הופך לפתח עגול: האישון העתידי.", c: [{ s: "EMB", p: 415, q: "Invagination is not restricted to the central portion of the cup" }, { s: "EMB", p: 417, fig: "17.2" }] },
        { t: "תאי האקטודרם שנגעו בשלפוחית מתארכים ויוצרים את פלקודת העדשה (lens placode). היא שוקעת ויוצרת את שלפוחית העדשה (lens vesicle). בשבוע החמישי השלפוחית מתנתקת מהאקטודרם ויושבת בפי הגביע.", c: [{ s: "EMB", p: 415, q: "with the optic vesicle, begin to elongate and form the lens placode" }, { s: "EMB", p: 417, fig: "17.3" }] }
      ] },
      { h: "הרשתית, הקשתית והגוף הריסני", covers: ["Retina, Iris, and Ciliary Body"], pts: [
        { t: "השכבה החיצונית של הגביע, עם גרגירי פיגמנט קטנים, היא שכבת הפיגמנט של הרשתית (pigmented layer).", c: [{ s: "EMB", p: 416, q: "is known as the pigmented layer of the retina" }] },
        { t: "בשכבה הפנימית (העצבית), ארבע החמישיות האחוריות (pars optica retinae) יוצרות את קולטני האור, המוטות והמדוכים (rods and cones), ולידם שכבת תאי עצב ותאי תמיכה. הסיבים על פני השטח מתכנסים לגבעול העין, שהופך לעצב הראייה. לכן האור עובר דרך רוב שכבות הרשתית לפני שהוא מגיע לקולטנים.", c: [{ s: "EMB", p: 416, q: "and cones (Fig. 17.5)" }, { s: "EMB", p: 418, q: "Hence, light impulses pass through" }, { s: "EMB", p: 419, fig: "17.5" }] },
        { t: "החמישית הקדמית של השכבה הפנימית (pars ceca retinae) נשארת בעובי תא אחד. היא מתחלקת לחלק שיוצר את השכבה הפנימית של הקשתית ולחלק שמשתתף ביצירת הגוף הריסני (ciliary body).", c: [{ s: "EMB", p: 418, q: "the pars ceca retinae, remains one cell" }] },
        { t: "שרירי האישון, המכווץ והמרחיב (sphincter and dilator pupillae), נוצרים מהאקטודרם של גביע העין שמתחת למזנכים. במבוגר הקשתית בנויה משכבה חיצונית עם פיגמנט, שכבה פנימית בלי פיגמנט, ושכבת רקמת חיבור עשירה בכלי דם שבה שרירי האישון.", c: [{ s: "EMB", p: 418, q: "These muscles develop from the underlying ectoderm of the optic cup" }, { s: "EMB", p: 420, fig: "17.6" }] },
        { t: "מבחוץ לגוף הריסני נוצר מהמזנכים השריר הריסני (ciliary muscle); מבפנים רשת סיבים אלסטיים, הרצועה התומכת (zonula), מחברת אותו לעדשה. כיווץ השריר משנה את המתח ברצועה ושולט בקימור העדשה.", c: [{ s: "EMB", p: 418, q: "the ciliary muscle changes tension in the ligament" }, { s: "EMB", p: 420, fig: "17.7" }] }
      ] },
      { h: "העדשה, הדמית, הלובן, הקרנית והזגוגית", covers: ["Lens", "Choroid, Sclera, and Cornea", "Vitreous Body"], pts: [
        { t: "תאי הדופן האחורית של שלפוחית העדשה מתארכים קדימה וממלאים אותה בסיבים. בסוף השבוע השביעי סיבי העדשה הראשוניים מגיעים לדופן הקדמית. העדשה ממשיכה לגדול: סיבים משניים מתווספים כל הזמן למרכז.", c: [{ s: "EMB", p: 419, q: "By the end of the seventh week, these" }] },
        { t: "בסוף השבוע החמישי העין מוקפת במזנכים. השכבה הפנימית, בדומה לקרום הרך של המוח, הופכת לדמית (choroid), שכבה עשירה בכלי דם ופיגמנט. השכבה החיצונית, בדומה לקרום הקשה, הופכת ללובן (sclera), שממשיך לקרום הקשה סביב עצב הראייה.", c: [{ s: "EMB", p: 419, q: "the eye primordium is completely surrounded by" }, { s: "EMB", p: 421, q: "layer known as the choroid; the outer layer develops into the sclera" }] },
        { t: "מלפנים נוצר החדר הקדמי (anterior chamber) על ידי יצירת חללים במזנכים. הקרנית (cornea) בנויה משלוש שכבות: אפיתל מהאקטודרם של פני השטח, סטרומה שממשיכה ללובן, ואפיתל שגובל בחדר הקדמי.", c: [{ s: "EMB", p: 421, q: "Hence, the cornea is formed by (a) an epithelial layer" }] },
        { t: "הקרום שלפני העדשה (iridopupillary membrane) נעלם לגמרי, וכך נוצר מעבר בין החדר הקדמי לחדר האחורי.", c: [{ s: "EMB", p: 421, q: "The iridopupillary membrane in front of the lens disappears" }] },
        { t: "מזנכים נכנסים לגביע דרך סדק הדמית ויוצרים את כלי הזגוגית (hyaloid vessels), שמזינים את העדשה בהיריון, ורשת סיבים עדינה בין העדשה לרשתית. החללים ברשת מתמלאים בחומר שקוף דמוי ג׳לי: גוף הזגוגית (vitreous body). כלי הזגוגית נסגרים ונעלמים בתקופה העוברית ומשאירים את תעלת הזגוגית.", c: [{ s: "EMB", p: 421, q: "a delicate network of" }, { s: "EMB", p: 421, q: "leaving behind the hyaloid canal" }] }
      ] },
      { h: "עצב הראייה והבקרה המולקולרית", covers: ["Optic Nerve", "Molecular Regulation of Eye Development"], pts: [
        { t: "גביע העין מחובר למוח בגבעול העין (optic stalk). בשבוע השביעי סדק הדמית נסגר. מספר סיבי העצב גדל, הדפנות הפנימית והחיצונית של הגבעול מתאחות, והגבעול הופך לעצב הראייה (optic nerve).", c: [{ s: "EMB", p: 421, q: "The optic cup is connected to the brain by the optic stalk" }, { s: "EMB", p: 422, fig: "17.8" }] },
        { t: "במרכז עצב הראייה נשאר חלק מעורק הזגוגית, שנקרא מעכשיו העורק המרכזי של הרשתית (central artery of the retina). מבחוץ, המשך הדמית והלובן עוטפים את העצב כקרום רך־עכבישי וקרום קשה.", c: [{ s: "EMB", p: 421, q: "a portion of the hyaloid artery, later called the central artery of the retina" }] },
        { t: "PAX6 הוא הגן המרכזי של התפתחות העין. בהתחלה יש שדה עין אחד באמצע. SHH מהלוחית הקדם־מיתרית (prechordal plate) מפריד אותו לשניים: הוא מגביר את PAX2 במרכז (גבעולי העין) ומפחית את PAX6, שנשאר בגביע ובאקטודרם של העדשה.", c: [{ s: "EMB", p: 422, q: "is the key regulatory gene for eye development" }, { s: "EMB", p: 422, q: "The signal for separation of this" }] },
        { t: "FGF מהאקטודרם מכוון את השכבה העצבית של הרשתית, ו־TGF-β מהמזנכים את שכבת הפיגמנט. בלי פלקודת עדשה הגביע אינו נוצר. PAX6 פועל באקטודרם ומפעיל, עם גנים נוספים, את יצירת חלבוני העדשה.", c: [{ s: "EMB", p: 422, q: "of the neural (inner layer) retina, while transforming growth factor" }, { s: "EMB", p: 423, fig: "17.9" }, { s: "EMB", p: 424, q: "expression of PAX6, SOX2, and LMAF initiates expression of genes" }] }
      ] },
      { h: "מומי עין", covers: ["Eye Abnormalities"], pts: [
        { t: "קולובומה (coloboma): סדק הדמית לא נסגר בשבוע השביעי ונשאר סדק. בדרך כלל רק בקשתית, אבל הוא יכול להמשיך לגוף הריסני, לרשתית, לדמית ולעצב הראייה. מום עין שכיח, לרוב עם מומי עין נוספים. מוטציות ב־PAX2 קשורות לקולובומה של עצב הראייה ולתסמונת כליה־קולובומה.", c: [{ s: "EMB", p: 424, q: "Coloboma may occur if the choroid" }, { s: "EMB", p: 424, q: "Coloboma is a common eye abnormality" }, { s: "EMB", p: 424, fig: "17.11" }] },
        { t: "הקרום שלפני העדשה יכול להישאר במקום להיספג.", c: [{ s: "EMB", p: 424, q: "may persist instead of being" }] },
        { t: "קטרקט מולד (congenital cataract): העדשה נעשית עכורה בהיריון. לרוב גנטי, אבל ילדים רבים של אמהות שחלו באדמת (rubella) בשבועות הרביעי עד השביעי להיריון סובלים מקטרקט. הדבקה אחרי השבוע השביעי חוסכת את העדשה, אבל הילד עלול להיות חירש בגלל מומי השבלול. (הספר כותב \"weeks of pregnancy\" ואינו מציין איזה שעון.)", c: [{ s: "EMB", p: 424, q: "In congenital cataracts the lens becomes opaque during intrauterine life" }, { s: "EMB", p: 424, q: "seventh week of pregnancy, the lens escapes damage" }] },
        { t: "עורק הזגוגית יכול להישאר כחבל או כציסטה. בדרך כלל החלק הרחוק שלו מתנוון, והחלק הקרוב הופך לעורק המרכזי של הרשתית.", c: [{ s: "EMB", p: 424, q: "The hyaloid artery may persist to form a cord or cyst" }] },
        { t: "עין קטנה (microphthalmia): גלגל העין יכול להיות שני שליש מהנפח הרגיל; לרוב עם מומי עין נוספים, ולעיתים קרובות בעקבות זיהום בהיריון, כמו CMV או טוקסופלסמה. היעדר עין (anophthalmia) מלווה בדרך כלל במומי גולגולת קשים.", c: [{ s: "EMB", p: 424, q: "In microphthalmia the eye is too small" }, { s: "EMB", p: 425, q: "Anophthalmia is absence of the eye" }] },
        { t: "היעדר עדשה (aphakia) והיעדר קשתית (aniridia) נדירים, מהפרעה בהשראה וביצירת הרקמות. מוטציות ב־PAX6 גורמות להיעדר קשתית.", c: [{ s: "EMB", p: 425, q: "Congenital aphakia (absence of the lens) and aniridia" }, { s: "EMB", p: 425, q: "in PAX6 result in aniridia" }] },
        { t: "עין אחת (cyclopia) ואיחוי העיניים (synophthalmia): אובדן רקמת קו האמצע, כבר בימים 19 עד 21 או מאוחר יותר. תמיד עם מומי גולגולת כמו הולופרוזנצפליה. גורמים: אלכוהול, מוטציות ב־SHH והפרעות בחילוף החומרים של כולסטרול.", c: [{ s: "EMB", p: 425, q: "Cyclopia (single eye) and synophthalmia" }, { s: "EMB", p: 425, q: "the midline include alcohol, mutations in sonic hedgehog" }, { s: "EMB", p: 425, fig: "17.12" }] }
      ] },
      { h: "סיכום פרק 17 ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "העין מתחילה בסוף השבוע הרביעי כשלפוחיות משני צדי המוח הקדמי. הן משרות את העדשה. השלפוחית שוקעת ליצירת שכבות הרשתית, ופלקודת העדשה שוקעת ליצירת שלפוחית העדשה. דרך סדק הדמית נכנס עורק הזגוגית, ובו גם סיבי העצב יוצאים למוח.", c: [{ s: "EMB", p: 426, q: "The eyes begin to develop as a pair of outpocketings" }] },
        { t: "PAX6 פועל בשדה העין האחד; SHH מפריד אותו לשניים. יחסי גומלין בין האקטודרם, שלפוחית העין והמזנכים מכוונים את העדשה ואת הגביע.", c: [{ s: "EMB", p: 426, q: "the master gene for eye development" }] },
        { t: "שאלות לתרגול מהספר: יילוד עם היעדר עדשה חד־צדדי; אישה בשבוע 10 שאולי חלתה באדמת בשבועות 4 עד 8; ויילוד עם סדקים בחלק התחתון של שתי הקשתיות. התשובות אינן בעותק הספר; רמזים: עמודים 424–425.", c: [{ s: "EMB", p: 426, q: "A newborn has unilateral aphakia" }] }
      ] }
    ],
    quiz: [
      { sec: "גביע העין ושלפוחית העדשה", q: "מאיזה מבנה נוצרת הרשתית?", o: ["גביע העין, בליטה של המוח הקדמי", "האקטודרם של פני השטח", "המזנכים שסביב העין", "ציצת העצבים"], a: 0,
        e: "הרשתית נוצרת משתי שכבות הגביע, שהוא בליטה של המוח הקדמי. העדשה מהאקטודרם.", c: [{ s: "EMB", p: 415, q: "The developing eye appears in the 22-day" }] },
      { sec: "גביע העין ושלפוחית העדשה", q: "מתי נסגר סדק הדמית?", o: ["בשבוע השביעי", "בשבוע הרביעי", "בחודש השלישי", "בלידה"], a: 0,
        e: "בשבוע השביעי שפתי הסדק מתאחות; אם לא, נשארת קולובומה.", c: [{ s: "EMB", p: 424, q: "Coloboma may occur if the choroid" }] },
      { sec: "הרשתית, הקשתית והגוף הריסני", q: "מאיזו רקמה נוצרים שרירי האישון?", o: ["האקטודרם של גביע העין", "המזנכים", "האקטודרם של פני השטח", "שרירי הפנים"], a: 0,
        e: "שרירי האישון יוצאי דופן: שרירים מאקטודרם.", c: [{ s: "EMB", p: 418, q: "These muscles develop from the underlying ectoderm of the optic cup" }] },
      { sec: "העדשה, הדמית, הלובן, הקרנית והזגוגית", q: "איזו שכבה של הקרנית נוצרת מהאקטודרם של פני השטח?", o: ["האפיתל החיצוני", "הסטרומה", "האפיתל שגובל בחדר הקדמי", "כל השכבות"], a: 0,
        e: "האפיתל החיצוני מהאקטודרם; הסטרומה ממשיכה ללובן; השכבה הפנימית גובלת בחדר הקדמי.", c: [{ s: "EMB", p: 421, q: "Hence, the cornea is formed by (a) an epithelial layer" }] },
      { sec: "עצב הראייה והבקרה המולקולרית", q: "מה הופך עורק הזגוגית להיות?", o: ["העורק המרכזי של הרשתית", "עורק הדמית", "נעלם לגמרי", "עורק הקשתית"], a: 0,
        e: "החלק הקרוב נשאר במרכז עצב הראייה כעורק המרכזי של הרשתית.", c: [{ s: "EMB", p: 421, q: "a portion of the hyaloid artery, later called the central artery of the retina" }] },
      { sec: "מומי עין", q: "לפי הספר, אדמת בשבועות הרביעי עד השביעי להיריון קשורה בעיקר ל...", o: ["קטרקט מולד", "קולובומה", "היעדר קשתית", "עין אחת"], a: 0,
        e: "הדבקה אחרי השבוע השביעי חוסכת את העדשה אך עלולה לגרום לחירשות.", c: [{ s: "EMB", p: 424, q: "In congenital cataracts the lens becomes opaque during intrauterine life" }] },
      { sec: "מומי עין", q: "איזה גן קשור להיעדר קשתית (aniridia)?", o: ["PAX6", "PAX2", "SHH", "SOX2"], a: 0,
        e: "מוטציות ב־PAX6 גורמות להיעדר קשתית; PAX2 קשור לקולובומה.", c: [{ s: "EMB", p: 425, q: "in PAX6 result in aniridia" }] }
    ]
  },
  {
    id: "skin", unit: 1, src: "EMB", draft: 1, title: "העור, השיער ובלוטות החלב", pages: "EMB 427–432",
    concept: {
      what: "העור נוצר משני מקורות: האפידרמיס מהאקטודרם, והדרמיס מהמזודרם שמתחתיו. השיער, בלוטות החלב ובלוטות השומן נוצרים מגדילה של האפידרמיס פנימה.",
      why: "המיילדת רואה את התוצרים בלידה: ורניקס, לנוגו ופטמות נוספות לאורך קו החלב. הפרק מסביר מאיפה הם באים ולמה פטמה נוספת מופיעה דווקא בבית השחי או בבטן.",
      c: [{ s: "EMB", p: 427, q: "The skin has a dual origin" }, { s: "EMB", p: 432, q: "Accessory nipples may develop anywhere along the original mammary line" }]
    },
    lesson: [
      { h: "האפידרמיס, טביעות האצבע והמלנוציטים", fig: "epidermis", covers: ["Integumentary System", "Skin", "EPIDERMIS", "Fingerprints"], pts: [
        { t: "לעור מקור כפול: השכבה השטחית, האפידרמיס (epidermis), מהאקטודרם של פני השטח; השכבה העמוקה, הדרמיס (dermis), מהמזנכים שמתחתיו.", c: [{ s: "EMB", p: 427, q: "The skin has a dual origin" }] },
        { t: "בהתחלה העובר מכוסה בשכבה אחת של תאי אקטודרם. בתחילת החודש השני מעליה נוצרת שכבת תאים שטוחים, הפרידרם (periderm). חלוקת תאים בשכבת הבסיס יוצרת שכבת ביניים שלישית.", c: [{ s: "EMB", p: 427, q: "In the beginning of the second" }, { s: "EMB", p: 428, fig: "18.1" }] },
        { t: "בסוף החודש הרביעי לאפידרמיס יש ארבע שכבות: שכבת הבסיס (germinative layer), שמייצרת תאים חדשים; השכבה הקוצנית (spinous layer); השכבה הגרגירית (granular layer); והשכבה הקרנית (horny layer), של תאים מתים מלאים בקרטין.", c: [{ s: "EMB", p: 427, q: "the epidermis acquires its" }] },
        { t: "תאי הפרידרם נושרים בדרך כלל במחצית השנייה של ההיריון, ואפשר למצוא אותם במי השפיר.", c: [{ s: "EMB", p: 427, q: "periderm are usually cast off during the second part" }] },
        { t: "בשלושת החודשים הראשונים תאים מציצת העצבים (neural crest) נודדים לאפידרמיס ומייצרים מלנין. אחרי הלידה התאים האלה, המלנוציטים (melanocytes), נותנים לעור את צבעו.", c: [{ s: "EMB", p: 428, q: "the epidermis is invaded by cells" }] },
        { t: "שכבת הבסיס יוצרת רכסים ושקעים שנראים על פני העור כטביעת האצבע. דפוס הרכסים באצבעות, בכפות הידיים ובכפות הרגליים נקבע גנטית (dermatoglyphics), ובילדים עם מומים כרומוזומליים משתמשים בו לפעמים ככלי אבחון.", c: [{ s: "EMB", p: 427, q: "This layer later forms ridges and hollows" }, { s: "EMB", p: 428, q: "epidermal pattern on the hand" }] }
      ] },
      { h: "הדרמיס, הוורניקס ואיכתיוזיס", covers: ["DERMIS", "Keratinization of the skin"], pts: [
        { t: "הדרמיס נוצר ממזודרם הצד ומהדרמטומים של הסומיטים. בחודשים השלישי והרביעי נוצרות בו פטמות הדרמיס (dermal papillae), שבולטות לתוך האפידרמיס; ברובן נימה קטנה או קצה עצב תחושה. השכבה העמוקה של הדרמיס עשירה ברקמת שומן.", c: [{ s: "EMB", p: 428, q: "The dermis is derived from lateral plate mesoderm and the dermatomes" }, { s: "EMB", p: 428, q: "Most of these papillae contain a small" }] },
        { t: "בלידה העור מכוסה במשחה לבנבנה, הוורניקס (vernix caseosa): הפרשות של בלוטות השומן, תאי אפידרמיס מנוונים ושערות. הוורניקס מגן על העור מהשפעת ההשריה (maceration) של מי השפיר.", c: [{ s: "EMB", p: 428, q: "At birth, the skin is covered by a whitish paste, the vernix caseosa" }] },
        { t: "איכתיוזיס (ichthyosis) הוא התקרנות מוגברת של העור, בקבוצת מחלות תורשתיות, לרוב בתורשה אוטוזומלית רצסיבית ולפעמים בתאחיזה ל־X. במקרים קשים: עובר הרלקין (harlequin fetus), עם עיבוי עצום של שכבת הקרטין שנסדקת.", c: [{ s: "EMB", p: 429, q: "Ichthyosis, excessive keratinization of the skin" }, { s: "EMB", p: 429, fig: "18.2" }] }
      ] },
      { h: "שיער ובלוטות שומן", covers: ["Hair", "Abnormalities of Hair Distribution"], pts: [
        { t: "שערה מתחילה כגדילה מוצקה של האפידרמיס לתוך הדרמיס. בקצה נוצרת פטמת השערה (hair papilla), שמתמלאת במזודרם עם כלי דם וקצות עצבים. התאים במרכז הופכים לגבעול השערה, והתאים בהיקף לנדן האפיתל.", c: [{ s: "EMB", p: 429, q: "Hairs appear as solid epidermal proliferations penetrating the underlying" }, { s: "EMB", p: 430, fig: "18.3" }] },
        { t: "מהמזנכים מסביב נוצרים נדן הדרמיס ושריר חלק קטן, שריר זוקף השערה (arrector pili).", c: [{ s: "EMB", p: 430, q: "The muscle is the arrector pili muscle" }] },
        { t: "בסוף החודש השלישי השערות הראשונות מופיעות על פני העור, באזור הגבות והשפה העליונה. השיער הראשון, הלנוגו (lanugo), נושר בערך בזמן הלידה ומוחלף בשיער עבה יותר מזקיקים חדשים. לפי הסיכום, בשבוע 20 בערך העובר כולו מכוסה בלנוגו.", c: [{ s: "EMB", p: 430, q: "is shed at about the time of birth" }, { s: "EMB", p: 432, q: "By about 20 weeks, the fetus is covered by downy hair" }] },
        { t: "מדופן זקיק השערה יוצא ניצן קטן שיוצר את בלוטת השומן (sebaceous gland). תאי הבלוטה מתפרקים לחומר דמוי שומן שמופרש לזקיק ומשם לעור.", c: [{ s: "EMB", p: 430, q: "Cells from these buds form" }] },
        { t: "שעירות יתר (hypertrichosis) נובעת מעודף זקיקי שיער. היא יכולה להיות מקומית, בעיקר בגב התחתון מעל ספינה ביפידה סמויה (spina bifida occulta), או על כל הגוף. היעדר שיער מלידה (atrichia) מלווה בדרך כלל במומים של תוצרי אקטודרם אחרים, כמו שיניים וציפורניים.", c: [{ s: "EMB", p: 430, q: "Hypertrichosis (excessive hairiness)" }, { s: "EMB", p: 431, q: "Atrichia, the congenital absence of hair" }] }
      ] },
      { h: "בלוטות החלב ומומיהן", fig: "mammaryline", covers: ["Mammary Glands", "Mammary Gland Abnormalities"], pts: [
        { t: "הסימן הראשון לבלוטות החלב הוא עיבוי של האפידרמיס בצורת רצועה: קו החלב (mammary line). בעובר בן 7 שבועות הוא עובר בכל צד מבסיס היד עד אזור הרגל.", c: [{ s: "EMB", p: 431, q: "the mammary line or mammary ridge" }, { s: "EMB", p: 431, fig: "18.4" }] },
        { t: "רוב קו החלב נעלם זמן קצר אחרי שנוצר. חלק קטן בחזה נשאר וחודר למזנכים, ויוצר 16 עד 24 שלוחות שמהן יוצאים ניצנים מוצקים.", c: [{ s: "EMB", p: 431, q: "it forms 16 to 24 sprouts" }] },
        { t: "עד סוף ההיריון השלוחות מקבלות חלל והופכות לצינורות החלב (lactiferous ducts), והניצנים לצינורות קטנים ולנאדיות (alveoli). בהתחלה הצינורות נפתחים לגומה קטנה באפיתל; זמן קצר אחרי הלידה הגומה הופכת לפטמה, בזכות שגשוג של המזנכים שמתחתיה.", c: [{ s: "EMB", p: 431, q: "the epithelial sprouts are canalized" }, { s: "EMB", p: 431, q: "this pit is transformed into the nipple by proliferation" }] },
        { t: "פטמות נוספות (polythelia): שרידים של קו החלב שנשארו. הן יכולות להופיע בכל מקום לאורך הקו, ובדרך כלל בבית השחי. שד נוסף שלם (polymastia): שריד של קו החלב שהתפתח לשד מלא. לפי הסיכום, שני המצבים שכיחים יחסית.", c: [{ s: "EMB", p: 432, q: "Polythelia is a condition where accessory nipples have formed" }, { s: "EMB", p: 432, q: "Polymastia occurs when a remnant of the mammary line" }, { s: "EMB", p: 432, q: "are relatively common" }] },
        { t: "פטמה שקועה (inverted nipple): צינורות החלב נפתחים לגומה המקורית באפיתל, שלא התהפכה החוצה.", c: [{ s: "EMB", p: 432, q: "Inverted nipple is a condition in which the lactiferous ducts open" }] }
      ] },
      { h: "סיכום פרק 18 ושאלה לתרגול", covers: ["Summary", "Problem to Solve"], pts: [
        { t: "העור, השיער, הציפורניים והבלוטות נוצרים מהאקטודרם של פני השטח; המלנוציטים מציצת העצבים; הדרמיס ממזודרם הצד ומהדרמטומים. תאים חדשים נוצרים בשכבת הבסיס ונושרים מהשכבה הקרנית.", c: [{ s: "EMB", p: 432, q: "The skin and its associated structures, hair, nails, and glands" }] },
        { t: "בלוטות השומן, בלוטות הזיעה ובלוטות החלב נוצרות כולן מגדילה של האפידרמיס.", c: [{ s: "EMB", p: 432, q: "Sebaceous glands, sweat glands" }] },
        { t: "שאלה לתרגול מהספר: לאישה פטמות נוספות בבית השחי ובבטן משני הצדדים. מה הבסיס העוברי, ולמה דווקא במקומות האלה? התשובה אינה בעותק הספר; רמז: קו החלב בעמודים 431–432.", c: [{ s: "EMB", p: 432, q: "A woman appears to have accessory nipples in her axilla" }] }
      ] }
    ],
    quiz: [
      { sec: "האפידרמיס, טביעות האצבע והמלנוציטים", q: "מאיזו רקמה מגיעים המלנוציטים של העור?", o: ["מציצת העצבים", "מהמזודרם של הדרמיס", "משכבת הבסיס של האפידרמיס", "מהאנדודרם"], a: 0,
        e: "בשלושת החודשים הראשונים תאים מציצת העצבים נודדים לאפידרמיס ומייצרים מלנין.", c: [{ s: "EMB", p: 428, q: "the epidermis is invaded by cells" }] },
      { sec: "האפידרמיס, טביעות האצבע והמלנוציטים", q: "מתי לאפידרמיס יש ארבע שכבות?", o: ["בסוף החודש הרביעי", "בתחילת החודש השני", "בשבוע 20", "רק אחרי הלידה"], a: 0,
        e: "בתחילת החודש השני נוצר הפרידרם; בסוף החודש הרביעי ארבע השכבות הסופיות.", c: [{ s: "EMB", p: 427, q: "the epidermis acquires its" }] },
      { sec: "הדרמיס, הוורניקס ואיכתיוזיס", q: "ממה מורכב הוורניקס ומה תפקידו?", o: ["הפרשות בלוטות השומן, תאי אפידרמיס ושערות; מגן מפני השריה במי השפיר", "תאי דם; מגן מזיהום", "קרטין בלבד; מונע איבוד חום", "מי שפיר מיובשים"], a: 0,
        e: "הוורניקס מגן על העור מהשפעת ההשריה של מי השפיר.", c: [{ s: "EMB", p: 428, q: "At birth, the skin is covered by a whitish paste, the vernix caseosa" }] },
      { sec: "שיער ובלוטות שומן", q: "מה קורה ללנוגו?", o: ["נושר בערך בזמן הלידה ומוחלף בשיער עבה יותר", "נשאר לכל החיים", "הופך לגבות", "נושר בחודש השלישי"], a: 0,
        e: "הלנוגו נושר סביב הלידה, ושיער עבה יותר צומח מזקיקים חדשים.", c: [{ s: "EMB", p: 430, q: "is shed at about the time of birth" }] },
      { sec: "בלוטות החלב ומומיהן", q: "איפה מופיעות פטמות נוספות בדרך כלל?", o: ["בבית השחי", "בגב", "בירך הפנימית בלבד", "בצוואר"], a: 0,
        e: "הן יכולות להופיע בכל מקום לאורך קו החלב, ובדרך כלל בבית השחי.", c: [{ s: "EMB", p: 432, q: "Accessory nipples may develop anywhere along the original mammary line" }] },
      { sec: "בלוטות החלב ומומיהן", q: "מה גורם לפטמה שקועה?", o: ["צינורות החלב נפתחים לגומה המקורית שלא התהפכה החוצה", "היעדר צינורות חלב", "שריד של קו החלב", "עודף רקמת שומן"], a: 0,
        e: "בדרך כלל אחרי הלידה הגומה הופכת לפטמה; כשלא, הצינורות נפתחים לגומה.", c: [{ s: "EMB", p: 432, q: "Inverted nipple is a condition in which the lactiferous ducts open" }] },
      { sec: "בלוטות החלב ומומיהן", q: "כמה שלוחות נוצרות מהחלק של קו החלב שנשאר בחזה?", o: ["16 עד 24", "4 עד 6", "אחת", "50 עד 100"], a: 0,
        e: "16 עד 24 שלוחות, שהופכות לצינורות החלב.", c: [{ s: "EMB", p: 431, q: "it forms 16 to 24 sprouts" }] }
    ]
  },
  {
    id: "spinal", unit: 1, src: "EMB", draft: 1, title: "מערכת העצבים המרכזית: הצינור העצבי וחוט השדרה", pages: "EMB 433–448",
    concept: {
      what: "מערכת העצבים המרכזית מתחילה כלוחית עבה של אקטודרם, שמתקפלת לצינור. מהקצה הרחב נוצר המוח, ומהחלק הארוך חוט השדרה.",
      why: "מומי הצינור העצבי, כמו שדרה שסועה ואננצפליה, הם מהמומים החמורים והשכיחים. אפשר לאבחן אותם לפני הלידה ולמנוע את רובם בחומצה פולית: זה תפקיד ישיר של מיילדת בייעוץ לפני היריון ובמהלכו.",
      c: [{ s: "EMB", p: 433, q: "a slipper-shaped plate of thickened ectoderm" }, { s: "EMB", p: 447, q: "folic acid (folate) reduces the incidence of NTDs" }]
    },
    lesson: [
      { h: "מלוחית לצינור: הצינור העצבי ושלפוחיות המוח", fig: "vesicles", covers: ["Central Nervous System"], pts: [
        { t: "מערכת העצבים המרכזית (CNS, central nervous system) מופיעה בתחילת השבוע השלישי כלוחית אקטודרם מעובה בצורת נעל בית: לוחית העצבים (neural plate), מקדימה לקשר הקדמון.", c: [{ s: "EMB", p: 433, q: "a slipper-shaped plate of thickened ectoderm" }] },
        { t: "שולי הלוחית מתרוממים לקפלי העצבים (neural folds), מתקרבים זה לזה ומתאחים לצינור העצבי (neural tube). האיחוי מתחיל באזור הצוואר וממשיך לכיוון הראש ולכיוון הזנב.", c: [{ s: "EMB", p: 433, q: "Fusion begins in the cervical region" }, { s: "EMB", p: 434, fig: "19.1" }] },
        { t: "הקצוות הפתוחים הם הנקבוביות העצביות (neuropores), הקדמית והאחורית, והן פתוחות לחלל מי השפיר. הנקבובית הקדמית נסגרת בשלב 18 עד 20 סומיטים (יום 25 להתפתחות), והאחורית כיומיים אחר כך.", c: [{ s: "EMB", p: 433, q: "Final closure of the cranial neuropore occurs" }, { s: "EMB", p: 436, fig: "19.3" }] },
        { t: "בקצה הראשי יש שלוש הרחבות, שלפוחיות המוח הראשוניות: המוח הקדמי (prosencephalon), המוח התיכון (mesencephalon) והמוח האחורי (rhombencephalon). נוצרים גם שני כיפופים: כיפוף הצוואר וכיפוף הראש.", c: [{ s: "EMB", p: 433, q: "the primary brain vesicles" }] },
        { t: "בשבוע החמישי המוח הקדמי מתחלק לטלנצפלון (telencephalon), עם שתי ההמיספרות הראשוניות, ולדיאנצפלון (diencephalon), שממנו בולטות שלפוחיות העין. המוח האחורי מתחלק למטנצפלון (metencephalon), שיוצר את הגשר והמוחון, ולמיאלנצפלון (myelencephalon).", c: [{ s: "EMB", p: 434, q: "When the embryo is 5 weeks old, the prosencephalon consists of two parts" }, { s: "EMB", p: 437, fig: "19.5" }] },
        { t: "חלל חוט השדרה, התעלה המרכזית (central canal), ממשיך לחללי המוח: החדר הרביעי במוח האחורי, החדר השלישי בדיאנצפלון והחדרים הצדדיים בהמיספרות. במוח התיכון החלל צר: אמת המים של סילביוס (aqueduct of Sylvius). החדרים הצדדיים מחוברים לשלישי דרך נקבי מונרו (foramina of Monro).", c: [{ s: "EMB", p: 434, q: "The cavity of the rhombencephalon is the fourth ventricle" }, { s: "EMB", p: 434, q: "aqueduct of Sylvius" }] }
      ] },
      { h: "שכבות חוט השדרה והלוחות", covers: ["Spinal Cord", "NEUROEPITHELIAL, MANTLE, AND MARGINAL LAYERS", "BASAL, ALAR, ROOF, AND FLOOR PLATES"], pts: [
        { t: "דופן הצינור העצבי שזה עתה נסגר בנויה מתאי נוירואפיתל (neuroepithelial cells), שמתחלקים מהר. הם יוצרים את שכבת הנוירואפיתל.", c: [{ s: "EMB", p: 436, q: "The wall of a recently closed neural tube consists of neuroepithelial cells" }] },
        { t: "אחרי סגירת הצינור, תאי הנוירואפיתל יוצרים נוירובלסטים (neuroblasts), תאי עצב ראשוניים. הם יוצרים את שכבת המעטפת (mantle layer), שתהיה החומר האפור של חוט השדרה.", c: [{ s: "EMB", p: 436, q: "These are the primitive nerve cells, or neuroblasts" }, { s: "EMB", p: 436, q: "The mantle layer later forms the gray matter" }] },
        { t: "השכבה החיצונית, השכבה השולית (marginal layer), מכילה סיבי עצב. בגלל המיאלין היא נראית לבנה: החומר הלבן.", c: [{ s: "EMB", p: 436, q: "is called the white matter of the spinal cord" }] },
        { t: "בכל צד יש עיבוי קדמי ועיבוי אחורי. הלוחות הבסיסיים (basal plates) מקדימה הם אזורי התנועה (הקרניים הקדמיות); הלוחות הכנפיים (alar plates) מאחור הם אזורי התחושה. חריץ, הסולקוס לימיטנס (sulcus limitans), מפריד ביניהם.", c: [{ s: "EMB", p: 439, q: "The ventral thickenings, the basal plates" }, { s: "EMB", p: 440, fig: "19.8" }] },
        { t: "לוחית הגג ולוחית הרצפה (roof and floor plates) באמצע הגב והבטן אינן מכילות נוירובלסטים. הן משמשות מעבר לסיבים מצד לצד.", c: [{ s: "EMB", p: 439, q: "do not contain neuroblasts" }] },
        { t: "בין הקרניים נוצרת קרן ביניים (intermediate horn) עם תאי העצב של המערכת הסימפתטית. היא קיימת רק בגובה T1 עד T12 ובגובה המותני העליון (L2 או L3).", c: [{ s: "EMB", p: 440, q: "is present only at thoracic (T1–T12) and upper lumbar levels" }] }
      ] },
      { h: "תאי עצב, תאי גליה, ציצת העצבים ומיאלין", covers: ["HISTOLOGICAL DIFFERENTIATION", "Nerve Cells", "Glial Cells", "Neural Crest Cells", "Spinal Nerves", "Myelination"], pts: [
        { t: "נוירובלסטים נוצרים רק מחלוקת תאי נוירואפיתל. הם עוברים משלב עגול, לדו־קוטבי ולרב־קוטבי, עם אקסון ראשוני ודנדריטים ראשוניים. אחרי שנוצרו הם מאבדים את היכולת להתחלק.", c: [{ s: "EMB", p: 440, q: "arise exclusively by division of the neuroepithelial cells" }, { s: "EMB", p: 441, q: "Once neuroblasts form, they lose their ability to divide" }] },
        { t: "האקסונים מהלוח הבסיסי יוצאים בצד הקדמי של החוט: השורש הקדמי התנועתי (ventral motor root), שמוליך דחפים לשרירים.", c: [{ s: "EMB", p: 441, q: "Known collectively as the ventral motor root of the spinal nerve" }] },
        { t: "רוב תאי התמיכה, הגליובלסטים (gliablasts), נוצרים אחרי שייצור הנוירובלסטים נפסק. מהם אסטרוציטים, וכנראה גם אוליגודנדרוגליה (oligodendroglia), שיוצרת מיאלין בתוך חוט השדרה. המיקרוגליה (microglia), תאים בולעניים, מגיעה מהמזנכים במחצית השנייה של ההתפתחות. בסוף, תאי הנוירואפיתל הופכים לתאי אפנדימה שמצפים את התעלה המרכזית.", c: [{ s: "EMB", p: 442, q: "The majority of primitive supporting cells, the gliablasts" }, { s: "EMB", p: 442, q: "This highly phagocytic cell type is derived from mesenchyme" }, { s: "EMB", p: 442, fig: "19.11" }] },
        { t: "תאי ציצת העצבים (neural crest), ממקור אקטודרמי, נודדים הצידה ויוצרים את גנגליוני השורש האחורי. השלוחות המרכזיות שלהם הן השורש האחורי התחושתי, והשלוחות ההיקפיות מצטרפות לעצב השדרה. מהציצה נוצרים גם נוירובלסטים סימפתטיים, תאי שוואן (Schwann), תאי פיגמנט, אודונטובלסטים, קרומי המוח ומזנכים של קשתות הלוע.", c: [{ s: "EMB", p: 443, q: "give rise to sensory ganglia (dorsal root ganglia)" }, { s: "EMB", p: 443, q: "cells of the neural crest differentiate into sympathetic neuroblasts" }] },
        { t: "סיבי התנועה מופיעים בשבוע הרביעי. השורש הקדמי והאחורי מתחברים לעצב שדרה, שמתפצל מיד לענף אחורי (שרירי הגב, מפרקי החוליות ועור הגב) ולענף קדמי (הגפיים ודופן הגוף הקדמית, והמקלעות הגדולים).", c: [{ s: "EMB", p: 443, q: "Motor nerve fibers begin to appear in the fourth week" }, { s: "EMB", p: 443, q: "Almost immediately, spinal nerves divide into dorsal and ventral primary rami" }] },
        { t: "תאי שוואן, מציצת העצבים, יוצרים מיאלין סביב העצבים ההיקפיים. בחוט השדרה המיאלין נוצר מאוליגודנדרוגליה. היווצרות המיאלין מתחילה בחודש הרביעי; חלק מסיבי התנועה היורדים מהמוח מקבלים מיאלין רק בשנה הראשונה אחרי הלידה. מסלולים מקבלים מיאלין בערך כשהם מתחילים לתפקד.", c: [{ s: "EMB", p: 443, q: "Schwann cells myelinate the peripheral nerves" }, { s: "EMB", p: 443, q: "do not become myelinated until the first year of postnatal life" }, { s: "EMB", p: 444, fig: "19.12" }] }
      ] },
      { h: "מיקום חוט השדרה ובקרתו המולקולרית", fig: "cordlevel", covers: ["POSITIONAL CHANGES OF THE CORD", "Molecular Regulation of Spinal Cord Development"], pts: [
        { t: "בחודש השלישי חוט השדרה לאורך כל העובר. עמוד השדרה והדורה (dura) מתארכים מהר יותר, ולכן קצה החוט עולה. בלידה הוא בגובה החוליה המותנית השלישית (L3).", c: [{ s: "EMB", p: 444, q: "At birth, this end is at the level of the third lumbar vertebra" }, { s: "EMB", p: 445, fig: "19.13" }] },
        { t: "במבוגר החוט מסתיים בגובה L2 עד L3, ושק הדורה והחלל התת־עכבישי נמשכים עד S2. מתחת לקצה: חוט הקצה (filum terminale) וזנב הסוס (cauda equina). לכן בניקור מותני (lumbar puncture) מחדירים את המחט בגובה מותני נמוך, מתחת לקצה החוט.", c: [{ s: "EMB", p: 444, q: "In the adult, the spinal cord terminates at the level of L2 to L3" }, { s: "EMB", p: 444, q: "the needle is inserted at the lower lumbar level" }] },
        { t: "בקרה מולקולרית: SHH (sonic hedgehog) מהמיתר הופך את הצד הקדמי של הצינור ל\"בטני\" ומשרה את לוחית הרצפה ותאי התנועה בלוח הבסיסי. BMP4 ו־BMP7 מהאקטודרם שליד הלוחית שומרים על PAX3 ו־PAX7 בחצי האחורי, שם ייווצרו תאי התחושה. PAX3 ו־PAX7 נדרשים ליצירת ציצת העצבים.", c: [{ s: "EMB", p: 444, q: "Thus, SHH ventralizes the neural tube" }, { s: "EMB", p: 445, q: "These two genes are required for formation of neural crest cells" }, { s: "EMB", p: 446, fig: "19.14" }] }
      ] },
      { h: "מומי הצינור העצבי", fig: "ntd", covers: ["Neural Tube Defects"], pts: [
        { t: "רוב מומי חוט השדרה נובעים מסגירה לא תקינה של קפלי העצבים בשבועות השלישי והרביעי להתפתחות. מומי הצינור העצבי (NTDs, neural tube defects) יכולים לערב את קרומי המוח, החוליות, השרירים והעור.", c: [{ s: "EMB", p: 445, q: "Most defects of the spinal cord result from abnormal closure of the neural folds" }] },
        { t: "מומים חמורים מופיעים בכ־1 ל־1000 לידות. השכיחות משתנה בין אוכלוסיות, ועד 1 ל־100 באזורים כמו צפון סין.", c: [{ s: "EMB", p: 446, q: "occur in approximately 1 in 1000 births" }] },
        { t: "שדרה שסועה (spina bifida) היא שם כללי למומים באזור עמוד השדרה: פיצול קשתות החוליות, עם או בלי מעורבות של רקמת עצב.", c: [{ s: "EMB", p: 446, q: "Spina bifida is a general term for NTDs affecting the spinal region" }] },
        { t: "שדרה שסועה סמויה (spina bifida occulta): פגם בקשתות החוליות, מכוסה בעור, בדרך כלל בלי רקמת עצב. באזור L4 עד S1, ולרוב מסומן בכתם שיער. נמצא בכ־10% מאנשים בריאים.", c: [{ s: "EMB", p: 446, q: "Spina bifida occulta is a defect in the vertebral arches that is covered by skin" }, { s: "EMB", p: 446, q: "affects about 10% of otherwise normal people" }] },
        { t: "שדרה שסועה ציסטית (spina bifida cystica): רקמת עצב או קרומים בולטים דרך החוליות והעור בשק. רובם באזור המותני־עצה וגורמים לחסר נוירולוגי, אבל בדרך כלל לא למוגבלות שכלית. מנינגוצלה (meningocele): רק קרומים ונוזל. מנינגומיאלוצלה (meningomyelocele): גם רקמת עצב. רקיסכיזיס (rachischisis): הקפלים לא התרוממו כלל.", c: [{ s: "EMB", p: 446, q: "Spina bifida cystica is a severe NTD" }, { s: "EMB", p: 447, q: "spina bifida with meningomyelocele" }, { s: "EMB", p: 447, fig: "19.15" }] },
        { t: "כמעט בכל מקרה של שדרה שסועה ציסטית מתפתח הידרוצפלוס (hydrocephalus): החוט קשור לעמוד השדרה, וכשהעמוד מתארך הוא מושך את המוחון לתוך הנקב הגדול ועוצר את זרימת נוזל המוח והשדרה.", c: [{ s: "EMB", p: 447, q: "Hydrocephaly develops in virtually every case of spina bifida cystica" }] },
        { t: "אבחון לפני הלידה: אולטרסאונד ו־AFP (alpha-fetoprotein) בדם האם ובמי השפיר. לפי הספר, החוליה נראית עד שבוע 12 להיריון. הספר מתאר ניתוח ברחם בשבוע 28 בערך, עם תוצאות ראשוניות טובות (נתוני 2004).", c: [{ s: "EMB", p: 447, q: "Spina bifida cystica can be diagnosed prenatally by ultrasound" }, { s: "EMB", p: 447, q: "A new treatment for the defect is to perform surgery in utero" }] },
        { t: "גורמים: היפרתרמיה, חומצה ולפרואית (valproic acid), עודף ויטמין A ועוד טרטוגנים רבים. רוב המומים רב־גורמיים, והסיכון עולה משמעותית אחרי ילד פגוע אחד.", c: [{ s: "EMB", p: 447, q: "Hyperthermia, valproic acid, and hypervitaminosis A produce NTDs" }] },
        { t: "מניעה: חומצה פולית (folate) מפחיתה מומי צינור עצבי עד 70%, אם נוטלים 400 מיקרוגרם ביום מחודשיים לפני ההתעברות ולאורך כל ההיריון.", c: [{ s: "EMB", p: 447, q: "folic acid (folate) reduces the incidence of NTDs" }] }
      ] }
    ],
    quiz: [
      { sec: "מלוחית לצינור: הצינור העצבי ושלפוחיות המוח", q: "מתי נסגרת הנקבובית העצבית הקדמית?", o: ["ביום 25 להתפתחות (18 עד 20 סומיטים)", "ביום 14", "בשבוע השמיני", "בחודש הרביעי"], a: 0,
        e: "הנקבובית הקדמית נסגרת ביום 25, והאחורית כיומיים אחר כך.", c: [{ s: "EMB", p: 433, q: "Final closure of the cranial neuropore occurs" }] },
      { sec: "שכבות חוט השדרה והלוחות", q: "איזה לוח בחוט השדרה מכיל את תאי התנועה?", o: ["הלוח הבסיסי", "הלוח הכנפי", "לוחית הגג", "לוחית הרצפה"], a: 0,
        e: "הלוחות הבסיסיים מקדימה הם אזורי התנועה; הלוחות הכנפיים מאחור הם אזורי התחושה.", c: [{ s: "EMB", p: 439, q: "The ventral thickenings, the basal plates" }] },
      { sec: "תאי עצב, תאי גליה, ציצת העצבים ומיאלין", q: "מי יוצר מיאלין סביב עצבים היקפיים?", o: ["תאי שוואן", "אוליגודנדרוגליה", "מיקרוגליה", "תאי אפנדימה"], a: 0,
        e: "תאי שוואן, מציצת העצבים, יוצרים מיאלין בעצבים ההיקפיים. בחוט השדרה: אוליגודנדרוגליה.", c: [{ s: "EMB", p: 443, q: "Schwann cells myelinate the peripheral nerves" }] },
      { sec: "מיקום חוט השדרה ובקרתו המולקולרית", q: "באיזה גובה נמצא קצה חוט השדרה בלידה?", o: ["החוליה המותנית השלישית (L3)", "החוליה החזית הראשונה", "עצם העצה S2", "עצם הזנב"], a: 0,
        e: "בגלל שעמוד השדרה גדל מהר יותר, קצה החוט עולה. בלידה הוא ב־L3, ובמבוגר ב־L2 עד L3.", c: [{ s: "EMB", p: 444, q: "At birth, this end is at the level of the third lumbar vertebra" }] },
      { sec: "מומי הצינור העצבי", q: "לפי הספר, כמה חומצה פולית מומלץ ליטול, וממתי?", o: ["400 מיקרוגרם ביום, מחודשיים לפני ההתעברות ולאורך ההיריון", "4 מיקרוגרם ביום מהשבוע ה־20", "400 מיקרוגרם רק בשליש השלישי", "אין השפעה מוכחת"], a: 0,
        e: "400 מיקרוגרם ביום מחודשיים לפני ההתעברות מפחיתים מומי צינור עצבי עד 70%.", c: [{ s: "EMB", p: 447, q: "folic acid (folate) reduces the incidence of NTDs" }] },
      { sec: "מומי הצינור העצבי", q: "מה מאפיין שדרה שסועה סמויה?", o: ["פגם בקשתות החוליות מכוסה בעור, לרוב עם כתם שיער", "שק עם רקמת עצב חשופה", "היעדר כיפת הגולגולת", "הידרוצפלוס תמיד"], a: 0,
        e: "בשדרה שסועה סמויה הפגם מכוסה בעור ובדרך כלל אין מעורבות של רקמת עצב. נמצא בכ־10% מהאנשים.", c: [{ s: "EMB", p: 446, q: "Spina bifida occulta is a defect in the vertebral arches that is covered by skin" }] },
      { sec: "מומי הצינור העצבי", q: "למה כמעט כל מקרה של שדרה שסועה ציסטית מלווה בהידרוצפלוס?", o: ["החוט הקשור מושך את המוחון לנקב הגדול וחוסם את זרימת הנוזל", "עודף ייצור נוזל במקלעת", "זיהום", "היעדר החדר הרביעי"], a: 0,
        e: "עמוד השדרה מתארך, החוט הקשור מושך את המוחון לנקב הגדול, וזרימת נוזל המוח והשדרה נחסמת.", c: [{ s: "EMB", p: 447, q: "Hydrocephaly develops in virtually every case of spina bifida cystica" }] }
    ]
  },
  {
    id: "brain", unit: 1, src: "EMB", draft: 1, title: "התפתחות המוח", pages: "EMB 448–466",
    concept: {
      what: "שלוש שלפוחיות המוח הופכות לחמישה אזורים: המוח האחורי (גזע המוח התחתון, הגשר והמוחון), המוח התיכון, והמוח הקדמי (התלמוס, ההיפותלמוס, בלוטת יותרת המוח וההמיספרות).",
      why: "הבנת המבנה עוזרת להבין מומי מוח שמתגלים באולטרסאונד, ולמה ההמיספרות, הקמטים והמוחון ממשיכים להתפתח עד הלידה ואחריה.",
      c: [{ s: "EMB", p: 448, q: "Distinct basal and alar plates" }, { s: "EMB", p: 460, q: "During the final part of fetal life" }]
    },
    lesson: [
      { h: "המוח האחורי והמוחון", covers: ["Brain", "RHOMBENCEPHALON: HINDBRAIN", "Myelencephalon", "Metencephalon", "Cerebellum"], pts: [
        { t: "במוח האחורי ובמוח התיכון יש לוחות בסיסיים (תנועה) ולוחות כנפיים (תחושה), כמו בחוט השדרה. במוח הקדמי הלוחות הכנפיים מודגשים והבסיסיים נסוגים.", c: [{ s: "EMB", p: 448, q: "Distinct basal and alar plates" }] },
        { t: "המיאלנצפלון יוצר את המוח המוארך (medulla oblongata). הלוח הבסיסי שלו מכיל גרעיני תנועה, למשל של העצב ההיפוגלוסי (XII) לשרירי הלשון ושל עצבים IX, X ו־XI לשרירי קשתות הלוע. הלוח הכנפי מכיל גרעיני תחושה, למשל לטעם.", c: [{ s: "EMB", p: 448, q: "The myelencephalon is a brain vesicle that gives rise to the medulla oblongata" }, { s: "EMB", p: 449, q: "it includes neurons of the hypoglossal nerve" }, { s: "EMB", p: 450, fig: "19.18" }] },
        { t: "לוחית הגג של המיאלנצפלון היא שכבת אפנדימה מכוסה במזנכים עשירי כלי דם (הפיה, pia mater). יחד הן הטלה כורואידאה (tela choroidea), וממנה בולטת המקלעת הכורואידית (choroid plexus), שמייצרת את נוזל המוח והשדרה.", c: [{ s: "EMB", p: 451, q: "These tuftlike invaginations form the choroid plexus" }] },
        { t: "במטנצפלון נוצרים שני מבנים חדשים: המוחון (cerebellum), מרכז תיאום של יציבה ותנועה, והגשר (pons), מסלול הסיבים בין חוט השדרה לקליפת המוח ולקליפת המוחון. בלוח הבסיסי שלו גרעיני העצבים VI, V ו־VII.", c: [{ s: "EMB", p: 451, q: "a coordination center for posture and movement" }, { s: "EMB", p: 452, q: "Hence this portion of the metencephalon is known as the pons" }] },
        { t: "החלקים הצדדיים־אחוריים של הלוחות הכנפיים יוצרים את השפתיים הרומבואידיות (rhombic lips), שנדחסות ללוחית המוחון. בשבוע 12 רואים בה ורמיס (vermis) באמצע ושתי המיספרות.", c: [{ s: "EMB", p: 452, q: "In a 12-week embryo, this plate shows a small midline portion, the vermis" }, { s: "EMB", p: 451, fig: "19.20" }] },
        { t: "תאים מהנוירואפיתל נודדים לפני המוחון ויוצרים את השכבה הגרגירית החיצונית, שממשיכה להתחלק. בחודש השישי היא יוצרת תאים שנודדים פנימה אל תאי פורקינייה (Purkinje) והופכים לתאי גרגיר. קליפת המוחון מגיעה לגודלה הסופי אחרי הלידה; הגרעינים העמוקים מגיעים למקומם לפני הלידה.", c: [{ s: "EMB", p: 452, q: "In the sixth month of development, the external granular layer" }, { s: "EMB", p: 452, q: "reaches its definitive size after birth" }, { s: "EMB", p: 453, fig: "19.21" }] }
      ] },
      { h: "המוח התיכון", covers: ["MESENCEPHALON: MIDBRAIN"], pts: [
        { t: "בלוח הבסיסי של המוח התיכון גרעיני העצבים III ו־IV, לשרירי העין, וגרעין אדינגר־וסטפאל (Edinger-Westphal), לשריר מכווץ האישון.", c: [{ s: "EMB", p: 454, q: "which innervates the sphincter pupillary muscle" }, { s: "EMB", p: 454, fig: "19.23" }] },
        { t: "השכבה השולית של הלוח הבסיסי יוצרת את רגלי המוח (crus cerebri), מסלול הסיבים היורדים מקליפת המוח.", c: [{ s: "EMB", p: 454, q: "forms the crus cerebri" }] },
        { t: "הלוחות הכנפיים יוצרים גבעות קדמיות ואחוריות (colliculi). האחוריות: תחנות ממסר לרפלקסים של שמיעה. הקדמיות: מרכזי רפלקס של ראייה.", c: [{ s: "EMB", p: 454, q: "The posterior colliculi serve as synaptic relay stations for auditory reflexes" }] }
      ] },
      { h: "הדיאנצפלון ובלוטת יותרת המוח", fig: "pituitary", covers: ["PROSENCEPHALON: FOREBRAIN", "Diencephalon", "Hypophyseal Defects"], pts: [
        { t: "המוח הקדמי כולל את הטלנצפלון, שיוצר את ההמיספרות, ואת הדיאנצפלון, שיוצר את גביע העין וגבעולה, את בלוטת יותרת המוח, התלמוס, ההיפותלמוס והאפיפיזה.", c: [{ s: "EMB", p: 454, q: "which forms the optic cup and stalk, pituitary, thalamus, hypothalamus, and epiphysis" }] },
        { t: "לוחית הגג של הדיאנצפלון יוצרת את המקלעת הכורואידית של החדר השלישי. החלק האחורי שלה הופך לגוף האצטרובל (pineal body, epiphysis), שמתחיל לבלוט בשבוע השביעי. דרכו אור וחושך משפיעים על מקצבים הורמונליים והתנהגותיים.", c: [{ s: "EMB", p: 455, q: "The most caudal part of the roof plate develops into the pineal body" }, { s: "EMB", p: 455, q: "serves as a channel through which light and darkness affect" }] },
        { t: "חריץ ההיפותלמוס מחלק את הלוח הכנפי לתלמוס (thalamus) למעלה ולהיפותלמוס (hypothalamus) למטה. ההיפותלמוס מווסת תפקודים כמו שינה, עיכול, חום גוף והתנהגות רגשית.", c: [{ s: "EMB", p: 455, q: "divides the plate into a dorsal and a ventral region, the thalamus and hypothalamus" }, { s: "EMB", p: 455, q: "regulate the visceral functions, including sleep, digestion" }] },
        { t: "בלוטת יותרת המוח (hypophysis, pituitary gland) נוצרת משני מקורות שונים: כיס רטקה (Rathke's pouch), בליטה אקטודרמית מתקרת חלל הפה, והאינפונדיבולום (infundibulum), שלוחה כלפי מטה של הדיאנצפלון.", c: [{ s: "EMB", p: 455, q: "develops from two completely different parts" }, { s: "EMB", p: 457, fig: "19.26" }] },
        { t: "כיס רטקה מופיע בשבוע השלישי בערך, ועד סוף החודש השני מאבד את הקשר לחלל הפה. הדופן הקדמית שלו יוצרת את האונה הקדמית (adenohypophysis) ואת ה־pars tuberalis; הדופן האחורית את ה־pars intermedia. האינפונדיבולום יוצר את הגבעול ואת האונה האחורית (neurohypophysis), עם תאי גליה וסיבים מההיפותלמוס.", c: [{ s: "EMB", p: 456, q: "By the end of the second month it loses its connection with the oral cavity" }, { s: "EMB", p: 457, q: "The infundibulum gives rise to the stalk and the pars nervosa" }] },
        { t: "מומים: שארית של כיס רטקה בתקרת הלוע: יותרת מוח לועית (pharyngeal hypophysis). קרניופרינגיומה (craniopharyngioma) מתפתחת משאריות כיס רטקה, בדרך כלל מעל הסלה טורקיקה, ועלולה לגרום להידרוצפלוס ולהפרעה בתפקוד יותרת המוח (למשל סוכרת תפלה, עיכוב גדילה).", c: [{ s: "EMB", p: 458, q: "Craniopharyngiomas arise from remnants of Rathke's pouch" }] }
      ] },
      { h: "הטלנצפלון: ההמיספרות וקליפת המוח", covers: ["Telencephalon"], pts: [
        { t: "הטלנצפלון כולל שתי המיספרות ואת הלמינה טרמינליס (lamina terminalis) באמצע. ההמיספרות מופיעות בתחילת השבוע החמישי.", c: [{ s: "EMB", p: 458, q: "The cerebral hemispheres arise at the beginning of the fifth week" }] },
        { t: "באמצע החודש השני בסיס ההמיספרה גדל ובולט לחדר הצדדי: הגוף המפוספס (corpus striatum). סיבים מהקליפה ואליה עוברים דרכו ומחלקים אותו לגרעין הזנבי ולגרעין העדשתי. צרור הסיבים הוא הקופסית הפנימית (internal capsule).", c: [{ s: "EMB", p: 458, q: "is therefore known as the corpus striatum" }, { s: "EMB", p: 458, q: "The fiber bundle thus formed is known as the internal capsule" }] },
        { t: "במקום שבו דופן ההמיספרה מחוברת לגג הדיאנצפלון היא נשארת דקה ויוצרת מקלעת כורואידית. מעליה הדופן מתעבה להיפוקמפוס (hippocampus).", c: [{ s: "EMB", p: 458, q: "forming the hippocampus" }] },
        { t: "ההמיספרות גדלות קדימה, למעלה ולמטה ויוצרות את אונות המצח, הרקה והעורף. האזור ביניהן שוקע, האינסולה (insula), ובלידה כמעט מכוסה. בסוף ההיריון פני ההמיספרות גדלים מהר ונוצרים קפלים (gyri) וחריצים (sulci).", c: [{ s: "EMB", p: 459, q: "results in the formation of frontal, temporal, and occipital lobes" }, { s: "EMB", p: 460, q: "During the final part of fetal life" }, { s: "EMB", p: 460, fig: "19.28" }] },
        { t: "בקליפה החדשה (neopallium) נוירובלסטים נודדים בגלים אל מתחת לפיה. כל גל חדש עובר דרך השכבות הקודמות, ולכן התאים המוקדמים עמוקים והמאוחרים שטחיים. בלידה לקליפה מראה שכבתי.", c: [{ s: "EMB", p: 460, q: "Hence the early-formed neuroblasts obtain a deep position in the cortex" }] },
        { t: "מערכת הריח: יחסי גומלין בין תאי ציצת העצבים לאקטודרם יוצרים את הפלקודות של האף, ובין אותם תאים לרצפת הטלנצפלון את בולבוסי הריח. עד השבוע השביעי הקשרים ביניהם מבוססים.", c: [{ s: "EMB", p: 460, q: "By the seventh week, these contacts are well established" }] },
        { t: "קומיסורות (commissures) מחברות בין ההמיספרות, רובן דרך הלמינה טרמינליס: הקומיסורה הקדמית, קומיסורת ההיפוקמפוס, והחשובה ביותר, הגוף המיוזע (corpus callosum), שמופיע בשבוע העשירי. עוד שלוש: הקומיסורה האחורית, קומיסורת ההבנולה, ומצלבת הראייה (optic chiasma).", c: [{ s: "EMB", p: 461, q: "The most important commissure is the corpus callosum" }, { s: "EMB", p: 462, fig: "19.30" }] }
      ] },
      { h: "בקרה מולקולרית של התפתחות המוח", covers: ["Molecular Regulation of Brain Development"], pts: [
        { t: "המוח האחורי מחולק לשמונה מקטעים, רומבומרים (rhombomeres). גני HOX, שמתבטאים בדגמים חופפים, קובעים את זהות כל רומבומר.", c: [{ s: "EMB", p: 462, q: "The hindbrain has eight segments, the rhombomeres" }, { s: "EMB", p: 463, fig: "19.31" }] },
        { t: "חומצה רטינואית (retinoic acid) מווסתת את ביטוי HOX. עודף מזיז את הביטוי קדימה, ורומבומרים קדמיים מתמיינים כאחוריים. חסר גורם למוח אחורי קטן.", c: [{ s: "EMB", p: 463, q: "excess retinoic acid shifts HOX gene expression anteriorly" }] },
        { t: "במוח הקדמי והתיכון פועלים גנים אחרים: LIM1 ו־OTX2 מסמנים את האזורים, ואחר כך OTX1, EMX1 ו־EMX2.", c: [{ s: "EMB", p: 464, q: "LIM1, expressed in the prechordal plate, and OTX2" }] },
        { t: "שני מרכזי ארגון מפרישים FGF-8: הרכס העצבי הקדמי (ANR, anterior neural ridge), שמשרה BF1 לוויסות הטלנצפלון, והאיסתמוס (isthmus) בין המוח התיכון לאחורי, שמשרה EN1 ו־EN2 ו־WNT1 להתפתחות המוחון וגג המוח התיכון.", c: [{ s: "EMB", p: 464, q: "fibroblast growth factor-8 (FGF-8) is the key signaling molecule" }, { s: "EMB", p: 464, q: "EN2 is involved only in cerebellar development" }] },
        { t: "גם במוח SHH מכוון את הצד הבטני ומשרה NKX2.1 להתפתחות ההיפותלמוס. האות של SHH דורש קשירה של כולסטרול. BMP4 ו־BMP7 מכוונים את הצד הגבי.", c: [{ s: "EMB", p: 466, q: "its association with cholesterol assists in its distribution" }, { s: "EMB", p: 466, q: "Dorsal (lateral) patterning of the neural tube is controlled by" }] }
      ] }
    ],
    quiz: [
      { sec: "המוח האחורי והמוחון", q: "מה מייצר את נוזל המוח והשדרה?", o: ["המקלעת הכורואידית", "תאי פורקינייה", "גוף האצטרובל", "הגוף המפוספס"], a: 0,
        e: "המקלעת הכורואידית, שבולטת לחדרים מלוחית הגג, מייצרת את נוזל המוח והשדרה.", c: [{ s: "EMB", p: 451, q: "These tuftlike invaginations form the choroid plexus" }] },
      { sec: "המוח האחורי והמוחון", q: "מתי קליפת המוחון מגיעה לגודלה הסופי?", o: ["אחרי הלידה", "בשבוע 12", "בחודש השישי", "בשבוע 33"], a: 0,
        e: "השכבה הגרגירית החיצונית ממשיכה לייצר תאים, וקליפת המוחון מגיעה לגודלה הסופי אחרי הלידה.", c: [{ s: "EMB", p: 452, q: "reaches its definitive size after birth" }] },
      { sec: "הדיאנצפלון ובלוטת יותרת המוח", q: "מאילו שני מקורות נוצרת בלוטת יותרת המוח?", o: ["כיס רטקה מחלל הפה והאינפונדיבולום מהדיאנצפלון", "המוח התיכון והמוחון", "ציצת העצבים והמיתר", "הטלנצפלון והלוע"], a: 0,
        e: "כיס רטקה יוצר את האונה הקדמית; האינפונדיבולום את הגבעול והאונה האחורית.", c: [{ s: "EMB", p: 455, q: "develops from two completely different parts" }] },
      { sec: "הטלנצפלון: ההמיספרות וקליפת המוח", q: "מתי מופיע הגוף המיוזע?", o: ["בשבוע העשירי", "בשבוע הרביעי", "בחודש השביעי", "אחרי הלידה"], a: 0,
        e: "הגוף המיוזע, הקומיסורה החשובה ביותר, מופיע בשבוע העשירי.", c: [{ s: "EMB", p: 461, q: "The most important commissure is the corpus callosum" }] },
      { sec: "הטלנצפלון: ההמיספרות וקליפת המוח", q: "איפה נמצאים תאי הקליפה שנוצרו ראשונים?", o: ["בשכבות העמוקות", "בשכבה השטחית", "במוחון", "בחדרים"], a: 0,
        e: "כל גל של נוירובלסטים עובר דרך השכבות הקודמות, ולכן הראשונים נשארים עמוק.", c: [{ s: "EMB", p: 460, q: "Hence the early-formed neuroblasts obtain a deep position in the cortex" }] },
      { sec: "בקרה מולקולרית של התפתחות המוח", q: "מה קורה בעודף חומצה רטינואית?", o: ["ביטוי HOX זז קדימה, ורומבומרים קדמיים מתמיינים כאחוריים", "המוח האחורי קטן", "אין השפעה", "ההמיספרות גדלות"], a: 0,
        e: "עודף מזיז את הביטוי קדימה; חסר גורם למוח אחורי קטן.", c: [{ s: "EMB", p: 463, q: "excess retinoic acid shifts HOX gene expression anteriorly" }] }
    ]
  },
  {
    id: "cnsdef", unit: 1, src: "EMB", draft: 1, title: "מומי מוח, עצבי הגולגולת והמערכת האוטונומית", pages: "EMB 466–480",
    concept: {
      what: "מומים בגולגולת ובמוח: מאננצפליה והידרוצפלוס ועד מיקרוצפליה. אחר כך מקורם של עצבי הגולגולת, המערכת הסימפתטית והפאראסימפתטית, ובלוטת יותרת הכליה.",
      why: "חלק מהמומים מתגלים באולטרסאונד (למשל אננצפליה וריבוי מי שפיר, הידרוצפלוס), וחלקם קשורים לגורמים שמיילדת עוסקת בהם: חומצה פולית, אלכוהול, זיהומים וחום גבוה. מחלת הירשפרונג מתבטאת ביילוד.",
      c: [{ s: "EMB", p: 468, q: "the last 2 months of pregnancy are characterized by hydramnios" }, { s: "EMB", p: 471, q: "The leading cause of mental retardation is, however, maternal alcohol abuse" }]
    },
    lesson: [
      { h: "מומי מוח וגולגולת", fig: "cranialdef", covers: ["Cranial Defects"], pts: [
        { t: "הולופרוזנצפליה (HPE, holoprosencephaly): אובדן מבני קו האמצע גורם למומי מוח ופנים. במקרה החמור החדרים הצדדיים מתאחדים לשלפוחית אחת, העיניים מאוחות ויש חלל אף אחד. במקרה הקל ביותר הסימן היחיד עשוי להיות חותכת מרכזית אחת.", c: [{ s: "EMB", p: 466, q: "Holoprosencephaly (HPE) refers to a spectrum of abnormalities" }, { s: "EMB", p: 467, q: "the presence of a single central incisor" }, { s: "EMB", p: 467, fig: "19.35" }] },
        { t: "HPE מופיעה ב־1 ל־15,000 לידות חי, אבל ב־1 ל־250 הריונות שמסתיימים בהפלה מוקדמת. גורמים: מוטציות ב־SHH, תסמונת סמית־למלי־אופיץ (Smith-Lemli-Opitz) עקב פגם בייצור כולסטרול (5% מהילדים עם HPE), מוטציות נוספות, ושימוש לרעה באלכוהול, שהורג תאי קו אמצע בשלבים מוקדמים.", c: [{ s: "EMB", p: 467, q: "HPE occurs in 1 in 15,000 live births" }, { s: "EMB", p: 467, q: "Yet another cause of holoprosencephaly is alcohol abuse" }] },
        { t: "סכיזנצפליה (schizencephaly), הפרעה נדירה: סדקים גדולים בהמיספרות. חלק מהמקרים קשורים למוטציות ב־EMX2.", c: [{ s: "EMB", p: 468, q: "Schizencephaly is a rare disorder" }] },
        { t: "מנינגוצלה (meningocele), מנינגואנצפלוצלה ומנינגוהידרואנצפלוצלה נגרמות מפגם בהתגרמות עצמות הגולגולת, לרוב בעצם העורף. בפתח קטן בולטים רק הקרומים; בפתח גדול גם חלק מהמוח ואפילו מהחדר. שכיחות: 1 ל־2000 לידות.", c: [{ s: "EMB", p: 468, q: "are all caused by an ossification defect in the bones of the skull" }, { s: "EMB", p: 468, q: "These defects occur in 1/2000 births" }, { s: "EMB", p: 469, fig: "19.37" }] },
        { t: "באקסנצפליה (exencephaly) החלק הראשי של הצינור העצבי לא נסגר, כיפת הגולגולת לא נוצרת והמוח חשוף ומתנוון. זו אננצפליה (anencephaly), אף שגזע המוח נשאר. העובר אינו בולע, ולכן בחודשיים האחרונים יש ריבוי מי שפיר (hydramnios).", c: [{ s: "EMB", p: 468, q: "Exencephaly is characterized by failure of the cephalic part of the neural tube to close" }, { s: "EMB", p: 468, q: "the last 2 months of pregnancy are characterized by hydramnios" }, { s: "EMB", p: 470, fig: "19.38" }] },
        { t: "אננצפליה שכיחה (1 ל־1500), פי 4 יותר בבנות. כמו בשדרה שסועה, עד 70% מהמקרים ניתנים למניעה ב־400 מיקרוגרם חומצה פולית ביום לפני ההיריון ובמהלכו.", c: [{ s: "EMB", p: 468, q: "Anencephaly is a common abnormality (1/1500)" }] },
        { t: "הידרוצפלוס (hydrocephalus): הצטברות לא תקינה של נוזל המוח והשדרה בחדרים. ביילוד לרוב בגלל חסימה של אמת המים של סילביוס (aqueductal stenosis). הנוזל מצטבר בחדרים הצדדיים, ומכיוון שתפרי הגולגולת עוד לא התאחו, הראש מתרחב.", c: [{ s: "EMB", p: 468, q: "Hydrocephalus is characterized by an abnormal accumulation of cerebrospinal fluid" }, { s: "EMB", p: 469, q: "Since the cranial sutures have not yet fused" }] },
        { t: "מום ארנולד־קיארי (Arnold-Chiari malformation): תזוזה של מבני המוחון כלפי מטה דרך הנקב הגדול. מופיע כמעט בכל מקרה של שדרה שסועה ציסטית, לרוב עם הידרוצפלוס.", c: [{ s: "EMB", p: 469, q: "The Arnold-Chiari malformation is caudal displacement" }] },
        { t: "מיקרוצפליה (microcephaly): כיפת גולגולת קטנה מהרגיל, כי גודלה תלוי בגדילת המוח. הסיבות: גנטיות (רצסיבית) או פגיעה לפני הלידה (זיהום, תרופות, טרטוגנים). התפתחות שכלית לקויה ביותר ממחצית המקרים.", c: [{ s: "EMB", p: 469, q: "Microcephaly describes a cranial vault that is smaller than normal" }, { s: "EMB", p: 471, q: "Impaired mental development occurs in more than half of cases" }] },
        { t: "גורמים נוספים: טוקסופלסמוזיס (toxoplasmosis) בעובר עלול לגרום להסתיידויות במוח, מוגבלות שכלית, הידרוצפלוס או מיקרוצפליה. קרינה בשלבים מוקדמים עלולה לגרום למיקרוצפליה. היפרתרמיה מזיהום של האם או מסאונה עלולה לגרום לשדרה שסועה ולאקסנצפליה.", c: [{ s: "EMB", p: 471, q: "Fetal infection by toxoplasmosis may result in cerebral calcification" }, { s: "EMB", p: 471, q: "Hyperthermia produced by maternal infection or by sauna baths" }] },
        { t: "מומים רבים כמעט אינם נראים מבחוץ: היעדר הגוף המיוזע או המוחון עלול לגרום רק להפרעה קלה. מוגבלות שכלית חמורה עשויה להופיע בלי מום נראה. סיבות: גנטיות (תסמונת דאון, קליינפלטר) או טרטוגנים, כולל זיהומים (אדמת, CMV, טוקסופלסמוזיס). לפי הספר, הסיבה המובילה היא שימוש לרעה באלכוהול אצל האם.", c: [{ s: "EMB", p: 471, q: "the corpus callosum may be partially or completely absent" }, { s: "EMB", p: 471, q: "The leading cause of mental retardation is, however, maternal alcohol abuse" }] }
      ] },
      { h: "עצבי הגולגולת", covers: ["Cranial Nerves"], pts: [
        { t: "עד השבוע הרביעי קיימים גרעינים לכל 12 עצבי הגולגולת. כולם פרט לעצב הריח (I) ועצב הראייה (II) יוצאים מגזע המוח, ומהם רק עצב III יוצא מחוץ לאזור המוח האחורי.", c: [{ s: "EMB", p: 472, q: "By the fourth week of development, nuclei for all 12 cranial nerves are present" }] },
        { t: "הרומבומרים יוצרים את גרעיני התנועה של העצבים IV, V, VI, VII, IX, X, XI ו־XII. גרעיני התנועה בתוך גזע המוח והגנגליונים התחושתיים מחוצה לו, כמו בעצבי השדרה.", c: [{ s: "EMB", p: 472, q: "These rhombomeres give rise to motor nuclei of cranial nerves" }, { s: "EMB", p: 472, fig: "19.41" }] },
        { t: "הגנגליונים התחושתיים נוצרים מפלקודות אקטודרמיות (האף, האוזן וארבע פלקודות אפיברנכיאליות) ומתאי ציצת העצבים. הגנגליונים הפאראסימפתטיים מציצת העצבים, והסיבים שלהם עוברים בעצבים III, VII, IX ו־X.", c: [{ s: "EMB", p: 472, q: "Cranial nerve sensory ganglia originate from ectodermal placodes and neural crest cells" }, { s: "EMB", p: 473, tab: "19.1" }, { s: "EMB", p: 475, tab: "19.2" }] }
      ] },
      { h: "המערכת הסימפתטית ובלוטת יותרת הכליה", fig: "adrenal", covers: ["Autonomic Nervous System", "SYMPATHETIC NERVOUS SYSTEM", "to Ganglia of the Cranial Nerves", "Suprarenal Gland"], pts: [
        { t: "המערכת האוטונומית מתחלקת לסימפתטית, באזור החזה והמותניים, ולפאראסימפתטית, באזור הראש והעצה.", c: [{ s: "EMB", p: 474, q: "a sympathetic portion in the thoracolumbar region" }] },
        { t: "בשבוע החמישי תאי ציצת העצבים מאזור החזה נודדים לאחורי אבי העורקים ויוצרים שרשרת גנגליונים סימפתטיים בכל צד של עמוד השדרה. מחלקם נוצרים גנגליונים לפני אבי העורקים (כמו הצליאקי והמזנטרי), ומחלקם מקלעות בלב, בריאות ובמערכת העיכול.", c: [{ s: "EMB", p: 474, q: "In the fifth week, cells originating in the neural crest of the thoracic region" }, { s: "EMB", p: 474, q: "Some sympathetic neuroblasts migrate in front of the aorta" }, { s: "EMB", p: 476, fig: "19.42" }] },
        { t: "סיבים טרום־גנגליוניים מקרן הביניים, עם מיאלין, נכנסים לגנגליונים: הענפים המקשרים הלבנים (white communicating rami). הם נמצאים רק בגובה קרן הביניים. הספר כותב באותו עמוד גם T1 עד L1–2 וגם \"מהחוליה החזית הראשונה עד המותנית השנייה או השלישית\". הסיבים הבתר־גנגליוניים בלי מיאלין. הענפים המקשרים האפורים חוזרים לעצבי השדרה ונמצאים בכל הגבהים.", c: [{ s: "EMB", p: 475, q: "they form the white communicating rami" }, { s: "EMB", p: 476, q: "Gray communicating rami are found at all levels of the spinal cord" }, { s: "EMB", p: 477, fig: "19.43" }] },
        { t: "בלוטת יותרת הכליה (suprarenal gland) נוצרת משני מקורות: קליפה ממזודרם ולשד מאקטודרם (ציצת העצבים).", c: [{ s: "EMB", p: 476, q: "The suprarenal gland develops from two components" }] },
        { t: "בשבוע החמישי תאי מזותל חודרים למזנכים והופכים לתאים גדולים: הקליפה העוברית (fetal cortex). גל שני של תאים קטנים יותר יוצר את הקליפה הסופית. אחרי הלידה הקליפה העוברית נסוגה מהר, פרט לשכבה החיצונית שהופכת לאזור הרשתי. המבנה הבוגר מושג רק בגיל ההתבגרות.", c: [{ s: "EMB", p: 476, q: "After birth the fetal cortex regresses rapidly" }, { s: "EMB", p: 476, q: "The adult structure of the cortex is not achieved until puberty" }] },
        { t: "תאים מהמערכת הסימפתטית (ציצת העצבים) חודרים לצד הפנימי ויוצרים את הלשד. הם נצבעים במלחי כרום ונקראים תאים כרומפיניים (chromaffin cells). בעובר הם מפוזרים בכל הגוף; במבוגר נשארים רק בלשד.", c: [{ s: "EMB", p: 476, q: "These cells give rise to the medulla of the suprarenal gland" }, { s: "EMB", p: 477, q: "the only persisting group is in the medulla of the adrenal glands" }, { s: "EMB", p: 478, fig: "19.44" }] }
      ] },
      { h: "המערכת הפאראסימפתטית ומחלת הירשפרונג", covers: ["PARASYMPATHETIC NERVOUS SYSTEM", "Congenital Megacolon (Hirschsprung Disease)"], pts: [
        { t: "תאי עצב בגזע המוח ובאזור העצה של חוט השדרה יוצרים את הסיבים הפאראסימפתטיים הטרום־גנגליוניים. מגזע המוח הם עוברים בעצבים III, VII, IX ו־X. הסיבים הבתר־גנגליוניים יוצאים מגנגליונים שנוצרו מציצת העצבים.", c: [{ s: "EMB", p: 477, q: "Neurons in the brainstem and the sacral region of the spinal cord" }] },
        { t: "מגה־קולון מולד, מחלת הירשפרונג (Hirschsprung disease): גנגליונים פאראסימפתטיים אינם נוצרים בדופן חלק מהמעי הגס והחלחולת או בכולם, כי תאי ציצת העצבים לא נדדו.", c: [{ s: "EMB", p: 478, q: "results from a failure of parasympathetic ganglia to form" }] },
        { t: "רוב המקרים המשפחתיים נובעים ממוטציות בגן RET (על 10q11), קולטן שנדרש לנדידת תאי הציצה. הליגנד שלו, GDNF, מופרש מהמזנכים.", c: [{ s: "EMB", p: 478, q: "Most familial cases of Hirschsprung disease are due to mutations in the RET gene" }] },
        { t: "החלחולת מעורבת כמעט תמיד; החלחולת והסיגמואיד ב־80%; המעי הרוחבי והעולה רק ב־10 עד 20%. המעי מעל האזור הפגוע מורחב, והאזור הפגוע צר בגלל התכווצות קבועה של שריר בלי עצבוב.", c: [{ s: "EMB", p: 478, q: "the rectum and sigmoid are involved in 80% of affected infants" }, { s: "EMB", p: 478, q: "The colon is dilated above the affected region" }] }
      ] },
      { h: "סיכום פרק 19 ושאלות לתרגול", covers: ["Summary", "Problems to Solve"], pts: [
        { t: "מערכת העצבים המרכזית נוצרת מהאקטודרם, כלוחית עצבים באמצע השבוע השלישי. הקצה הראשי של הצינור נסגר ביום 25 בערך, והזנבי ביום 27. כשל בסגירה גורם לשדרה שסועה ולאננצפליה, שאפשר למנוע בחומצה פולית.", c: [{ s: "EMB", p: 478, q: "The CNS originates in the ectoderm" }, { s: "EMB", p: 479, q: "defects that can be prevented by folic acid" }] },
        { t: "בחוט השדרה: לוח בסיסי לתנועה, לוח כנפי לתחושה, ולוחיות גג ורצפה. SHH מכוון את הצד הבטני; BMP4 ו־BMP7 את הצד הגבי.", c: [{ s: "EMB", p: 479, q: "SHH ventralizes the neural tube in the spinal cord region" }] },
        { t: "מערכת החדרים מכילה את נוזל המוח והשדרה, שמיוצר במקלעות הכורואידיות. חסימה בזרימה עלולה לגרום להידרוצפלוס.", c: [{ s: "EMB", p: 480, q: "Cerebrospinal fluid is produced in the choroid plexus" }] },
        { t: "שאלות לתרגול מהספר: במה דומים עצבי הגולגולת לעצבי השדרה ובמה הם שונים; באיזה גובה עושים ניקור מותני ולמה זה אפשרי; מה הבסיס העוברי של מומי הצינור העצבי, האם אפשר לאבחן אותם לפני הלידה ולמנוע אותם; ועובר עם ראש מוגדל וחדרים צדדיים מורחבים באולטרסאונד.", c: [{ s: "EMB", p: 480, q: "How are cranial nerves and spinal nerves similar" }] },
        { t: "התשובות אינן בעותק הספר. רמזים מהפרק: עצבי הגולגולת בעמוד 472; מיקום חוט השדרה בעמוד 444; מומי הצינור העצבי בעמודים 445 עד 447; הידרוצפלוס בעמוד 468.", c: [{ s: "EMB", p: 472, q: "Thus the organization of cranial nerves is homologous to that of spinal nerves" }, { s: "EMB", p: 444, q: "the needle is inserted at the lower lumbar level" }, { s: "EMB", p: 445, q: "Most defects of the spinal cord result from abnormal closure of the neural folds" }, { s: "EMB", p: 468, q: "Hydrocephalus is characterized by an abnormal accumulation of cerebrospinal fluid" }] }
      ] }
    ],
    quiz: [
      { sec: "מומי מוח וגולגולת", q: "למה באננצפליה יש ריבוי מי שפיר בחודשיים האחרונים?", o: ["העובר אינו בולע", "הכליות מייצרות יותר שתן", "השליה גדולה", "אין קשר"], a: 0,
        e: "לעובר עם אננצפליה אין מנגנון בליעה, ולכן מי השפיר מצטברים.", c: [{ s: "EMB", p: 468, q: "the last 2 months of pregnancy are characterized by hydramnios" }] },
      { sec: "מומי מוח וגולגולת", q: "מה הסיבה השכיחה להידרוצפלוס ביילוד, לפי הספר?", o: ["חסימה של אמת המים של סילביוס", "עודף מקלעות כורואידיות", "גולגולת קטנה", "מום ארנולד־קיארי בלבד"], a: 0,
        e: "לרוב חסימה של אמת המים (aqueductal stenosis), והנוזל מצטבר בחדרים הצדדיים והשלישי.", c: [{ s: "EMB", p: 468, q: "Hydrocephalus is characterized by an abnormal accumulation of cerebrospinal fluid" }] },
      { sec: "מומי מוח וגולגולת", q: "לפי הספר, מה הסיבה המובילה למוגבלות שכלית?", o: ["שימוש לרעה באלכוהול אצל האם", "תסמונת דאון", "אדמת", "קרינה"], a: 0,
        e: "גנטיקה וזיהומים הם סיבות, אבל לפי הספר הסיבה המובילה היא אלכוהול.", c: [{ s: "EMB", p: 471, q: "The leading cause of mental retardation is, however, maternal alcohol abuse" }] },
      { sec: "עצבי הגולגולת", q: "עד מתי קיימים גרעינים לכל 12 עצבי הגולגולת?", o: ["השבוע הרביעי", "השבוע השמיני", "החודש הרביעי", "הלידה"], a: 0,
        e: "עד השבוע הרביעי להתפתחות קיימים גרעינים לכל 12 העצבים.", c: [{ s: "EMB", p: 472, q: "By the fourth week of development, nuclei for all 12 cranial nerves are present" }] },
      { sec: "המערכת הסימפתטית ובלוטת יותרת הכליה", q: "ממה נוצר לשד בלוטת יותרת הכליה?", o: ["תאי ציצת העצבים (תאים כרומפיניים)", "מזותל", "אנדודרם", "המזונפרוס"], a: 0,
        e: "הקליפה מהמזודרם (מזותל), והלשד מתאי ציצת העצבים.", c: [{ s: "EMB", p: 476, q: "These cells give rise to the medulla of the suprarenal gland" }] },
      { sec: "המערכת הפאראסימפתטית ומחלת הירשפרונג", q: "מה גורם למחלת הירשפרונג?", o: ["תאי ציצת העצבים לא נודדים, ואין גנגליונים פאראסימפתטיים בדופן המעי", "עודף גנגליונים", "חסימה מכנית מלידה", "זיהום"], a: 0,
        e: "בלי נדידת תאי הציצה לא נוצרים גנגליונים, והאזור הפגוע מכווץ וצר.", c: [{ s: "EMB", p: 478, q: "results from a failure of parasympathetic ganglia to form" }] }
    ]
  }
];

/* EX: examples per section key "<module id>|<heading>".
   guess  – shown before the rule as an unscored warm-up: { k: "guess", sit, o, a, why, c }
   worked – shown after the rule: { k: "worked", sit, steps, c } */
const EX = {
  "face|החך המשני ושסעים בפנים": {"k": "guess", "sit": "יילוד עם שפה שסועה בצד אחד, והחך שלם. מאיזה כשל זה נובע?", "o": ["בליטת הלסת העליונה לא התאחתה עם בליטת האף האמצעית", "מדפי החך לא התאחו", "בליטות האף הצדיות לא התאחו"], "a": 0, "why": "שסעים לפני הנקב החותכני, כולל שפה שסועה צדית, נובעים מאיחוי חסר של בליטת הלסת העליונה עם בליטת האף האמצעית.", "c": [{"s": "EMB", "p": 390, "q": "The incisive foramen is considered the"}]},
  "tongue|בלוטת התריס ושרידי ירידתה": {"k": "guess", "sit": "לילדה נפיחות קטנה בקו האמצע של הצוואר, ליד עצם הלשון. מה הבסיס העוברי הסביר?", "o": ["שריד של צינור התריס־לשון", "שריד של הסינוס הצווארי", "תימוס שנשאר בצוואר"], "a": 0, "why": "ציסטה של צינור התריס־לשון תמיד בקו האמצע או קרוב אליו, וכמחציתן ליד גוף עצם הלשון. ציסטה מהסינוס הצווארי נמצאת בצד.", "c": [{"s": "EMB", "p": 384, "q": "A thyroglossal cyst may lie at any point along the migratory pathway"}]},
  "arches|הקשתות הראשונה עד השישית": {"k": "worked", "sit": "איך יודעים מאיזו קשת בא שריר, גם כשהוא נודד רחוק?", "steps": ["לכל קשת עצב גולגולת משלה.", "שריר שנודד לוקח איתו את העצב של הקשת שלו.", "לכן שריר הארכובה, באוזן, מעוצבב בעצב הפנים: הוא מהקשת השנייה."], "c": [{"s": "EMB", "p": 366, "q": "cranial nerve, and wherever the muscle cells migrate, they carry their nerve"}, {"s": "EMB", "p": 370, "q": "The facial nerve, the nerve of the second arch, supplies all of these muscles"}]},
  "ear|חירשות מולדת ומומי האפרכסת": {"k": "guess", "sit": "בבדיקת יילוד רואים תוספת עור קטנה לפני האוזן. מה הצעד ההגיוני לפי הפרק?", "o": ["לבדוק את התינוק היטב למומים נוספים", "להתעלם, זה תמיד קוסמטי", "לחשוד בזיהום"], "a": 0, "why": "מומי אוזן חיצונית, כולל תוספות וגומות לפני האוזן, קשורים לעיתים קרובות למומים אחרים.", "c": [{"s": "EMB", "p": 411, "q": "Thus, they serve as clues to"}, {"s": "EMB", "p": 413, "q": "Preauricular appendages and pits"}]},
  "ear|האוזן התיכונה": {"k": "worked", "sit": "למה שני שרירים זעירים באוזן התיכונה מעוצבבים בשני עצבים שונים?", "steps": ["הפטיש נוצר מהקשת הראשונה, ועצב הקשת הראשונה הוא העצב התלת־ראשי.", "לכן שריר הפטיש מעוצבב בענף הלסת התחתונה של העצב התלת־ראשי.", "הארכובה נוצרת מהקשת השנייה, ועצב הקשת השנייה הוא עצב הפנים: הוא מעצבב את שריר הארכובה."], "c": [{"s": "EMB", "p": 409, "q": "tensor tympani, is innervated by the mandibular branch of the trigeminal"}]},
  "eye|מומי עין": {"k": "guess", "sit": "בבדיקת יילוד רואים סדקים בחלק התחתון של שתי הקשתיות. מה הבסיס העוברי?", "o": ["סדק הדמית לא נסגר בשבוע השביעי (קולובומה)", "זיהום באדמת", "היעדר עדשה"], "a": 0, "why": "סדק הדמית נמצא בדופן התחתונה של גביע העין. כשהוא לא נסגר נשאר סדק, לרוב בקשתית בלבד.", "c": [{"s": "EMB", "p": 424, "q": "Coloboma may occur if the choroid"}]},
  "eye|גביע העין ושלפוחית העדשה": {"k": "worked", "sit": "איך שני מקורות שונים יוצרים יחד עין אחת?", "steps": ["יום 22: חריצים בצדי המוח הקדמי הופכים לשלפוחיות העין.", "השלפוחית נוגעת באקטודרם ומשרה בו את פלקודת העדשה.", "השלפוחית שוקעת לגביע בעל שתי שכבות (הרשתית), והפלקודה שוקעת לשלפוחית העדשה.", "שבוע 7: סדק הדמית נסגר, ופי הגביע הופך לאישון."], "c": [{"s": "EMB", "p": 415, "q": "The developing eye appears in the 22-day"}, {"s": "EMB", "p": 415, "q": "Invagination is not restricted to the central portion of the cup"}]},
  "skin|בלוטות החלב ומומיהן": {"k": "guess", "sit": "לאישה בהיריון יש פטמה קטנה נוספת בבית השחי ועוד אחת בבטן. מה ההסבר העוברי?", "o": ["שרידים של קו החלב, שעובר מבסיס היד עד אזור הרגל", "גידול עור", "תאים שנדדו מהשד"], "a": 0, "why": "פטמות נוספות הן שרידים של קו החלב, ולכן הן מופיעות לאורך הקו: בדרך כלל בבית השחי, אבל גם בבטן.", "c": [{"s": "EMB", "p": 431, "q": "the mammary line or mammary ridge"}, {"s": "EMB", "p": 432, "q": "Accessory nipples may develop anywhere along the original mammary line"}]},
  "skin|הדרמיס, הוורניקס ואיכתיוזיס": {"k": "guess", "sit": "יילוד נולד מכוסה בשכבה לבנבנה דמוית משחה. מה היא?", "o": ["ורניקס: הפרשות בלוטות השומן ותאי עור ושערות", "זיהום עור", "שאריות שליה"], "a": 0, "why": "הוורניקס מכסה את העור בלידה ומגן עליו מההשריה של מי השפיר.", "c": [{"s": "EMB", "p": 428, "q": "At birth, the skin is covered by a whitish paste, the vernix caseosa"}]},
  "cavities|היווצרות הסרעפת ובקע סרעפתי": {"k": "guess", "sit": "איזה מום בפרק הזה גורם לכך שאיברי בטן נמצאים בחלל החזה והריאות קטנות?", "o": ["בקע סרעפתי מולד", "גסטרוסכיזיס", "עצם חזה שסועה"], "a": 0, "why": "איברי בטן עוברים לחלל הצדר, לרוב משמאל, והריאות קטנות.", "c": [{"s": "EMB", "p": 219, "q": "In 85 to 90% of cases the hernia is on the left side"}]},
  "cavities|היווצרות חלל הגוף ומומי דופן הגוף": {"k": "worked", "sit": "איך סדק אחד במזודרם הופך לחלל מהחזה עד האגן?", "steps": ["סוף שבוע 3: סדקים במזודרם הצד מפרידים שכבה סומטית ושכבה קרבית.", "החלל ביניהן פתוח בהתחלה לחלל שמחוץ לעובר.", "קיפול מהראש לזנב ומהצדדים סוגר את הקשר: חלל אחד מהחזה עד האגן."], "c": [{"s": "EMB", "p": 211, "q": "The space bordered by these layers forms the intraembryonic cavity"}, {"s": "EMB", "p": 211, "q": "In this manner a large intraembryonic cavity extending from the thoracic to the pelvic region forms"}]},
  "muscles|שרירי הראש והגפיים": {"k": "guess", "sit": "בבדיקת יילודה הפטמה הימנית נמוכה מהשמאלית, וקפל בית השחי הקדמי הימני כמעט חסר. מה הסביר לפי הפרק?", "o": ["היעדר של השריר החזי הגדול (Poland anomaly)", "שבר בעצם הבריח", "בקע סרעפתי"], "a": 0, "why": "היעדר חלקי או מלא של שריר שכיח יחסית, והשריר החזי הגדול הוא הדוגמה שהספר נותן.", "c": [{"s": "EMB", "p": 206, "q": "Poland anomaly"}]},
  "muscles|שרירי השלד: מהסומיט לסיב השריר": {"k": "worked", "sit": "איך תא אחד בסומיט הופך לשריר הגב, ותא שכן הופך לשריר הבטן?", "steps": ["האזור הגבי־פנימי של הסומיט מבטא MYF5 ויוצר את המיוטום: שרירי הגב.", "האזור הגבי־צדי מבטא MYO-D ונודד: שרירי דופן הגוף והגפיים.", "עד סוף השבוע החמישי: אפימר (גבי, ענף אחורי) והיפומר (בטני, ענף קדמי)."], "c": [{"s": "EMB", "p": 199, "q": "It expresses the muscle-specific gene MYO-D"}, {"s": "EMB", "p": 202, "q": "By the end of the fifth week prospective muscle cells are collected into two parts"}]},
  "skull|הנוירוקרניום וגולגולת היילוד": {
    k: "guess",
    sit: "בבדיקת יילוד מיד אחרי הלידה הראש מוארך, ועצמות הקודקוד חופפות מעט. מה הסביר?",
    o: ["חפיפה רגילה של עצמות הגולגולת בלידה, שתחלוף", "סגירה מוקדמת של התפר הסגיטלי", "חוסר בעצם"], a: 0,
    why: "התפרים והמרפסים מאפשרים לעצמות לחפוף בזמן הלידה, וזמן קצר אחריה הן חוזרות למקומן.",
    c: [{ s: "EMB", p: 174, q: "Sutures and fontanelles allow the bones of the skull to overlap" }, { s: "EMB", p: 174, q: "Soon after birth membranous bones move back to their original positions" }]
  },
  "limbs|גיל העצם ומומי גפיים": {
    k: "guess",
    sit: "אישה נטלה תרופה חשודה כטרטוגנית. באיזו תקופה הסיכון למומי גפיים הכי גבוה, לפי הספר?",
    o: ["השבועות הרביעי והחמישי להתפתחות", "השבוע הראשון", "השליש השלישי"], a: 0,
    why: "בשבועות האלה ניצני הגפיים מופיעים וגדלים; זו התקופה הרגישה ביותר.",
    c: [{ s: "EMB", p: 191, q: "the most sensitive period for teratogen-induced limb malformations" }]
  },
  "midhind|מומי דופן הבטן: אומפלוצלה וגסטרוסכיזיס": {
    k: "guess",
    sit: "באולטרסאונד נראות לולאות מעי שצפות חופשי במי השפיר, מימין לחיבור חבל הטבור, בלי קרום. מה הסביר?",
    o: ["גסטרוסכיזיס", "אומפלוצלה", "בקע טבורי פיזיולוגי"], a: 0,
    why: "בגסטרוסכיזיס הפגם לצד הטבור, לרוב מימין, והמעי אינו מכוסה. באומפלוצלה האיברים יוצאים דרך הטבור ומכוסים באמניון.",
    c: [{ s: "EMB", p: 310, q: "Viscera are not covered by peritoneum or amnion" }]
  },
  "foregut|הוושט ומומיו": {
    k: "guess",
    sit: "שאלה מהספר: ריבוי מי שפיר בשבוע 36, ובלידה יש ליילוד הרבה נוזל בפה וקושי לנשום. איזה מום סביר?",
    o: ["אטרזיה של הוושט עם פיסטולה לקנה", "היצרות השוער", "אומפלוצלה"], a: 0,
    why: "בלי מעבר בוושט מי השפיר מצטברים, והיילוד אינו יכול לבלוע. פיסטולה לקנה מסבירה את קשיי הנשימה.",
    c: [{ s: "EMB", p: 291, q: "resulting in accumulation of excess fluid in the amniotic sac" }, { s: "EMB", p: 291, q: "In its most common form the proximal part of the esophagus ends as a blind sac" }]
  },
  "midhind|לולאת המעי הראשונית ובקע טבורי פיזיולוגי": {
    k: "worked",
    sit: "באולטרסאונד מוקדם רואים מעי בבסיס חבל הטבור. למה זה יכול להיות תקין?",
    steps: ["בשבוע השישי הכבד גדל מהר, וחלל הבטן קטן מדי ללולאות המעי.", "הלולאות יוצאות זמנית לחבל הטבור ומסתובבות שם 90 מעלות.", "מהשבוע העשירי הן חוזרות לבטן ומשלימות סיבוב ל־270 מעלות. אם אינן חוזרות, זו אומפלוצלה."],
    c: [{ s: "EMB", p: 307, q: "they enter the extraembryonic cavity in the umbilical cord during the sixth week" }, { s: "EMB", p: 307, q: "During the 10th week, herniated intestinal loops begin to return" }, { s: "EMB", p: 310, q: "The origin of the defect is a failure of the bowel to return" }]
  },
  "spinal|מומי הצינור העצבי": {
    k: "guess",
    sit: "אישה מתכננת היריון ושואלת מתי להתחיל חומצה פולית. לפי הספר, מה נכון?",
    o: ["מחודשיים לפני ההתעברות ולאורך ההיריון, 400 מיקרוגרם ביום", "רק אחרי בדיקת היריון חיובית", "רק בשליש השני"], a: 0,
    why: "הצינור העצבי נסגר עד יום 27 בערך, לפני שרוב הנשים יודעות שהן בהיריון. לכן הספר מציין התחלה חודשיים לפני ההתעברות.",
    c: [{ s: "EMB", p: 447, q: "folic acid (folate) reduces the incidence of NTDs" }, { s: "EMB", p: 479, q: "and the caudal end closes at day 27" }]
  },
  "cnsdef|מומי מוח וגולגולת": {
    k: "guess",
    sit: "באולטרסאונד בשליש השלישי יש ריבוי מי שפיר. איזה מום במוח עשוי להסביר זאת?",
    o: ["אננצפליה, כי העובר אינו בולע", "מיקרוצפליה", "שדרה שסועה סמויה"], a: 0,
    why: "באננצפליה לעובר אין מנגנון בליעה, ובחודשיים האחרונים מי השפיר מצטברים.",
    c: [{ s: "EMB", p: 468, q: "the last 2 months of pregnancy are characterized by hydramnios" }]
  },
  "brain|הדיאנצפלון ובלוטת יותרת המוח": {
    k: "worked",
    sit: "מאיפה מגיעים שני חלקי בלוטת יותרת המוח?",
    steps: ["שבוע 3 בערך: כיס רטקה בולט מתקרת חלל הפה ועולה לכיוון האינפונדיבולום.", "סוף החודש השני: הכיס מתנתק מחלל הפה ונצמד לאינפונדיבולום.", "הדופן הקדמית של הכיס הופכת לאונה הקדמית. האינפונדיבולום, מהדיאנצפלון, הופך לגבעול ולאונה האחורית."],
    c: [{ s: "EMB", p: 456, q: "By the end of the second month it loses its connection with the oral cavity" }, { s: "EMB", p: 457, q: "The infundibulum gives rise to the stalk and the pars nervosa" }]
  },
  "genitalia|בקע, אשך טמיר וירידת השחלות": {
    k: "guess",
    sit: "בבדיקת יילוד בן יומו, אשך שמאל אינו נמוש בשק האשכים. לפי הספר, מה סביר שיקרה?",
    o: ["ברוב המקרים הירידה תסתיים בשלושת החודשים הראשונים", "האשך לעולם לא ירד", "זה תמיד סימן לתסמונת קליינפלטר"], a: 0,
    why: "ב־97% מהיילודים האשכים בשק האשכים, וברוב השאר הירידה מסתיימת בשלושת החודשים הראשונים. אשך טמיר נשאר בפחות מ־1%.",
    c: [{ s: "EMB", p: 359, q: "In 97% of male newborns" }]
  },
  "gonads|צינורות המין ובקרתם ההורמונלית": {
    k: "guess",
    sit: "עובר 46,XY שהאשכים שלו מייצרים טסטוסטרון, אבל תאי סרטולי אינם מייצרים MIS. מה צפוי להתפתח?",
    o: ["צינורות זכריים, וגם רחם וחצוצרות", "רק צינורות זכריים", "רק רחם וחצוצרות"], a: 0,
    why: "טסטוסטרון מכוון את הצינורות המזונפריים. בלי MIS הצינורות הפרה־מזונפריים אינם נסוגים.",
    c: [{ s: "EMB", p: 343, q: "that causes regression" }, { s: "EMB", p: 343, q: "Testosterone" }]
  },
  "kidney|שלוש מערכות הכליה": {
    k: "worked",
    sit: "שאלה מהספר: אילו שלוש מערכות כליה נוצרות, ומה נשאר מכל אחת ביילוד?",
    steps: ["פרונפרוס: נעלם עד סוף השבוע הרביעי. לא נשאר ממנו דבר.", "מזונפרוס: רוב הצינוריות נעלמות. בזכר צינוריות וצינור מזונפרי נשארים כדרכי הזרע; בנקבה רק שאריות.", "מטנפרוס: הכליה הקבועה. ניצן השופכן יוצר את מערכת האיסוף."],
    c: [{ s: "EMB", p: 321, q: "Three slightly overlapping kidney systems" }, { s: "EMB", p: 360, q: "Three urinary systems develop in a temporal sequence" }]
  },
  "lungs|הבשלת הריאות וסורפקטנט": {
    k: "guess",
    sit: "פג נולד בשבוע 25 ומתקשה לנשום. לפי שלבי הבשלת הריאות, מה סביר שחסר לו?",
    o: ["נאדיות ראשוניות עם נימים צמודים, וסורפקטנט מספיק", "סימפונות ראשיים", "קנה"], a: 0,
    why: "עד שבוע 26 הריאה בשלב התעלות. שקי הקצה מתחילים מאוחר יותר, והסורפקטנט עולה בעיקר לקראת הלידה.",
    c: [{ s: "EMB", p: 281, tab: "12.1" }, { s: "EMB", p: 282, q: "particularly during the last 2 weeks before birth" }]
  },
  "fcirc|מחזור הדם העוברי": {
    k: "guess",
    sit: "בעובר דם מחומצן מגיע מהשליה. איזה איבר, לדעתך, מקבל אותו ראשון ובריכוז הגבוה ביותר: המוח או הכליות?",
    o: ["המוח (ושריר הלב)", "הכליות", "שניהם באותה מידה"], a: 0,
    why: "הדם עובר מהפרוזדור הימני דרך הנקב הסגלגל לשמאלי, משם לאבי העורקים העולה. הענפים הראשונים הם העורקים הכליליים ועורקי התרדמה.",
    c: [{ s: "EMB", p: 267, q: "most of the blood passes directly into the left atrium" }, { s: "EMB", p: 267, q: "the heart musculature and the brain are supplied with well" }]
  },
  "terato|עקרונות הטרטולוגיה": {
    k: "guess",
    sit: "אישה מספרת שנטלה תרופה בשבוע 10 להתפתחות, אחרי תקופת העובר. היא שואלת: 'אז אין שום סיכון, נכון?' מה נכון לפי הספר?",
    o: ["הסיכון קטן יותר, אבל אין שלב בטוח לגמרי", "אחרי שבוע 8 אין סיכון בכלל", "הסיכון זהה בכל שלב"], a: 0,
    why: "שבועות 3 עד 8 רגישים ביותר, אבל מומים יכולים להיווצר גם לפני ואחרי. גם המינון ומשך החשיפה קובעים.",
    c: [{ s: "EMB", p: 153, q: "no stage of development" }, { s: "EMB", p: 153, q: "depend on dose and duration" }]
  },
  "prenatal|סקר בדם האם": {
    k: "guess",
    sit: "בסקר בשליש השני רמת AFP בדם האם גבוהה מהצפוי. על איזה סוג מום זה רומז קודם כול?",
    o: ["מום בצינור העצבי או בדופן הבטן", "תסמונת דאון", "מום בלב בלבד"], a: 0,
    why: "AFP גבוה מופיע במומי צינור עצבי ובמומי דופן הבטן. בתסמונת דאון AFP נמוך.",
    c: [{ s: "EMB", p: 163, q: "AFP levels increase in amniotic fluid" }, { s: "EMB", p: 163, q: "AFP concentrations decrease" }]
  },
  "placenta|מה עובר דרך השליה": {
    k: "guess",
    sit: "אישה בהיריון שואלת: 'השליה מסננת הכול, נכון? אז התרופה שאני לוקחת לא מגיעה לתינוק.' מה נכון לפי הספר?",
    o: ["רוב התרופות עוברות את השליה בלי קושי", "השליה חוסמת את כל התרופות", "רק תרופות בזריקה עוברות"], a: 0,
    why: "קרום השליה אינו מחסום אמיתי. רוב התרופות ותוצרי הפירוק שלהן עוברים, וגם נגיפים רבים.",
    c: [{ s: "EMB", p: 133, q: "is not a true barrier" }, { s: "EMB", p: 135, q: "most drugs and drug metabolites traverse the placenta" }]
  },
  "amnion|תאומים חד־ביציים": {
    k: "guess",
    sit: "באולטרסאונד רואים תאומים עם שליה אחת וכוריון אחד, אבל שני שקי שפיר. האם הם דו־ביציים או חד־ביציים?",
    o: ["חד־ביציים: התפצלות בשלב הבלסטוציסט המוקדם", "דו־ביציים שהשליות שלהם התאחו", "אי אפשר לדעת"], a: 0,
    why: "כוריון אחד ושני שקי שפיר מתאימים להתפצלות מסת התאים הפנימית בבלסטוציסט. בתאומים דו־ביציים גם כשהשליות מתאחות, לכל אחד בדרך כלל כוריון משלו, אם כי דפנות השקים יכולות להתאחות.",
    c: [{ s: "EMB", p: 139, q: "Splitting of the zygote usually occurs at the early blastocyst stage" }, { s: "EMB", p: 139, q: "usually each develops its own placenta, amnion, and chorionic sac" }]
  },
  "organo|המראה החיצוני בחודש השני": {
    k: "guess",
    sit: "באולטרסאונד נמדד עובר עם CRL של 20 מ\"מ. לפי טבלה 5.3 בספר, בן כמה שבועות התפתחות הוא?",
    o: ["כ־7 שבועות מההפריה", "כ־5 שבועות", "כ־10 שבועות"], a: 0,
    why: "CRL של 17 עד 22 מ\"מ מתאים לכ־7 שבועות. השבועות בטבלה הם שבועות התפתחות, כלומר מההפריה. מהווסת האחרונה מוסיפים כשבועיים.",
    c: [{ s: "EMB", p: 110, tab: "5.3" }, { s: "EMB", p: 117, q: "length of pregnancy is considered to be 280 days" }]
  },
  "week3|פגיעה בעובר בזמן הגסטרולציה": {
    k: "worked",
    sit: "אישה שתתה כמות גדולה של אלכוהול במסיבה. שלושה שבועות אחר כך היא מחמיצה וסת שנייה ברציפות. האם השתייה הייתה בשבוע הרגיש?",
    steps: [
      "וסת שנייה שהוחמצה: כ־8 שבועות מתחילת הווסת האחרונה. השתייה הייתה 3 שבועות קודם, כלומר כ־5 שבועות מהווסת האחרונה.",
      "תחילת הגסטרולציה חלה שבועיים אחרי ההפריה, כ־4 שבועות מהווסת האחרונה. זה השלב הרגיש מאוד לחומרים טרטוגניים.",
      "לכן השתייה הייתה סמוך לשלב הרגיש. לפי הספר, מנות גבוהות של אלכוהול בשלב הזה עלולות לגרום להולופרוזנצפליה.",
      "החישוב מניח מחזור של 28 יום. זו שאלת תרגול מהספר, והתשובה המלאה בנספח שאינו בעותק שלנו."
    ],
    c: [{ s: "EMB", p: 79, q: "it is approximately 4 weeks from the last menses" }, { s: "EMB", p: 85, q: "consumes large quantities of alcohol at a party" }]
  },
  "week2|השרשה חריגה": {
    k: "guess",
    sit: "אישה צעירה החמיצה שתי וסתות ומתלוננת על כאב בטן עז. לפי הספר, היכן סביר ביותר שהבלסטוציסט הושרש?",
    o: ["בחצוצרה", "בגוף הרחם", "בשחלה"], a: 0,
    why: "95% מההריונות מחוץ לרחם הם בחצוצרה, ורובם באמפולה. ברוב המקרים העובר מת בערך בחודש השני, עם דימום קשה וכאבי בטן.",
    c: [{ s: "EMB", p: 59, q: "95% of ectopic pregnancies occur in the uterine tube" }]
  },
  "gameto|הבשלת הביצית (אווגנזה)": {
    k: "guess",
    sit: "אישה בת 40 מבייצת החודש. כמה זמן חיכתה הביצית הזאת באמצע המיוזה?",
    o: ["כ־40 שנה, מאז לפני לידתה", "כחודש, מאז המחזור הקודם", "כמה ימים, מאז עליית LH"], a: 0,
    why: "הביציות הראשוניות נוצרות לפני הלידה ונעצרות בפרופאזה של מיוזה I. ביציות שמבשילות מאוחר חיכו 40 שנה ויותר. לפי הספר, זה מסביר את עליית הסיכון לחריגות כרומוזומליות עם גיל האם.",
    c: [{ s: "EMB", p: 21, q: "primary oocytes are vulnerable to damage as they age" }]
  },
  "chromo|תסמונות טריזומיה": {
    k: "worked",
    sit: "אישה בת 35 שואלת מה הסיכון לתסמונת דאון, ומה גורם לה. מה אומר הספר?",
    steps: [
      "השכיחות עולה עם גיל האם: כ־1 ל־2000 מתחת לגיל 25, כ־1 ל־300 בגיל 35, כ־1 ל־100 בגיל 40.",
      "לכן בגיל 35, לפי הספר, הסיכון הוא כ־1 ל־300 התעברויות.",
      "ב־95% מהמקרים הסיבה היא אי־היפרדות במיוזה, וב־75% מהם היא קרתה ביצירת הביצית.",
      "כ־4% נובעים מטרנסלוקציה לא מאוזנת, וכ־1% מפסיפס."
    ],
    c: [{ s: "EMB", p: 11, q: "approximately 1 in 2000 conceptuses for women under age 25" }, { s: "EMB", p: 11, q: "In 95% of cases, the syndrome is caused by trisomy 21" }]
  },
  "week1|הדרך להפריה": {
    k: "guess",
    sit: "תאי זרע הגיעו לחצוצרה יומיים לפני הביוץ. מה הם עושים עד הביוץ?",
    o: ["מאטים ונעצרים באיסתמוס, וחוזרים לנוע בביוץ", "מתים בתוך שעה", "ממשיכים לשחות לשחלה ומפרים שם"], a: 0,
    why: "באיסתמוס תאי הזרע מאטים ועוצרים. בביוץ הם חוזרים לנוע, אולי בגלל חומרים מושכים מתאי הקומולוס, ושוחים לאמפולה. הם יכולים לחיות בדרכי המין כמה ימים.",
    c: [{ s: "EMB", p: 38, q: "perhaps because of chemoattractants produced by cumulus cells" }]
  },
  "week1|הגופיף הצהוב": {
    k: "guess",
    sit: "בחודש השני להיריון הוסר הגופיף הצהוב של ההיריון. מה צפוי, לפי הספר?",
    o: ["בדרך כלל הפלה", "ההיריון ממשיך, כי השליה כבר מפרישה מספיק פרוגסטרון", "אין השפעה על ההיריון"], a: 0,
    why: "הגופיף הצהוב מפריש פרוגסטרון עד סוף החודש הרביעי. הסרתו לפני החודש הרביעי מובילה בדרך כלל להפלה.",
    c: [{ s: "EMB", p: 37, q: "Removal of the corpus luteum of pregnancy before the fourth month" }]
  },
  "fetus|שני שעוני ההיריון": {
    k: "guess",
    sit: "אישה בשבוע 40 להיריון, לפי תחילת הווסת התקינה האחרונה שלה. כמה שבועות עברו מההפריה, לפי הספר?",
    o: ["38 שבועות", "40 שבועות", "42 שבועות"], a: 0,
    why: "הספר מחשב 280 יום (40 שבועות) מתחילת הווסת התקינה האחרונה, ו־266 יום (38 שבועות) מההפריה. ההפרש הוא 14 יום.",
    c: [{ s: "EMB", p: 117, q: "length of pregnancy is considered to be 280 days" }]
  },
  "fetus|חישוב מועד הלידה וקביעת גיל העובר": {
    k: "worked",
    sit: "הווסת התקינה האחרונה התחילה ב־1 במרץ 2026. המחזור סדיר, 28 יום. מה מועד הלידה המחושב?",
    steps: [
      "השיטה: 280 יום (40 שבועות) מהיום הראשון של הווסת התקינה האחרונה.",
      "1 במרץ 2026 ועוד 280 יום: 6 בדצמבר 2026. זה מועד הלידה המחושב.",
      "המחזור סדיר ובן 28 יום, ולכן השיטה מדויקת למדי. במחזור לא סדיר החישוב עלול לטעות במידה ניכרת.",
      "רוב העוברים נולדים בטווח של 10 עד 14 יום מהמועד המחושב."
    ],
    c: [{ s: "EMB", p: 123, q: "obstetrician calculates the date of birth as 280 days or 40 weeks from the first day of the LNMP" }, { s: "EMB", p: 123, q: "born within 10 to 14 days of the calculated delivery date" }]
  },
  "course|חוזרים ונהלים כחומר לבחינה": {
    k: "guess",
    sit: "חוזר של מינהל הסיעוד עודכן חודש לפני מועד בחינת הגמר הממשלתית. האם הגרסה המעודכנת היא חומר לבחינה?",
    o: ["כן, הגרסה המעודכנת", "לא, רק הגרסה שהייתה בתחילת הקורס", "רק אם המרצה לימדה אותה בכיתה"], a: 0,
    why: "כל חוזרי מינהל הסיעוד שיפורסמו או יעודכנו עד מועד בחינת הגמר הם חלק מהסילבוס המחייב.",
    c: [{ s: "SYL", p: 13, q: "שיפורסמו יעודכנו עד למועד בחינת הגמר הממשלתית" }]
  }
};
