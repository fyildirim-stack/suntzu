#!/usr/bin/env node
// Kullanım: node denetle.cjs URL [URL...] [--cikti KLASOR]
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
let out = "denetim";
const i = args.indexOf("--cikti");
if (i >= 0) out = args.splice(i, 2)[1];
if (!args.length || !out) {
  console.error("Kullanım: node denetle.cjs URL [URL...] [--cikti KLASOR]");
  process.exit(2);
}

function inspect() {
  const found = { HATA: new Set(), UYARI: new Set() };
  const name = el => {
    const c = typeof el.className === "string" && el.className.trim();
    const t = (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 30);
    return el.tagName.toLowerCase() + (c ? "." + c.split(/\s+/).join(".") : "") + (t ? ` "${t}"` : "");
  };
  // Tarayıcının her renk biçimini sRGB'ye çevirmesi için tuval kullanılır.
  const cx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 })
    .getContext("2d", { willReadFrequently: true });
  const rgba = s => {
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = s; cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  };
  const over = (a, b) => [0, 1, 2].map(k => a[k] * a[3] + b[k] * (1 - a[3])).concat(1);
  const lum = c => {
    const v = c.slice(0, 3).map(x => (x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  };
  const visible = el => {
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  };

  const vw = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > vw + 1)
    found.HATA.add(`yatay taşma: içerik ${document.documentElement.scrollWidth}px, ekran ${vw}px`);

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!walker.currentNode.data.trim() || seen.has(el) || el.closest("script,style,noscript,svg")) continue;
    seen.add(el);
    if (!visible(el)) continue;
    const cs = getComputedStyle(el);
    const size = parseFloat(cs.fontSize);
    if (size < 11) found.UYARI.add(`yazı ${size.toFixed(1)}px: ${name(el)}`);
    if (el.closest(":disabled,[aria-disabled=true]")) continue;
    // Zeminleri ve saydamlığı dıştan içe birleştir.
    const chain = [];
    for (let e = el; e; e = e.parentElement) chain.unshift(e);
    let bg = [255, 255, 255, 1], alpha = 1, image = false;
    for (const e of chain) {
      const s = getComputedStyle(e), c = rgba(s.backgroundColor);
      alpha *= parseFloat(s.opacity);
      if (c[3] > 0.99) image = false;
      if (s.backgroundImage !== "none") image = true;
      c[3] *= alpha;
      bg = over(c, bg);
    }
    if (image) { found.UYARI.add(`görsel zemin, karşıtlığı elle bak: ${name(el)}`); continue; }
    const fg = rgba(cs.color); fg[3] *= alpha;
    const a = lum(over(fg, bg)), b = lum(bg);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const large = size >= 24 || (size >= 18.66 && +cs.fontWeight >= 700);
    const need = large ? 3 : 4.5;
    if (ratio < need) found.HATA.add(`karşıtlık ${ratio.toFixed(2)}:1 (gereken ${need}): ${name(el)}`);
  }

  document.querySelectorAll("a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button]").forEach(el => {
    if (!visible(el) || el.disabled) return;
    if (el.matches("a") && getComputedStyle(el).display === "inline" && el.closest("p,li,blockquote")) return;
    // Etiketi olan denetimde etiketin alanı da tıklanır.
    const boxes = [el, ...(el.labels || [])].map(e => e.getBoundingClientRect());
    const w = Math.max(...boxes.map(r => r.width)), h = Math.max(...boxes.map(r => r.height));
    const text = `dokunma alanı ${Math.round(w)}×${Math.round(h)}px: ${name(el)}`;
    if (w < 24 || h < 24) found.HATA.add(text);
    else if (w < 44 || h < 44) found.UYARI.add(text);
  });
  return { HATA: [...found.HATA], UYARI: [...found.UYARI] };
}

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const jobs = args.flatMap((url, n) => [320, 768, 1440].map(async width => {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    try {
      const res = await page.goto(url, { waitUntil: "load", timeout: 30000 });
      if (res && !res.ok()) throw new Error(`HTTP ${res.status()}`);
      await page.evaluate(() => {
        document.getAnimations().forEach(a => {
          if (a.effect.getComputedTiming().endTime !== Infinity) a.finish();
        });
      });
      const shot = path.join(out, `${n + 1}-${width}.png`);
      await page.screenshot({ path: shot, fullPage: true });
      return { url, width, shot, ...(await page.evaluate(inspect)) };
    } catch (e) {
      return { url, width, shot: "yok", HATA: [`sayfa denetlenemedi: ${e.message}`], UYARI: [] };
    } finally {
      await page.close();
    }
  }));
  const results = await Promise.all(jobs);
  await browser.close();
  let errors = 0;
  for (const r of results) {
    errors += r.HATA.length;
    console.log(`\n${r.url} @ ${r.width}px (${r.shot})`);
    for (const k of ["HATA", "UYARI"]) r[k].forEach(m => console.log(`  ${k}: ${m}`));
    if (!r.HATA.length && !r.UYARI.length) console.log("  sorun yok");
  }
  console.log(`\nToplam hata: ${errors}`);
  process.exit(errors ? 1 : 0);
})();
