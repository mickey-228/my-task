import { Article } from './data_manager.js';

class Renderer {
  private contentDisplayArea: HTMLElement | null;
  private catalogList: HTMLElement | null;
  private crumbsElement: HTMLElement | null;

  constructor() {
    this.contentDisplayArea = document.querySelector('.content-display-area');
    this.catalogList = document.querySelector('#catalog-list');
    this.crumbsElement = document.querySelector('.crumbs');
  }

  // 渲染目录列表
  renderCatalog(articles: Article[]): void {
    if (!this.catalogList) return;

    this.catalogList.innerHTML = '';

    articles.forEach((article) => {
      const li = document.createElement('li');
      li.className = 'node';
      li.textContent = article.title;
      li.setAttribute('data-id', article.id);
      this.catalogList!.appendChild(li);
       li.addEventListener('click', () => {
      window.location.hash = article.id;
    });
     this.catalogList!.appendChild(li);
    });
  }

  // 渲染文章内容
  renderArticle(article: Article): void {
    if (!this.contentDisplayArea || !this.crumbsElement) return;

    this.crumbsElement.textContent = article.title;
    this.contentDisplayArea.innerHTML = this.parseMarkdown(article.content);

    // 更新菜单的激活状态
    this.updateActiveMenu(article.id);
  }

  // 更新菜单的激活状态
  private updateActiveMenu(articleId: string): void {
    const nodes = document.querySelectorAll('.node');
    nodes.forEach((node) => {
      node.classList.remove('active');
    });

    const activeNode = document.querySelector(`[data-id="${articleId}"]`);
    if (activeNode) {
      activeNode.classList.add('active');
    }
  }

  // 简单的 Markdown 解析（和你之前的一样）
  private parseMarkdown(markdown: string): string {
    let html = markdown.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^#### (.*$)/gim, '<h4>$1</h4>');

    html = html.replace(/^\- (.*$)/gim, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');

    html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');

    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    html = html.replace(/\n\n/g, '</p><p>');
    html = html.replace(/^(.+)$/gm, '<p>$1</p>');

    return html;
  }
}

export { Renderer };