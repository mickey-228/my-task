import { DataManager, Article } from './data_manager.js';
import { Renderer } from './renderer.js';

class Router {
  private dataManager: DataManager;
  private renderer: Renderer;

  constructor(dataManager: DataManager, renderer: Renderer) {
    this.dataManager = dataManager;
    this.renderer = renderer;
  }

  // 初始化路由
  init(): void {
    // 第1步：生成菜单
  const articles = this.dataManager.getAllArticles();
  this.renderer.renderCatalog(articles);
    // 监听 hash 变化
    window.addEventListener('hashchange', () => this.handleHashChange());
    
    // 页面加载时也要处理
    window.addEventListener('load', () => this.handleHashChange());
  }

  // 处理 hash 变化
  private handleHashChange(): void {
    const hash = window.location.hash.slice(1).trim(); // 去掉 #
    
    if (hash) {
      // 如果有 hash，根据 hash 显示对应的文章
      const article = this.dataManager.getArticleById(hash);
      if (article) {
        this.renderer.renderArticle(article);
    
      }
    } else {
      // 如果没有 hash，显示第一篇文章
      const articles = this.dataManager.getAllArticles();
      if (articles.length > 0) {
        this.renderer.renderArticle(articles[0]);
      }
    }
  }

  // 设置 hash（当用户点击菜单时调用）
  setHash(articleId: string): void {
    window.location.hash = articleId;
  }
}

export { Router };
