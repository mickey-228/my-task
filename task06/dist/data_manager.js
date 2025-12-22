// 数据管理类
class DataManager {
    constructor() {
        this.articles = [];
    }
    // 加载 JSON 数据
    async loadData(filePath) {
        try {
            const response = await fetch(filePath);
            if (!response.ok) {
                throw new Error(`Failed to load data: ${response.statusText}`);
            }
            this.articles = await response.json();
        }
        catch (error) {
            console.error('Error loading data:', error);
            this.articles = [];
        }
    }
    // 根据 ID 获取文章
    getArticleById(id) {
        return this.articles.find(article => article.id === id);
    }
    // 获取所有文章
    getAllArticles() {
        return this.articles;
    }
}
// 导出 DataManager 类
export { DataManager };
