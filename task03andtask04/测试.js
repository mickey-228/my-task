//* ==========================
 /* 日志打点模板（带你的 Markdown→HTML 逻辑）
 * ========================== */

// 0. 配置开关
const LOG_LABEL = 'markdown2html';
const ENABLE_CSV  = true;

// 1. 秒表小工具
const now = () => performance.now
  ? performance.now()
  : require('perf_hooks').performance.now();

// 2. 记分员
const Log = {
  start: 0,
  points: [],
  mark(name) {
    const t = now();
    this.points.push({ name, time: t });
    console.log(`[${name}] 打点: ${(t - this.start).toFixed(2)} ms`);
  },
  end() {
    const total = now() - this.start;
    console.log(`[${LOG_LABEL}] 总耗时: ${total.toFixed(2)} ms`);
    if (ENABLE_CSV) {
      const head = 'stage,relative(ms)';
      const rows = this.points.map(p => `${p.name},${(p.time - this.start).toFixed(2)}`);
      console.log('\n—— CSV ——');
      console.log([head, ...rows, `total,${total.toFixed(2)}`].join('\n'));
    }
  }
};

// 3. 起跑
console.log(`\n====== ${LOG_LABEL} 开始 ======`);
Log.start = now();

/* ----------------------------------------------------------
 *  ① 初始化：读文件
 * ---------------------------------------------------------- */
Log.mark('init');

const fs = require('fs');
const jsonData = fs.readFileSync('mock_data_02.json', 'utf-8');
const data = JSON.parse(jsonData);

/* ----------------------------------------------------------
 *  ② 全量生成：Markdown→HTML 核心逻辑
 * ---------------------------------------------------------- */
Log.mark('generate');

// 你的所有函数原封不动拷过来
function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, m => map[m]);
}
function parseMarkdown(markdown) {
  let html = markdown;
  html = html.replace(/```(\w+)?\s*([\s\S]*?)```/g, (match, lang, code) => {
    return `<pre><code>${escapeHtml(code.trim())}</code></pre>`;
  });
  html = html.replace(/^#{1,6}\s+(.*)$/gim, (match, content) => {
    const level = match.match(/^#+/)[0].length;
    return `<h${level}>${content.trim()}</h${level}>`;
  });
  html = html.replace(/^\s*[-*+]\s+(.*?)(?=\n|$)/gim, '<li>$1</li>');
  html = html.replace(/^\s*\d+\.\s+(.*?)(?=\n|$)/gim, '<li>$1</li>');
  html = html.replace(/(<li>.*?<\/li>)+/gs, '<ul>$&</ul>');
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  html = html.replace(/_(.*?)_/g, '<em>$1</em>');
  html = html.replace(/`(.*?)`/g, '<code>$1</code>');
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  html = html.replace(/\n{2,}/g, '</p><p>');
  html = html.replace(/^(.+)$/gm, '<p>$1</p>');
  html = html.replace(/<p>\s*<\/p>/g, '');
  html = html.replace(/<p>(<h\d.*?>)<\/p>/g, '$1');
  html = html.replace(/<p>(<ul.*?>)<\/p>/g, '$1');
  html = html.replace(/<p>(<\/ul>)<\/p>/g, '$1');
  html = html.replace(/<p>(<pre.*?>)/g, '$1');
  html = html.replace(/(<\/pre>)<\/p>/g, '$1');
  html = html.replace(/<p>(<code.*?>)/g, '$1');
  html = html.replace(/(<\/code>)<\/p>/g, '$1');
  return html;
}
function generateFileName(title) {
  return title
    .replace(/[^\w\u4e00-\u9fa5]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '') + '.html';
}
function generateCatalogItems(data, currentTitle) {
  return data
    .filter(item => item.title && item.content)
    .map(item => {
      const fileName = generateFileName(item.title);
      const activeClass = item.title === currentTitle ? ' active' : '';
      return `<div class="node${activeClass}"><a href="${fileName}">${escapeHtml(item.title)}</a></div>`;
    })
    .join('');
}

// 核心循环：生成 HTML 字符串 + 写文件
try {
  data.forEach(element => {
    if (!element.title || !element.content) {
      console.warn('Skipping element with missing title or content:', element);
      return;
    }
    const catalogItems = generateCatalogItems(data, element.title);
    const htmlContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(element.title)}</title>
  <link rel="stylesheet" href="./惠惠惠的个人知识库.css">
</head>
<body>
<div class="bar">
  <div class="logo-container">
    <a class="logo">惠惠惠的个人知识库</a>
  </div>
</div>
<div class="container">
  <div class="catalog">${catalogItems}</div>
  <div class="content">
    <div class="content-display-area">
      <h1>${escapeHtml(element.title)}</h1>
      <div class="content-main">${parseMarkdown(element.content)}</div>
    </div>
  </div>
</div>
<script src="知识库.js"></script>
</body>
</html>`;
    const htmlFileName = generateFileName(element.title);
    fs.writeFileSync(htmlFileName, htmlContent, 'utf-8');
  });
  console.log('HTML files generated successfully.');
} catch (error) {
  console.error('Error generating HTML files:', error);
}

/* ----------------------------------------------------------
 *  ③ 写入阶段（已在循环里完成，无需额外操作）
 * ---------------------------------------------------------- */
Log.mark('write');   // 只是打个点，表示“写入”结束

// 4. 冲线
Log.end();
