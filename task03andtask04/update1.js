const crypto = require("crypto");
const fs = require("fs");

const STATE_FILE = "mock_data_06.json";

// 防止 markdown 中输出的特殊字符破坏 HTML 结构。
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };

  return text.replace(/[&<>"']/g, (m) => map[m]);
}

// 简化的 Markdown 转 HTML（只支持常见语法）。
function parseMarkdown(markdown) {
  let html = markdown;

  html = html.replace(/```(\w+)?\s*([\s\S]*?)```/g, (match, lang, code) => {
    const cleanCode = escapeHtml(code.trim());
    return `<pre><code>${cleanCode}</code></pre>`;
  });
  html = html.replace(/^#{1,6}\s+(.*)$/gim, (match, content) => {
    const level = match.match(/^#+/)[0].length;
    return `<h${level}>${content.trim()}</h${level}>`;
  });
  html = html.replace(/^\s*[-*+]\s+(.*?)(?=\n|$)/gim, "<li>$1</li>");
  html = html.replace(/^\s*\d+\.\s+(.*?)(?=\n|$)/gim, "<li>$1</li>");
  html = html.replace(/(<li>.*?<\/li>)+/gs, "<ul>$&</ul>");
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/__(.*?)__/g, "<strong>$1</strong>");
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");
  html = html.replace(/_(.*?)_/g, "<em>$1</em>");
  html = html.replace(/`(.*?)`/g, "<code>$1</code>");
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
  html = html.replace(/\n{2,}/g, "</p ><p>");
  html = html.replace(/^(.+)$/gm, "<p>$1</p >");
  html = html.replace(/<p>\s*<\/p>/g, "");
  html = html.replace(/<p>(<h\d.*?>)<\/p>/g, "$1");
  html = html.replace(/<p>(<ul.*?>)<\/p>/g, "$1");
  html = html.replace(/<p>(<\/ul>)<\/p>/g, "$1");
  html = html.replace(/<p>(<pre.*?>)/g, "$1");
  html = html.replace(/(<\/pre>)<\/p>/g, "$1");

  return html;
}

// 统一 article 文件命名规则。
function generateFileName(id) {
  return `article_${id}.html`;
}

// 渲染目录列表，当前正在查看的条目会加 active 类。
function generateCatalogItems(data, currentTitle) {
  const items = Array.isArray(data) ? data : Object.values(data);
  return items
    .filter((item) => item.title && item.content)
    .map((item) => {
      const fileName = generateFileName(item.id);
      const activeClass = item.title === currentTitle ? " active" : "";
      return `<div class="node${activeClass}"><a href="${fileName}">${escapeHtml(
        item.title
      )}</a ></div>`;
    })
    .join("");
}

// 读取保存的 hash 状态。
function loadState() {
  if (!fs.existsSync(STATE_FILE)) {
    return {};
  }

  return JSON.parse(fs.readFileSync(STATE_FILE, "utf-8"));
}

// 把当前 hash 基线写回文件，为下次运行提供对比。
function saveState(state) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), "utf-8");
}

// 按照标准模板生成单条文章的 HTML。
function buildArticleHtml(newItem, catalogItems) {
  return `<!DOCTYPE html>
    <html lang="zh-CN">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${escapeHtml(newItem.title)}</title>
      <link rel="stylesheet" href="./惠惠惠的个人知识库.css">
    </head>
    <body> 
    <div class="bar">
       <div class="logo-container">
        <a class="logo">惠惠惠的个人知识库</a >
      </div> 
      </div>
    <div class="container">
      <div class="catalog">
        ${catalogItems}
      </div>
      <div class="content">
        <div class="content-display-area">
          <h1>${escapeHtml(newItem.title)}</h1>
          <div class="content-main">
            ${parseMarkdown(newItem.content)}
          </div>
        </div>
      </div>
    </div>
    <script src="知识库.js"></script>
    </body>
    </html>`;
}

// 比较新旧 hash 状态，仅对变更条目重新写 HTML。
function incrementalGenerate() {
  const dataNew = JSON.parse(fs.readFileSync("mock_data_04.json", "utf-8"));
  const previousState = loadState();
  const normalizedData = {};
  const nextState = {};

  // 归一化每条新数据：确保有 id 并附带 hash，便于后续比较。
  Object.entries(dataNew).forEach(([key, item], idx) => {
    const id = item.id || idx + 1;
    const hash = crypto.createHash("md5").update(JSON.stringify(item)).digest("hex");
    normalizedData[id] = {
      ...item,
      id,
      hash,
    };
    nextState[id] = { id, hash };
  });

  let generatedCount = 0;
  let deletedCount = 0;

  // 删除数据中已经移除的旧页面。
  Object.entries(previousState).forEach(([id, oldEntry]) => {
    if (!nextState[id]) {
      const oldFileName = generateFileName(oldEntry.id);
      if (fs.existsSync(oldFileName)) {
        fs.unlinkSync(oldFileName);
        deletedCount++;
      }
    }
  });

  // 仅对新增或内容变化的条目生成 HTML。
  Object.values(normalizedData).forEach((newItem) => {
    const prevEntry = previousState[newItem.id];
    if (!prevEntry || prevEntry.hash !== newItem.hash) {
      const catalogItems = generateCatalogItems(normalizedData, newItem.title);
      const htmlContent = buildArticleHtml(newItem, catalogItems);
      const htmlFileName = generateFileName(newItem.id);
      fs.writeFileSync(htmlFileName, htmlContent, "utf-8");
      generatedCount++;
    }
  });

  // 提前保存最新哈希，以便下次执行有基线。
  saveState(nextState);

  // 没有任何变化时直接提示并退出。
  if (!generatedCount && !deletedCount) {
    console.log("未检测到数据变更，跳过编译");
    return;
  }

  const summary = [];
  // 汇总这次执行生成/删除的页面数，用于日志输出。
  if (generatedCount) {
    summary.push(`生成/更新 ${generatedCount} 个页面`);
  }
  if (deletedCount) {
    summary.push(`删除 ${deletedCount} 个页面`);
  }
  console.log(`增量编译完成：${summary.join("，")}`);
}

console.time("更新时间");
incrementalGenerate();
console.timeEnd("更新时间");