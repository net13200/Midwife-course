// End-to-end checks of dist/index.html at phone size (400px).
// Usage: python3 build.py && node tests/test_app.mjs
//   SOURCE_PDFS="SYL=materials/syllabus.pdf" node tests/test_app.mjs   – also tests the PDF viewer
//   PDFJS_DIR=node_modules/pdfjs-dist/build ...                         – optional: serve pdf.js locally
// Checks: no script errors, RTL, no sideways scroll, tap targets, every lesson point and question
// has a citation and every citation has a highlight, the coverage report, lesson flow, quizzes,
// glossary and search, installability and offline reload.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const failures = [];
const check = (ok, msg) => { console.log((ok ? "ok   " : "FAIL ") + msg); if (!ok) failures.push(msg); };

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const f = path.join(DIST, p);
  if (!f.startsWith(DIST) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const url = `http://127.0.0.1:${server.address().port}/index.html`;
const browser = await chromium.launch();

// --- coverage report written by the build
const cov = fs.readFileSync(path.join(ROOT, "build", "coverage.txt"), "utf8");
check(!/UNMAPPED/.test(cov), "coverage: every source heading maps to an app section");

// --- service worker and offline reload
{
  const ctx = await browser.newContext();
  const p = await ctx.newPage();
  await p.route("https://fonts.googleapis.com/**", r => r.abort());
  await p.goto(url);
  check(await p.evaluate("navigator.serviceWorker.ready.then(r=>!!r.active)"), "service worker registers");
  await p.waitForTimeout(300);
  await ctx.setOffline(true);
  for (const u of [url, url.replace("index.html", "")]) {
    let ok = false;
    try { await p.goto(u); await p.waitForSelector(".next,.welcome", { timeout: 3000 }).catch(() => {}); ok = await p.evaluate("typeof MODULES!=='undefined'&&!!document.querySelector('.next,.welcome')"); } catch (e) { ok = false; }
    check(ok, "works offline: " + (u.endsWith("/") ? "start URL" : "index.html"));
  }
  check(await p.evaluate("fetch('icon-192.png').then(r=>r.ok).catch(()=>false)"), "works offline: icon from cache");
  await ctx.close();
}

const ctx = await browser.newContext({ viewport: { width: 400, height: 860 }, serviceWorkers: "block" });
// read-aloud: a stand-in speechSynthesis that records what would be said, with one female and one male Hebrew voice
await ctx.addInitScript(() => {
  window.__said = [];
  const voices = [{ name: "Microsoft Hila Online (Natural) - Hebrew (Israel)", lang: "he-IL" }, { name: "Microsoft Avri Online (Natural) - Hebrew (Israel)", lang: "he-IL" }];
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  Object.defineProperty(window, "speechSynthesis", { value: { getVoices: () => voices, cancel() {}, speak(u) { window.__said.push({ text: u.text, voice: u.voice && u.voice.name, pitch: u.pitch }); setTimeout(() => u.onend && u.onend(), 0); }, onvoiceschanged: null }, configurable: true });
});
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", e => errors.push(String(e)));
await page.route("https://fonts.googleapis.com/**", r => r.abort());
if (process.env.PDFJS_DIR) await page.route("https://cdnjs.cloudflare.com/**", r => r.fulfill({ path: path.join(process.env.PDFJS_DIR, r.request().url().split("/").pop()), contentType: "application/javascript" }));

const noSideways = async where => check(await page.evaluate("document.documentElement.scrollWidth") <= 400, where + ": no sideways scroll");
const smallTargets = () => page.evaluate(`[...document.querySelectorAll('#view button, #view a, #view summary, #view label.btn, nav.tabs a')]
  .filter(e=>e.offsetParent!==null).map(e=>[e.getBoundingClientRect(),e]).filter(([r])=>r.height<44||r.width<44).map(([r,e])=>(e.textContent||e.className).trim().slice(0,30)+" "+Math.round(r.width)+"x"+Math.round(r.height))`);
const unreffed = () => page.evaluate(`[...document.querySelectorAll('#view button.cite')].filter(b=>{const r=REFS[b.dataset.ck];return !r||!(r.s.length||r.f.length)}).map(b=>b.dataset.ck)`);

await page.goto(url);
await page.waitForTimeout(300);
// --- first open: asks for the books right away, and can be skipped
check(await page.locator(".welcome").count() === 1, "first open shows the welcome screen");
check(await page.locator(".welcome [data-add]").count() === await page.evaluate("Object.keys(SOURCES).length"), "welcome: one upload per source");
await noSideways("welcome");
{ const t = await smallTargets(); check(!t.length, "welcome: tap targets >= 44px " + JSON.stringify(t.slice(0, 4))); }
await page.click("#wSkip");
await page.waitForTimeout(200);
check(await page.locator(".next").count() === 1 && await page.evaluate("JSON.parse(localStorage.getItem('mw-trainer-v1')).pdfAsked===1"), "welcome: skip goes home and is remembered");
check(await page.locator(".srcnote").count() === 1, "home: reminds about missing books");
await page.goto(url);
await page.waitForTimeout(200);
check(await page.locator(".welcome").count() === 0, "welcome: not shown again after skipping");
check(await page.evaluate("[...document.querySelectorAll('*')].every(e=>{const c=getComputedStyle(e).backgroundColor.match(/\\d+/g);if(!c)return true;const[r,g,b]=c.map(Number);return !(g>r+25&&g>b)})"), "palette: no green backgrounds");
check(await page.evaluate("document.documentElement.dir==='rtl'&&document.documentElement.lang==='he'"), "page is Hebrew and RTL");
check(await page.evaluate("getComputedStyle(document.querySelector('#view')).direction==='rtl'"), "content runs right to left");
check((await page.innerText(".disc")).includes("לא מקור מידע קליני"), "home says it is a study aid, not a clinical reference");
await noSideways("home");
for (const a of ["manifest.webmanifest", "sw.js", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"])
  check((await page.request.get(url.replace("index.html", a))).ok(), "installable: " + a + " is served");
const man = await (await page.request.get(url.replace("index.html", "manifest.webmanifest"))).json();
check(man.display === "standalone" && man.dir === "rtl" && man.lang === "he" && man.icons.length >= 3, "manifest: standalone, Hebrew, RTL, icons");

// --- data: every point and question has a citation; every citation has a highlight
const bad = await page.evaluate(`(()=>{const out=[];MODULES.forEach(m=>{m.lesson.forEach(s=>s.pts.forEach((p,i)=>{if(!p.c||!p.c.length)out.push(m.id+'|'+s.h+' #'+i)}));m.quiz.forEach(q=>{if(!q.c||!q.c.length)out.push(q.id)})});return out})()`);
check(!bad.length, "every lesson point and question has a citation " + JSON.stringify(bad));
const noRef = await page.evaluate(`Object.keys(CITES).filter(k=>!REFS[k]||!(REFS[k].s.length||REFS[k].f.length))`);
check(!noRef.length, "every citation in the content has a highlight " + JSON.stringify(noRef.slice(0, 5)));
const unknown = await page.evaluate(`Object.values(CITES).filter(c=>!SOURCES[c.s]).map(c=>c.s)`);
check(!unknown.length, "every citation names an approved source");
check(await page.evaluate("UNITS.length===12&&UNITS.reduce((a,u)=>a+u.hours,0)===357"), "12 syllabus units, 357 hours");
const ids = await page.evaluate("ALL.map(q=>q.id)");
check(new Set(ids).size === ids.length, "question ids are unique");

// --- every page: renders, no sideways scroll, citations highlighted, tap targets
const routes = ["#home", "#units", "#review", "#flip", "#gloss", "#find", "#about", "#sources", "#settings",
  ...(await page.evaluate("UNITS.map(u=>'#unit-'+u.n)")), ...(await page.evaluate("MODULES.map(m=>'#read-'+m.id)"))];
for (const r of routes) {
  await page.goto(url + r);
  await page.waitForTimeout(120);
  const txt = await page.innerText("#view");
  check(txt.length > 20 && !/undefined|NaN|\[object/.test(txt), r + ": renders");
  await noSideways(r);
  const u = await unreffed();
  check(!u.length, r + ": every citation chip has a highlight " + JSON.stringify(u.slice(0, 3)));
  const s = await smallTargets();
  check(!s.length, r + ": tap targets at least 44px " + JSON.stringify(s.slice(0, 4)));
}
await page.goto(url + "#read-course");
await page.waitForTimeout(150);
check(await page.locator(".hbars .hrow").count() === 12, "hours figure shows 12 units");
check(await page.evaluate("[...document.querySelectorAll('.sec li')].every(li=>li.querySelector('button.cite'))"), "reading view: every point shows its citation");
check(await page.evaluate("getComputedStyle(document.querySelector('button.cite bdi')).direction==='ltr'"), "citations are isolated left-to-right inside RTL text");

// --- lesson flow: idea card, guess before its rule (not scored), rules, quick checks, end
await page.goto(url + "#ch-course");
await page.waitForTimeout(150);
const kinds = [];
let guessOk = false;
for (let i = 0; i < 300; i++) {
  if (!(await page.locator(".kind").count())) break;
  const k = (await page.innerText(".kind")).split("\n")[0];
  kinds.push(k);
  await noSidewaysQuiet();
  if (await page.locator("[data-x]").count()) {
    const before = await page.evaluate("JSON.stringify(JSON.parse(localStorage.getItem('mw-trainer-v1')).ans)");
    await page.locator("[data-x]").first().click();
    const after = await page.evaluate("JSON.stringify(JSON.parse(localStorage.getItem('mw-trainer-v1')).ans)");
    guessOk = before === after && (await page.locator(".fb").count()) === 1;
  }
  if (await page.locator(".opt:not([disabled])").count()) await page.locator(".opt:not([disabled])").first().click();
  if (!(await page.locator("#fn").count())) break;
  await page.click("#fn");
}
async function noSidewaysQuiet() { if (await page.evaluate("document.documentElement.scrollWidth") > 400) failures.push("lesson flow: sideways scroll at step " + kinds.length); }
check(kinds[0] === "הרעיון" && kinds.some(k => k.startsWith("שיעור")) && kinds.includes("בדיקה מהירה") && kinds.includes("מה יקרה? · חימום"), "lesson flow: idea, guess, lessons and quick checks " + JSON.stringify([...new Set(kinds)]));
check(guessOk, "a guess shows why and isn't scored");
check(await page.locator(".done").count() === 1, "lesson flow reaches the end");
check(await page.locator(".done .stork").count() === 1 && await page.locator(".confetti i").count() > 0, "end of chapter: mascot, stars and confetti");
check(await page.evaluate("Object.keys(JSON.parse(localStorage.getItem('mw-trainer-v1')).ans).length") > 0, "answers are saved");

// --- one fact per card
await page.goto(url + "#home");
await page.evaluate("localStorage.setItem('mw-trainer-v1',JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('mw-trainer-v1')),{pos:{}})))");
await page.goto(url + "#ch-fcirc");
await page.waitForTimeout(150);
{
  let facts = 0, okOne = true;
  for (let i = 0; i < 40; i++) {
    if (await page.locator(".fact").count()) { facts++; if ((await page.locator(".fact .ft").count()) !== 1 || !(await page.locator(".fact .cites button.cite").count())) okOne = false; }
    if (await page.locator(".opt:not([disabled])").count()) await page.locator(".opt:not([disabled])").first().click();
    if (!(await page.locator("#fn").count())) break;
    await page.click("#fn");
  }
  const want = await page.evaluate("byId.fcirc.lesson.reduce((a,s)=>a+s.pts.length,0)");
  check(facts === want && okOne, `one fact per card, each with its citation (${facts}/${want})`);
}

// --- home: mascot, counters, big play button
await page.goto(url + "#home");
await page.waitForTimeout(150);
check(await page.locator(".hero .stork").count() === 1 && await page.locator(".hero .play").count() === 1 && await page.locator(".counters .cnt").count() === 3, "home: mascot, play button and counters");
check(await page.evaluate("[...document.querySelectorAll('*')].every(e=>{const c=getComputedStyle(e).backgroundColor.match(/\\d+/g);if(!c)return true;const[r,g,b]=c.map(Number);return !(g>r+25&&g>b)})"), "palette: no green backgrounds on the new home");

// --- chapter map
await page.goto(url + "#unit-1");
await page.waitForTimeout(150);
check(await page.locator(".map .stop").count() === await page.evaluate("MODULES.filter(m=>m.unit===1).length"), "unit map: one stop per chapter");
check(await page.locator(".map .stop.cur").count() <= 1 && await page.locator(".map .stop .stars").count() === await page.locator(".map .stop").count(), "unit map: stars on every stop, at most one current");
await page.locator(".map .stop").nth(2).click();
await page.waitForTimeout(150);
check(page.url().includes("#ch-"), "unit map: a stop opens its chapter");

// --- read aloud: buttons, voices, automatic reading
await page.goto(url + "#ch-fcirc");
await page.waitForTimeout(150);
check(await page.locator(".card .say").count() === 1, "every card has a read-aloud button");
await page.evaluate("window.__said=[]");
await page.click(".card .say");
await page.waitForTimeout(50);
let said = await page.evaluate("window.__said");
check(said.length > 0 && said.every(x => /Hila/.test(x.voice)) && !said.some(x => /[A-Za-z]{4,}\)/.test(x.text)), "read-aloud: female voice by default, without the English in parentheses");
await page.goto(url + "#settings");
await page.waitForTimeout(100);
await noSideways("#settings");
{ const t = await smallTargets(); check(!t.length, "#settings: tap targets >= 44px " + JSON.stringify(t.slice(0, 4))); }
await page.locator("input[name=voice][value=m]").check();
await page.locator("#autoL").check();
await page.locator("#autoQ").check();
check(await page.evaluate("(s=>s.voice==='m'&&s.autoL===1&&s.autoQ===1)(JSON.parse(localStorage.getItem('mw-trainer-v1')).set)"), "settings: voice and automatic reading are saved");
await page.evaluate("window.__said=[]");
await page.goto(url + "#ch-fcirc");
await page.waitForTimeout(150);
said = await page.evaluate("window.__said");
check(said.length > 0 && said.every(x => /Avri/.test(x.voice)), "automatic reading: a card reads itself in the chosen (male) voice");
for (let i = 0; i < 40 && !(await page.locator(".opt:not([disabled])").count()); i++) await page.click("#fn");
await page.evaluate("window.__said=[]");
await page.click("#fn").catch(() => {});
await page.goto(url + "#review");
await page.waitForTimeout(100);
await page.evaluate("window.__said=[]");
await page.click("#mix");
await page.waitForTimeout(100);
said = await page.evaluate("window.__said");
const qText = await page.innerText(".q");
check(said.length > 0 && said.map(x => x.text).join(" ").includes(qText.replace(/\s*\([^)]*[A-Za-z][^)]*\)/g, "").slice(0, 12)), "automatic reading: a question reads itself with its answers");
await page.evaluate("window.__said=[]");
await page.locator(".opt").first().click();
await page.waitForTimeout(50);
said = await page.evaluate("window.__said");
check(said.length > 0 && /נכון מאוד|לא בדיוק/.test(said[0].text) && await page.locator(".fb .stork").count() === 1, "after an answer: mascot feedback, read aloud");
await page.goto(url + "#settings");
await page.locator("input[name=voice][value=f]").check();
await page.locator("#autoL").uncheck();
await page.locator("#autoQ").uncheck();

// --- quizzes and review
await page.goto(url + "#review");
await page.waitForTimeout(100);
await page.click("#mix");
for (let i = 0; i < 12 && (await page.locator(".opt").count()); i++) { await page.locator(".opt").first().click(); await page.click("#fn"); }
check(await page.locator(".done").count() === 1, "mixed quiz runs to the end");
await page.goto(url + "#flip");
await page.waitForTimeout(100);
await page.locator("details.flip summary").first().click();
check(await page.locator("details.flip[open] .ans button.cite").count() >= 1, "flip card opens with its answer and citation");

// --- search
await page.goto(url + "#find");
await page.fill("#sq", "אמבריולוגיה");
await page.waitForTimeout(100);
check(await page.locator(".hit").count() >= 1, "search finds lesson text");

// --- viewer without a PDF: asks for the right source
await page.goto(url + "#read-course");
await page.waitForTimeout(100);
await page.locator("button.cite").first().click();
await page.waitForTimeout(200);
check(await page.locator("#pdfv.open").count() === 1 && (await page.innerText("#pvBody")).includes("SYL"), "tapping a citation opens the viewer and asks for that source");
await page.click("#pvClose");

// --- viewer with the user's PDFs (optional, never in CI: the PDFs are not in the repo)
if (process.env.SOURCE_PDFS) {
  for (const pair of process.env.SOURCE_PDFS.split(",")) {
    const [id, file] = pair.split("=");
    await page.goto(url + "#sources");
    await page.waitForTimeout(200);
    await page.setInputFiles(`#f-${id}`, file);
    await page.waitForTimeout(500);
    check(await page.locator(`[data-del=${id}]`).count() === 1, `adding the ${id} PDF`);
  }
  await page.goto(url + "#read-course");
  await page.waitForTimeout(200);
  await page.locator("button.cite").nth(3).click();
  await page.waitForSelector("#pvBody canvas", { timeout: 15000 }).catch(() => {});
  check(await page.locator("#pvBody canvas").count() === 1 && await page.locator(".hl").count() > 0, "viewer opens the page with the passage highlighted");
  if (process.env.SOURCE_PDFS.includes("EMB=")) {
    await page.goto(url + "#read-fetus");
    await page.waitForTimeout(200);
    const ck = await page.locator(".sec button.cite").first().getAttribute("data-ck");
    await page.locator(".sec button.cite").first().click();
    await page.waitForSelector("#pvBody canvas", { timeout: 20000 }).catch(() => {});
    const want = ck.split("|")[1];
    check((await page.innerText("#pvNum")).includes("p. " + want) && await page.locator(".hl.f").count() > 0,
      "book citation opens its printed page (" + want + ") with the passage highlighted");
  }
}

check(!errors.length, "no script errors " + JSON.stringify(errors));
await browser.close();
server.close();
console.log(`\n${failures.length} failure(s)`);
process.exit(failures.length ? 1 : 0);
