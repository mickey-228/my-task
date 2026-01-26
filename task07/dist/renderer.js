class Renderer {
    constructor(router) {
        this.contentDisplayArea = document.querySelector('.content-display-area');
        this.catalogList = document.querySelector('#catalog-list');
        this.crumbsElement = document.querySelector('.crumbs');
this.router = router;
         this.titleInput = null;
        this.contentInput = null;
        this.saveButton = null;
        this.cancelButton = null;


    }
    // 渲染目录列表
    renderCatalog(articles) {
        if (!this.catalogList)
            return;
        this.catalogList.innerHTML = '';
        const addButton=document.createElement('button');
        addButton.textContent='+ 新建文章';
        addButton.className='add-article-btn';
        addButton.addEventListener('click',()=>{
            this.showEditForm();
        });
        this.catalogList.appendChild(addButton);  
        articles.forEach((article) => {
            const li = document.createElement('li');
            li.className = 'node';
            li.textContent = article.title;
            li.setAttribute('data-id', article.id);
            this.catalogList.appendChild(li);
            li.addEventListener('click', () => {
                window.location.hash = article.id;
            });
        });
    }
    showEditForm(){
        // console.log('showEditForm被调用了');
       this.contentDisplayArea.innerHTML = '';
       this.titleInput=document.createElement('input');
       this.titleInput.type='text';
       this.titleInput.placeholder='输入文章标题（1-40字）';
       this.titleInput.minLength=1;
       this.titleInput.maxLength=40;
       this.titleInput.className='title-input';
       const formContainer=document.createElement('div');
       formContainer.className='edit-form';

       this.contentInput=document.createElement('textarea');
       this.contentInput.placeholder='输入文章内容（不超过5000字）';
       this.contentInput.minLength=1;
       this.contentInput.maxLength=5000;
       this.contentInput.className='content-input';

       this.saveButton=document.createElement('button');
        this.saveButton.textContent='保存';
        this.saveButton.className='save-article-btn';
        

        this.cancelButton=document.createElement('button');
        this.cancelButton.textContent='取消';
        this.cancelButton.className='cancel-article-btn';
        const buttonsContainer=document.createElement('div');
        buttonsContainer.className='form-buttons';

        this.contentDisplayArea.appendChild(this.titleInput);
        this.contentDisplayArea.appendChild(this.contentInput);
        this.contentDisplayArea.appendChild(this.saveButton);
        this.contentDisplayArea.appendChild(this.cancelButton);  
        formContainer.appendChild(this.titleInput);
        formContainer.appendChild(this.contentInput);
        buttonsContainer.appendChild(this.saveButton);
        buttonsContainer.appendChild(this.cancelButton);
        formContainer.appendChild(buttonsContainer);
        this.contentDisplayArea.appendChild(formContainer); 
        this.titleInput.focus();
        this.saveButton.addEventListener('click',()=>{
            this.router.saveArticle(this.titleInput.value,this.contentInput.value);
        });
        this.cancelButton.addEventListener('click',()=>{
            this.router.cancelArticle(this.titleInput.value,this.contentInput.value);
        });
    }
    // 渲染文章内容
    renderArticle(article) {
        if (!this.contentDisplayArea || !this.crumbsElement)
            return;
        this.crumbsElement.textContent = article.title;
        this.contentDisplayArea.innerHTML = this.parseMarkdown(article.content);
        // 更新菜单的激活状态
        this.updateActiveMenu(article.id);
    }
    // 更新菜单的激活状态
    updateActiveMenu(articleId) {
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
    parseMarkdown(markdown) {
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