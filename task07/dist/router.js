class Router {
    constructor(dataManager, renderer) {
        this.dataManager = dataManager;
        this.renderer = renderer;
        this.isEditing = false;
    }
    // 初始化路由
    init() {
        // 第1步：生成菜单
        const articles = this.dataManager.getAllArticles();
        this.renderer.renderCatalog(articles);
        // 监听 hash 变化
        window.addEventListener('hashchange', () => this.handleHashChange());
        // 页面加载时也要处理
        window.addEventListener('load', () => this.handleHashChange());
        window.addEventListener('beforeunload', (e) => {
             // 检查titleInput和contentInput是否存在
    if (!this.renderer.titleInput || !this.renderer.contentInput) {
        console.log('表单还未创建');
        return;
    }
    
   const title = this.renderer.titleInput.value;
    const content = this.renderer.contentInput.value;
    
    console.log('title:', title);
    console.log('content:', content);
    
    // 检查标题或内容是否不为空
    if(title.trim().length > 0 &&content.trim().length > 0) {
        console.log('有未保存内容，阻止离开');
        e.preventDefault();
        e.returnValue = '您有未保存的改动，确定要离开吗？';
    }
});
    }
    // 处理 hash 变化
    handleHashChange() {
        const hash = window.location.hash.slice(1).trim(); // 去掉 #
        if (hash) {
            // 如果有 hash，根据 hash 显示对应的文章
            const article = this.dataManager.getArticleById(hash);
            if (article) {
                this.renderer.renderArticle(article);
            }
        }
        else {
            // 如果没有 hash，显示第一篇文章
            const articles = this.dataManager.getAllArticles();
            if (articles.length > 0) {
                this.renderer.renderArticle(articles[0]);
            }
        }
    }
    // 设置 hash（当用户点击菜单时调用）
    setHash(articleId) {
        window.location.hash = articleId;
    }

    saveArticle(title, content) { 
        if(title.length >= 1&&title.length <= 40){
            if(content.length > 0&&content.length <= 5000){
                const newArticle = this.dataManager.addArticle(title, content);
            this.renderer.renderCatalog(this.dataManager.getAllArticles());
           this.renderer.renderArticle(newArticle);
            }
            else{
                alert("内容长度不符合要求！");
            }
        }
        else{
            alert("标题长度不符合要求！");
        }
    
    }

    

    cancelArticle(title, content) {
        if(title.length > 0 || content.length > 0){
           const result = confirm("确定要取消编辑吗？未保存的内容将会丢失。");
           if(!result){
            return;
           }
    }
    const articles = this.dataManager.getAllArticles();
    if (articles.length > 0) {
        this.renderer.renderArticle(articles[0]);
}
else{
    this.renderer.contentDisplayArea.innerHTML = '';
}
}
}
export { Router };