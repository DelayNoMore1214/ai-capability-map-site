#!/usr/bin/env node
/**
 * 卡片-路径映射自检
 * 用法：node tools/check-cardmap.js  （在 ai-capability-map-site/ 下执行）
 * 退出码：0 全部通过；1 存在问题
 *
 * 检查四项（缺一都会让卡片「看得见但点不动」）：
 *   1. 每层卡片数 == skillIds 该层数组长度（漏登记 → 无编号、无链接）
 *   2. 每个 ID 在 learning-path.html 里真实存在（否则点进去 404）
 *   3. 每个 ID 有 <symbol id="i-{ID}">（否则图标空白）
 *   4. 每个 ID 在 learning-path.html 的 catalog 里（否则上一篇/下一篇跳过它）
 */
const fs = require('fs');
const path = require('path');

const dir = process.argv[2] || path.join(__dirname, '..');
const SECTIONS = ['foundation', 'skills', 'product', 'business', 'efficiency', 'income'];
const STANDALONE = new Set(['l2-agent']); // 独立深潜页，不在 paths 内属正常

const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const md = html.match(/var skillIds\s*=\s*\{([\s\S]*?)\n\s*\};/);
if (!md) {
  console.log('FAIL 找不到 skillIds 对象定义（是否被改成了数组或换了变量名？）');
  process.exit(1);
}

const map = {};
md[1].replace(/(\w+)\s*:\s*\[([^\]]*)\]/g, (_, k, v) => {
  map[k] = v.split(',').map(s => s.trim().replace(/['"]/g, '')).filter(Boolean);
});

const symbols = new Set((html.match(/symbol id="i-[a-z0-9-]+"/g) || []).map(s => s.slice(13, -1)));

const lp = fs.readFileSync(path.join(dir, 'ai-capability-learning-path.html'), 'utf8');
const paths = new Set((lp.match(/'(l[1-6]-[a-z-]+)':P\(/g) || []).map(s => s.slice(1, s.indexOf("'", 1))));
const catalog = new Set();
(lp.match(/\['(l[1-6]-[a-z-]+)','/g) || []).forEach(s => catalog.add(s.slice(2, -3)));

let bad = 0;
SECTIONS.forEach(id => {
  const at = html.indexOf('id="' + id + '"');
  if (at < 0) { console.log(id.padEnd(11), 'FAIL 找不到 section'); bad++; return; }
  const end = html.indexOf('</section>', at);
  const cards = (html.slice(at, end).match(/class="feature-card/g) || []).length;
  const ids = map[id] || [];
  const errs = [];
  if (cards !== ids.length) errs.push(`数量 ${cards}≠${ids.length}`);
  const noPath = ids.filter(x => !paths.has(x) && !STANDALONE.has(x));
  if (noPath.length) errs.push('无路径:' + noPath.join(','));
  const noSym = ids.filter(x => !symbols.has(x));
  if (noSym.length) errs.push('无symbol:' + noSym.join(','));
  const noCat = ids.filter(x => !catalog.has(x));
  if (noCat.length) errs.push('无catalog:' + noCat.join(','));
  if (errs.length) bad++;
  console.log(id.padEnd(11), errs.length ? 'FAIL  ' + errs.join(' | ') : 'OK   ' + ids.length + ' 项');
});

console.log('---');
console.log(`卡片 ${Object.values(map).reduce((a, b) => a + b.length, 0)} | 路径 ${paths.size} | symbol ${symbols.size} | catalog ${catalog.size}`);
if (bad) {
  console.log(`检出 ${bad} 层问题`);
  process.exit(1);
}
console.log('全部通过');
