import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [activeTab,setActiveTab]=useState('home');

  return(
    <div style={{padding:'20px'}}>
      <h1>Tab切换</h1>

      {/* {Tab切换} */}
      <div style={{marginBottom:'20px'}}>
        <button onClick={()=>setActiveTab('home')}
          style={{
            marginRight:'10px',
            backgroundColor:activeTab==='home'?'blue':'gray',
            color:'white',
            padding:'10px 20px',
            border:'none',
            cursor:'pointer'
          }}>
            首页
        </button>

        <button onClick={()=>setActiveTab('about')}
        style={{
          marginRight:'10px',
          backgroundColor:activeTab==='about'?'blue':'gray',
          color:'white',
          padding:'10px 20px',
          border:'none',
          cursor:'pointer'
        }}>
          关于
        </button>

        <button
        onClick={()=>setActiveTab('contact')}
          style={{
            backgroundColor:activeTab==='contact'?'blue':'gray',
            color:'white',
            padding:'10px 20px',
            border:'none',
          cursor:'pointer'
        }}>
          联系我们
        </button>
      </div>

      {/* {Tab内容} */}
      <div style={{border:'1px solid #ddd',padding:'20px'}}>
        {activeTab==='home'&&(
          <div>
            <h2>这是首页</h2>
            <p>这是首页内容</p>
          </div>
        )}

        {activeTab==='about'&&(
          <div>
            <h2>关于</h2>
            <p>这是关于首页的内容</p>
          </div>
        )}

        {activeTab==='contact'&&(
          <div>
            <h2>联系</h2>
            <p>这是联系内容</p>
          </div>
        )}
      </div>

    </div>
  );
}

export default App
