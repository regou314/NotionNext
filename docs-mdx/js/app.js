// docs-mdx 阅读器（零构建）。与老文档系统共用同一套 docs/content/*.md 与 menu.json（单一事实来源）。
const SITE = {
  name: 'SoftCircle 文档',
  base: location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/'),
};
const CONTENT_BASE = '../docs/content/';   // 复用老系统的内容目录
const MENU_URL = CONTENT_BASE + 'menu.json';
const SEARCH_URL = SITE.base + 'search-index.json';

let menu = [];
let menuPath = {};      // path -> 标题（用于 JSON-LD / document.title）
let searchIndex = [];
let markedReady = false;

/* ---------- Markdown 引擎 ---------- */
function configureMarked() {
  if (markedReady || typeof marked === 'undefined') return;
  marked.setOptions({ gfm: true, breaks: false });
  markedReady = true;
}
function waitMarked(timeout = 8000) {
  return new Promise((res, rej) => {
    if (typeof marked !== 'undefined') return res();
    const t0 = Date.now();
    const iv = setInterval(() => {
      if (typeof marked !== 'undefined') { clearInterval(iv); res(); }
      else if (Date.now() - t0 > timeout) { clearInterval(iv); rej(new Error('Markdown 引擎未加载，请检查依赖文件')); }
    }, 50);
  });
}

/* ---------- 工具 ---------- */
function slugify(s) {
  return String(s).toLowerCase().trim()
    .replace(/[^\w一-龥]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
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
function firstParagraph(body) {
  for (const raw of body.split('\n')) {
    const l = raw.trim();
    if (!l || l.startsWith('#')) continue;
    const t = l.replace(/[#*`_>\[\]\(\)!]/g, '').trim();
    if (t) return t.slice(0, 120);
  }
  return '';
}
function firstH1(body) {
  const m = body.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : '';
}

/* ---------- 主题 ---------- */
function initTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeBtn();
}
function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeBtn();
}
function updateThemeBtn() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀ 亮色' : '🌙 暗色';
}

/* ---------- 侧边栏（直接消费 menu.json） ---------- */
function buildSidebar(nodes, parentEl) {
  nodes.forEach(node => {
    const li = document.createElement('li');
    const hasChildren = node.children && node.children.length;
    if (hasChildren) {
      // 所有父节点统一渲染为可折叠 <details>，标题右侧带箭头 chevron
      const details = document.createElement('details');
      details.className = 'nav-group';
      details.open = true;
      const summary = document.createElement('summary');
      if (node.path) {
        // 分组自己也拥有页面：标题是可点击链接，点它跳页面；点箭头才展开/收起
        const a = document.createElement('a');
        a.className = 'nav-group-link';
        a.href = '#' + node.path;
        a.textContent = node.title;
        a.dataset.path = node.path;
        a.addEventListener('click', (e) => {
          e.preventDefault();                 // 取消默认跳转与 details 折叠
          location.hash = '#' + node.path;
          closeSidebarMobile();
        });
        summary.appendChild(a);
      } else {
        const span = document.createElement('span');
        span.className = 'nav-group-label';
        span.textContent = node.title;
        summary.appendChild(span);
      }
      details.appendChild(summary);
      const ul = document.createElement('ul');
      ul.className = 'nav-group-list';
      buildSidebar(node.children, ul);
      details.appendChild(ul);
      li.appendChild(details);
    } else {
      const a = document.createElement('a');
      a.className = 'nav-link';
      a.href = '#' + node.path;
      a.textContent = node.title;
      a.dataset.path = node.path;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        location.hash = '#' + node.path;
        closeSidebarMobile();
      });
      li.appendChild(a);
    }
    parentEl.appendChild(li);
  });
}
function setActive(path) {
  document.querySelectorAll('.nav-link, .nav-group-link').forEach(a => {
    a.classList.toggle('active', a.dataset.path === path);
  });
}

/* ---------- 页内目录 TOC ---------- */
function buildTOC() {
  const tocEl = document.getElementById('toc');
  const wrap = tocEl.closest('.toc-wrap');
  tocEl.innerHTML = '';
  const heads = document.querySelectorAll('#content h2, #content h3, #content h4');
  if (!heads.length) { wrap.style.display = 'none'; return; }
  wrap.style.display = '';
  heads.forEach((h, i) => {
    if (!h.id) h.id = 'h-' + slugify(h.textContent) + '-' + i;
    const li = document.createElement('li');
    li.className = 'toc-' + h.tagName.toLowerCase();
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = h.textContent;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      h.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    li.appendChild(a);
    tocEl.appendChild(li);
  });
}

/* ---------- JSON-LD（结构化数据，agent 可读） ---------- */
function setJsonLd(page) {
  let el = document.getElementById('page-jsonld');
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'page-jsonld';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    description: page.description,
    url: location.href,
    isPartOf: { '@type': 'WebSite', name: SITE.name, url: location.origin + SITE.base },
  });
}

/* ---------- 搜索 ---------- */
function initSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.style.display = 'none'; results.innerHTML = ''; return; }
    const hits = searchIndex
      .filter(p => p.title.toLowerCase().includes(q) || (p.text || '').toLowerCase().includes(q))
      .slice(0, 10);
    results.innerHTML = '';
    hits.forEach(p => {
      const a = document.createElement('a');
      a.className = 'search-hit';
      a.href = '#' + p.path;
      a.innerHTML = `<span class="search-hit-title">${p.title}</span><span class="search-hit-desc">${p.description || ''}</span>`;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        location.hash = '#' + p.path;
        results.style.display = 'none';
        results.innerHTML = '';
        input.value = '';
      });
      results.appendChild(a);
    });
    results.style.display = hits.length ? 'block' : 'none';
  });
  document.addEventListener('click', (e) => {
    if (!results.contains(e.target) && e.target !== input) results.style.display = 'none';
  });
}

/* ---------- 路由 / 渲染 ---------- */
async function loadPage(path) {
  try {
    configureMarked();
    await waitMarked();
    const res = await fetch(CONTENT_BASE + path);
    if (!res.ok) throw new Error('页面加载失败 (' + res.status + ')');
    const { fm, body } = parseFm(await res.text());
    const contentEl = document.getElementById('content');
    contentEl.innerHTML = marked.parse(body);
    // 图片懒加载 + 异步解码：首屏只加载可见图，滚动到才加载（对含大图的页尤其重要）
    contentEl.querySelectorAll('img').forEach(img => {
      img.loading = 'lazy';
      img.decoding = 'async';
    });
    const title = menuPath[path] || fm.title || firstH1(body) || '文档';
    const description = fm.description || firstParagraph(body) || '';
    document.title = title + ' · ' + SITE.name;
    buildTOC();
    if (typeof hljs !== 'undefined') {
      document.querySelectorAll('#content pre code').forEach(b => {
        if (typeof hljs.highlightElement === 'function') hljs.highlightElement(b);
      });
    }
    setActive(path);
    setJsonLd({ title, description });
    window.scrollTo({ top: 0 });
  } catch (err) {
    document.getElementById('content').innerHTML =
      `<div class="error-box">${err.message}<br>请确认 <code>docs/content/</code> 下的文档与 menu.json 存在。</div>`;
  }
}

function firstPagePath(nodes) {
  for (const n of nodes) {
    if (n.path) return n.path;
    if (n.children && n.children.length) {
      const s = firstPagePath(n.children);
      if (s) return s;
    }
  }
  return 'quick-start.md';
}

function route() {
  const hash = location.hash.replace(/^#\/?/, '').trim();
  if (!hash) {
    location.replace('#' + firstPagePath(menu));
    return;
  }
  loadPage(hash);
}

function closeSidebarMobile() {
  if (window.innerWidth <= 768) document.body.classList.remove('sidebar-open');
}

/* ---------- 初始化 ---------- */
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  document.getElementById('menu-toggle').addEventListener('click', () => {
    document.body.classList.toggle('sidebar-open');
  });

  try {
    const [m, s] = await Promise.all([
      fetch(MENU_URL).then(r => r.json()),
      fetch(SEARCH_URL).then(r => r.json()),
    ]);
    menu = m.menu || m;
    searchIndex = s;
    menuPath = {};
    (function index(nodes) {
      nodes.forEach(n => { if (n.path) menuPath[n.path] = n.title; if (n.children) index(n.children); });
    })(menu);
  } catch (e) {
    document.getElementById('content').innerHTML =
      `<div class="error-box">无法加载 menu.json / search-index.json，请先运行 <code>node scripts/gen.mjs</code>。</div>`;
    return;
  }

  buildSidebar(menu, document.getElementById('sidebar-menu'));
  initSearch();
  window.addEventListener('hashchange', route);
  route();
});
