import { DataManager } from './data_manager.js';
import { Renderer } from './renderer.js';
import { Router } from './router.js';
// 创建实例
const dataManager = new DataManager();
const renderer = new Renderer();
const router = new Router(dataManager, renderer);
renderer.router = router;
// 启动路由系统
// dataManager.loadData('./data.json').then(() => {
//     console.log('✅ 数据加载成功！');
//     console.log('📊 文章数量:', dataManager.getAllArticles().length);
//     router.init();
//     console.log('🚀 路由已启动');
// }).catch((error) => {
//     console.error('❌ 数据加载失败:', error);
// });

console.log('✅ 数据管理系统已初始化');
console.log('📊 文章数量:', dataManager.getAllArticles().length);
router.init();
console.log('🚀 路由已启动');