import { useState } from 'react'

function App() {
  const [todos,setTodos]=useState(['学React','做项目']);
  const [input,setInput]=useState('');

  const handleAdd=()=>{
    if(input.trim()==='') return;
    setTodos([...todos,input]);
    setInput('');
  };

  const handleDelete=(index)=>{
    const newTodos=todos.filter((_,i)=>i!==index);
    setTodos(newTodos);
  };

  return (
    <div style={{padding:'20px',maxWidth:'500px'}}>
      <h1>待办事项</h1>

      <div>
        <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="请输入待办事项"/>
        <button onClick={handleAdd}>添加</button>
      </div>

      <ul style={{marginTop:'20px'}}>
        {todos.map((todo,index)=>(
          <li key={index} style={{marginBottom:'10px'}}>
          <span>{todo}</span>
          <button onClick={()=>handleDelete(index)} style={{marginLeft:'10px'}}>删除</button>
          </li>
        ))}
      </ul>
    </div>

  );
}

export default App
