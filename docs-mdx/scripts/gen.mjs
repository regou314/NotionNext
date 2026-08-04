// 生成 Nimbus 风格 agent surfaces（一次性）。直接复用老文档系统的 docs/content/menu.json + 扁平 .md，不另存内容。
// 用法：node docs-mdx/scripts/gen.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');                 // docs-mdx
const SRC = path.resolve(ROOT, '..', 'docs', 'content');     // 与老系统共用
const BASE = 'https://softcircle.cn/docs/content';          // 原始 .md 公开可抓（agent 直接读）

function parseFm(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { fm: {}, body: raw };
  const fm = {};
  m[1].split('\n').forEach(line => {
    const idx = line.indexOf(':');
    if (idx === -1) return;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    try { val = JSON.parse(val); } catch { /* 保持字符串 */ }
    fm[key] = val;
  });
  return { fm, body: raw.slice(m[0].length).replace(/^\n+/, '') };
}
function stripMd(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function firstParagraph(body) {
  for (const raw of body.split('\n')) {
    const l = raw.trim();
    if (!l || l.startsWith('#')) continue;
    const t = l.replace(/[#*`_>\[\]\(\)!]/g, '').trim();
    if (t) return t.slice(0, 120);
  }
  return '';
}

const menu = JSON.parse(fs.readFileSync(path.join(SRC, 'menu.json'), 'utf8')).menu;

// 遍历 menu.json，收集所有真实页面（与老系统一致；孤儿 cooperration.md 不在 menu 中，自然不包含）
const pages = [];
(function walk(nodes) {
  nodes.forEach(n => {
    if (n.path) {
      const raw = fs.readFileSync(path.join(SRC, n.path), 'utf8');
      const { fm, body } = parseFm(raw);
      pages.push({
        path: n.path,
        title: n.title,
        description: fm.description || firstParagraph(body) || n.title,
        text: stripMd(body),
        body,
      });
    }
    if (n.children) walk(n.children);
  });
})(menu);

console.log('生成 agent surfaces（共用 docs/content）...');

// 1) search-index.json
fs.writeFileSync(
  path.join(ROOT, 'search-index.json'),
  JSON.stringify(pages.map(p => ({ path: p.path, title: p.title, description: p.description, text: p.text })), null, 2),
  'utf8'
);
console.log('  ✓ search-index.json');

// 2) llms.txt（链接到公开的原始 .md）
let llms = `# SoftCircle 文档（MD 版）\n\n`;
llms += `> 由 Nimbus 思路轻量复刻生成，与老文档系统共用同一套 Markdown 源，每页均直接可读。\n\n`;
llms += `## Pages\n`;
for (const p of pages) {
  llms += `- [${p.title}](${BASE}/${p.path})\n`;
}
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llms, 'utf8');
console.log('  ✓ llms.txt');

// 3) llms-full.txt（全量语料，字节级确定）
let full = `# SoftCircle 文档（MD 版）— 全量语料\n\n`;
for (const p of pages) {
  full += `# ${p.title}\n\n`;
  full += `url: ${BASE}/${p.path}\n\n`;
  full += p.body.replace(/\s+$/, '') + '\n\n';
  full += `---\n\n`;
}
fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), full, 'utf8');
console.log('  ✓ llms-full.txt');

console.log('agent surfaces 生成完成，共', pages.length, '页（源：docs/content）。');
