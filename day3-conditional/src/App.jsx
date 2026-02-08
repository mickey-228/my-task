import { use, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // const [isVisible,setIsVisible]=useState(true)
  // const [status,setStatus]=useState('loading')
  const [age,setAge]=useState(15)
  return ( 
  // <div style={{padding:'20px'}}>
  //   <h1>显示/隐藏</h1>

  //   {isVisible&&<p>这是隐藏的内容</p>}

  //   <button onClick={()=>setIsVisible(!isVisible)}>{isVisible?'隐藏':'显示'}</button>
  // </div>
  // <div style={{padding:'20px'}}>
  // <h1>加载状态</h1>

  // {status==='loading'&&<p>加载中...</p>}
  // {status==='success'&&<p style={{color:'green'}}>加载成功</p>}
  // {status==='error'&&<p style={{color:'red'}}>加载失败</p>}

  // <div style={{marginTop:'20px'}}>
  //   <button onClick={()=> setStatus('loading')}>加载中</button>
  //   <button onClick={()=> setStatus('success')}>成功</button>
  //   <button onClick={()=> setStatus('error')}>失败</button>
  // </div>


  // </div>
  <div style={{padding:'20px'}}>
    <h1>年龄判断</h1>

    <p>年龄：{age}</p>

    <p>
      {age<18?(
        <span style={{color:'blue'}}>未成年</span>
      ):age<60?(
        <span style={{color:'green'}}>成年</span>
      ):(
        <span style={{color:'orange'}}>老年</span>
      )}
    </p>

  <div>
    <button onClick={()=>setAge(15)}>15岁</button>
    <button onClick={()=> setAge(30)}>30岁</button>
    <button onClick={()=> setAge(70)}>70岁</button>
  </div>
  </div>
  );
}

export default App
