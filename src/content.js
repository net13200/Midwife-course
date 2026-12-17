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
    id: "fetus", unit: 1, src: "EMB", draft: 1, title: "מהחודש השלישי עד הלידה: גיל העובר ומועד הלידה", pages: "EMB 117–123",
    concept: {
      what: "בפרק זה סופרים את זמן ההיריון בשני שעונים: מתחילת הווסת התקינה האחרונה, ומההפריה. הספר מסביר למה מועד ההפריה קשה לקביעה, ואיך מעריכים את גיל העובר.",
      why: "מיילדת מתעדת ומחשבת את גיל ההיריון ואת מועד הלידה. היא צריכה לדעת לפי איזה שעון נספר כל מספר, ומה מגביל את דיוק החישוב.",
      c: [{ s: "EMB", p: 117, q: "length of pregnancy is considered to be 280 days" }, { s: "EMB", p: 123, q: "accurate determination of fetal size and age is important for managing pregnancy" }]
    },
    lesson: [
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
        e: "רוב העוברים נולדים בטווח של 10 עד 14 יום מהמועד המחושב.", c: [{ s: "EMB", p: 123, q: "born within 10 to 14 days of the calculated delivery date" }] }
    ]
  }
];

/* EX: examples per section key "<module id>|<heading>".
   guess  – shown before the rule as an unscored warm-up: { k: "guess", sit, o, a, why, c }
   worked – shown after the rule: { k: "worked", sit, steps, c } */
const EX = {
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
