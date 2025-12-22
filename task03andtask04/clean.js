const fs = require('fs');
const path = require('path');

function deleteHtmlFiles() {
  const files = fs.readdirSync('.');
  const htmlFiles = files.filter(file => 
    path.extname(file) === '.html' && 
    /^\d+\.html$/.test(file)  // 匹配数字开头的HTML文件
    
  );
  
  htmlFiles.forEach(file => {
    fs.unlinkSync(file);
    console.log(`已删除: ${file}`);
  });
  
  console.log(`共删除了 ${htmlFiles.length} 个文件`);
}

deleteHtmlFiles();