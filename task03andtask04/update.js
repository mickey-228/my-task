// const fs=require('fs');
// const crypto = require('crypto');

// function escapeHtml(text) {
//   const map = {
//     '&': '&amp;',
//     '<': '&lt;',
//     '>': '&gt;',
//     '"': '&quot;',
//     "'": '&#039;'
//   };

//   return text.replace(/[&<>"']/g, function(m) { return map[m]; });
// }

// function parseMarkdown(markdown) { 
//   let html = markdown;
  
//   // 处理代码块
//   html = html.replace(/```(\w+)?\s*([\s\S]*?)```/g, (match, lang, code) => {
//     const cleanCode = escapeHtml(code.trim());
//     return `<pre><code>${cleanCode}</code></pre>`;
//   });
  
//   // 处理标题
//   html = html.replace(/^#{1,6}\s+(.*)$/gim, (match, content) => {
//     const level = match.match(/^#+/)[0].length;
//     return `<h${level}>${content.trim()}</h${level}>`;
//   });
  
//   // 处理列表
//   html = html.replace(/^\s*[-*+]\s+(.*?)(?=\n|$)/gim, '<li>$1</li>');
//   html = html.replace(/^\s*\d+\.\s+(.*?)(?=\n|$)/gim, '<li>$1</li>');
//   html = html.replace(/(<li>.*?<\/li>)+/gs, '<ul>$&</ul>');
  
//   // 处理粗体和斜体
//   html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
//   html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');
//   html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
//   html = html.replace(/_(.*?)_/g, '<em>$1</em>');
  
//   // 处理行内代码
//   html = html.replace(/`(.*?)`/g, '<code>$1</code>');
  
//   // 处理链接
//   html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  
//   // 处理段落
//   html = html.replace(/\n{2,}/g, '</p><p>');
//   html = html.replace(/^(.+)$/gm, '<p>$1</p>');
  
//   // 清理多余标签
//   html = html.replace(/<p>\s*<\/p>/g, '');
//   html = html.replace(/<p>(<h\d.*?>)<\/p>/g, '$1');
//   html = html.replace(/<p>(<ul.*?>)<\/p>/g, '$1');
//   html = html.replace(/<p>(<\/ul>)<\/p>/g, '$1');
//   html = html.replace(/<p>(<pre.*?>)/g, '$1');
//   html = html.replace(/(<\/pre>)<\/p>/g, '$1');
  
//   return html;
// }

// // function generateFileName(title) {
// //   return title
// //     .replace(/[^\w\u4e00-\u9fa5]/g, '_')
// //     .replace(/_+/g, '_')
// //     .replace(/^_|_$/g, '')
// //     + '.html';
// // }

// function generateFileName(id) {
//   return `article_${id}.html`;
// }

// function generateCatalogItems(data, currentTitle) {
//   return data
//     .filter(item => item.title && item.content)
//     .map(item => {
//       const fileName = generateFileName(item.id);
//       const activeClass = item.title === currentTitle ? ' active' : '';
//       return `<div class="node${activeClass}"><a href="${fileName}">${escapeHtml(item.title)}</a></div>`;
//     })
//     .join('');
// }

// function incrementalGenerate() {
// const arrNew=JSON.parse(fs.readFileSync('mock_data_03.json', 'utf-8'));
// const mock_data_05=JSON.parse(fs.readFileSync('mock_data_05.json', 'utf-8'));
// const newArr=arrNew.map((it,idx)=>({
//   ...it,
//   id:it.id||idx+1,  
//   hash:require('crypto').createHash('md5').update(JSON.stringify(it)).digest('hex'),
// }));

// let updateCount=0;

// mock_data_05.forEach(oldIt => { 
//   const newIt = newArr.find(newIt => newIt.id === oldIt.id);
//   if (!newIt || newIt.hash !== oldIt.hash) {
//       // 旧文件被删除或 hash 变 → 删除旧文件
//       const oldFileName=generateFileName(oldIt.id);
//       if(fs.existsSync(oldFileName)){
//         fs.unlinkSync(oldFileName);
//       }
//       updateCount++;
//     }
// });
// newArr.forEach(it => {
//   const oldId = mock_data_05.find(oldIt => oldIt.id === it.id);
//   if (!oldId||oldId.hash !== it.hash) {
//     updateCount++;
//     const catalogItems = generateCatalogItems(newArr, it.title);
//   const htmlContent = `<!DOCTYPE html>
// <html lang="zh-CN">
// <head>
//   <meta charset="UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <title>${escapeHtml(it.title)}</title>
//   <link rel="stylesheet" href="./惠惠惠的个人知识库.css">
// </head>
// <body> 
// <div class="bar">
//    <div class="logo-container">
//     <a class="logo">惠惠惠的个人知识库</a>
//   </div> 
//   </div>
// <div class="container">
//   <div class="catalog">
//     ${catalogItems}
//   </div>
//   <div class="content">
//     <div class="content-display-area">
//       <h1>${escapeHtml(it.title)}</h1>
//       <div class="content-main">
//         ${parseMarkdown(it.content)}
//       </div>
//     </div>
//   </div>
// </div>
// <script src="知识库.js"></script>
// </body>
// </html>`;
      
//       const htmlFileName = generateFileName(it.id);
//       fs.writeFileSync(htmlFileName, htmlContent, 'utf-8');
//       console.log(`更新了${updateCount}条数据`);
//     }
//   });
// }
// console.time('增量生成');  
// incrementalGenerate();

// console.timeEnd('增量生成');




// ----------------------------------------------------------------------
const crypto = require("crypto");
const fs = require("fs");

const STATE_FILE = "mock_data_05.json";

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

function normalizeArray(arr){
  const map = {};
  const nextState = {};
  arr.forEach((item, idx) => {
    // 保证 id 存在
    const id = item.id ?? idx + 1;
    const hash = crypto.createHash("md5").update(JSON.stringify(item)).digest("hex");
    map[id] = { ...item, id, hash };
    nextState[id] = { id, hash };
  });
  return { map, nextState };
}

function incrementalGenerate(){
  const arrNew = JSON.parse(fs.readFileSync("mock_data_03.json","utf-8"));
  if(!Array.isArray(arrNew)) throw new Error("源数据必须是数组");

  const previousState = loadState();
  const { map: normalizedData, nextState } = normalizeArray(arrNew);

  let generated = 0, deleted = 0;

  // 删旧文件
  Object.entries(previousState).forEach(([id, old]) => {
    if(!nextState[id]){
      const fn = generateFileName(old.id);
      if(fs.existsSync(fn)){ fs.unlinkSync(fn); deleted++; }
    }
  });

  // 生成/更新
  Object.values(normalizedData).forEach(item => {
    const prev = previousState[item.id];
    if(!prev || prev.hash !== item.hash){
      const catalogHtml = generateCatalogItems(Object.values(normalizedData), item.title);
      const html = buildArticleHtml(item, catalogHtml);
      fs.writeFileSync(generateFileName(item.id), html, "utf-8");
      generated++;
    }
  });

  saveState(nextState);

  if(!generated && !deleted) console.log("未检测到数据变更，跳过编译");
  else console.log(`增量编译完成：生成/更新 ${generated} 个，删除 ${deleted} 个`);
}

/* ---------- 3. 入口 ---------- */
console.time("更新时间");
incrementalGenerate();
console.timeEnd("更新时间");