/*
 * Google Play のストア画像を 15 言語分つくる（fastlane/metadata/android/<locale>/images/ に出力）
 *
 *   node tools/store-localize.js
 *
 * - スクリーンショット：docs/store/<ja|en>-*.png（tools/store-shots.js で撮影）の上に、
 *   その言語のキャプションの帯を付けた 1080×1920。キャプションは tools/store-locales.js
 * - フィーチャーグラフィック（1024×500）：tools/store-titles.json に、Google Play に登録済みの
 *   その言語のタイトルがあるときだけ作る（タイトルを推測で作らない）
 *   例: { "ja-JP": "犬も歩けば鏡に当たる - 鏡の迷路脱出ゲーム", "en-US": "...", ... }
 * 文字の並べ替え（アラビア語の右から左）と結合（タイ語・アラビア語）はブラウザに任せる。
 * 必要なフォント: fonts-noto-core / fonts-noto-cjk（Noto Sans, CJK, Thai, Arabic）
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { SHOTS, LOCALES, fontFor, gameLang } = require('./store-locales');

const ROOT = path.join(__dirname, '..');
const STORE = path.join(ROOT, 'docs', 'store');
const OUT = path.join(ROOT, 'fastlane', 'metadata', 'android');
const TITLES = path.join(__dirname, 'store-titles.json');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dataUrl = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');

function shotHtml(locale, caption, img) {
  const f = fontFor(locale);
  return `<!doctype html><html lang="${f.lang}" dir="${f.dir}"><head><meta charset="utf-8"><style>
    html, body { margin: 0; width: 1080px; height: 1920px; overflow: hidden; }
    body { background: radial-gradient(ellipse at 50% 30%, #3a3f8a 0%, #1a1640 55%, #0b0914 100%); font-family: ${f.family}; }
    .band { position: absolute; left: 0; right: 0; top: 0; height: 380px; display: flex; align-items: center; justify-content: center; padding: 0 70px; box-sizing: border-box; }
    .cap { color: #fff; font-weight: 800; text-align: center; line-height: 1.32; white-space: pre-line; text-wrap: balance; word-break: keep-all; overflow-wrap: normal; text-shadow: 0 4px 0 rgba(0,0,0,.45), 0 0 28px rgba(120,140,255,.35); }
    .cap::after { content: ''; display: block; width: 120px; height: 8px; margin: 26px auto 0; border-radius: 4px; background: linear-gradient(90deg, #ffc456, #ff9a2e); }
    .shot { position: absolute; top: 400px; left: 50%; transform: translateX(-50%); height: 1480px; width: 832px; border-radius: 40px; overflow: hidden;
      border: 6px solid rgba(205, 210, 245, .85); box-shadow: 0 24px 70px rgba(0,0,0,.6), 0 0 0 14px rgba(120, 150, 235, .12); }
    .shot img { width: 100%; height: 100%; display: block; }
  </style></head><body>
    <div class="band"><div class="cap" id="cap">${esc(caption)}</div></div>
    <div class="shot"><img src="${img}"></div>
  </body></html>`;
}

// 帯（幅 940px・高さ 300px）に 2 行までで収まる、いちばん大きい文字サイズにする
async function fitCaption(pg) {
  return pg.evaluate(() => {
    const el = document.getElementById('cap');
    for (let size = 76; size >= 40; size -= 2) {
      el.style.fontSize = size + 'px';
      const lh = parseFloat(getComputedStyle(el).lineHeight);
      const lines = Math.round((el.getBoundingClientRect().height - 34) / lh);
      if (lines <= 2 && el.scrollWidth <= 940) return { size, lines };
    }
    return { size: 40, lines: -1 };
  });
}

function featureHtml(locale, title, bg) {
  const f = fontFor(locale);
  return `<!doctype html><html lang="${f.lang}" dir="${f.dir}"><head><meta charset="utf-8"><style>
    html, body { margin: 0; width: 1024px; height: 500px; overflow: hidden; }
    body { background: url(${bg}) center / cover; font-family: ${f.family}; }
    .shade { position: absolute; inset: 0; background: linear-gradient(${f.dir === 'rtl' ? 270 : 90}deg, rgba(8,6,18,.82) 0%, rgba(8,6,18,.45) 48%, rgba(8,6,18,0) 72%); }
    .t { position: absolute; top: 50%; transform: translateY(-50%); ${f.dir === 'rtl' ? 'right' : 'left'}: 48px; width: 560px; font-weight: 800; line-height: 1.18;
      background: linear-gradient(180deg, #fff6d6 0%, #ffc456 55%, #ff9a2e 100%); -webkit-background-clip: text; background-clip: text; color: transparent;
      filter: drop-shadow(0 4px 0 rgba(60,20,0,.85)) drop-shadow(0 0 18px rgba(0,0,0,.7)); }
  </style></head><body><div class="shade"></div><div class="t" id="t">${esc(title)}</div></body></html>`;
}

async function fitTitle(pg) {
  return pg.evaluate(() => {
    const el = document.getElementById('t');
    for (let size = 80; size >= 32; size -= 2) {
      el.style.fontSize = size + 'px';
      if (el.getBoundingClientRect().height <= 330 && el.scrollWidth <= 560) return size;
    }
    return 32;
  });
}

(async () => {
  const titles = fs.existsSync(TITLES) ? JSON.parse(fs.readFileSync(TITLES, 'utf8')) : {};
  const browser = await chromium.launch();
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  const report = [];
  for (const [locale, caps] of Object.entries(LOCALES)) {
    if (caps.length !== SHOTS.length) throw new Error(`${locale}: captions ${caps.length} != shots ${SHOTS.length}`);
    const dir = path.join(OUT, locale, 'images', 'phoneScreenshots');
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    const fits = [];
    for (let i = 0; i < SHOTS.length; i++) {
      const src = path.join(STORE, `${gameLang(locale)}-${SHOTS[i]}.png`);
      await pg.setViewportSize({ width: 1080, height: 1920 });
      await pg.setContent(shotHtml(locale, caps[i], dataUrl(src)), { waitUntil: 'load' });
      await pg.evaluate(() => document.fonts.ready);
      const fit = await fitCaption(pg);
      if (fit.lines < 0) throw new Error(`${locale} #${i + 1}: caption does not fit: ${caps[i]}`);
      fits.push(fit.size);
      await pg.screenshot({ path: path.join(dir, `${i + 1}.png`) });
    }
    // フィーチャーグラフィック：登録済みタイトルがあるときだけ
    let feature = false;
    if (titles[locale]) {
      await pg.setViewportSize({ width: 1024, height: 500 });
      await pg.setContent(featureHtml(locale, titles[locale], dataUrl(path.join(STORE, 'feature-bg.png'))), { waitUntil: 'load' });
      await pg.evaluate(() => document.fonts.ready);
      await fitTitle(pg);
      await pg.screenshot({ path: path.join(OUT, locale, 'images', 'featureGraphic.png') });
      feature = true;
    }
    report.push(`${locale}: screenshots ${SHOTS.length} (caption ${fits.join('/')}px), featureGraphic ${feature ? 'yes' : 'no (no registered title in tools/store-titles.json)'}`);
  }
  await browser.close();
  console.log(report.join('\n'));
})();
