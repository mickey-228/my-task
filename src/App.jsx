import { useState } from 'react'
import dayjs from 'dayjs'

function App() {
 const [todos,setTodos]=useState([
  {
    id: 1734678912345, 
      text: '学React', 
      time: dayjs().format('YYYY-MM-DD HH:mm:ss')
  }
 ]);
const [input,setInput]=useState('');
const handleAdd=()=>{
  if(input.trim()===''){
    alert('请输入待办事项内容');
    return;
}
const newTodo={
  id: Date.now(),
  text: '学React',
  time: dayjs().format('YYYY-MM-DD HH:mm:ss')
};

setTodos([...todos,newTodo]);
setInput('');
};

const handleDelete=(id)=>{
  setTodos(todos.filter(todo=>todo.id!==id));
};

return(
  <div style={{ padding: '20px', maxWidth: '600px' }}>
      <h1>待办事项（带ID和时间 - dayjs版）</h1>
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e)=>e.key==='Enter'&&handleAdd()}
          placeholder="请输入待办事项" style={{padding: '10px', width: '70%', fontSize: '14px'}}
        />
        <button
         onClick={handleAdd}
         style={{ 
            padding: '10px 20px',
            marginLeft: '10px',
            backgroundColor: '#1890ff',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          添加
        </button>
      </div>

         <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li 
            key={todo.id}
            style={{ 
              border: '1px solid #d9d9d9',
              padding: '15px',
              marginBottom: '10px',
              borderRadius: '4px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#fafafa'
            }}
          >
            <div style={{ flex: 1 }}>
              <p style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: '500' }}>
                {todo.text}
              </p>
              <p style={{ margin:0, fontSize: '12px', color: '#8c8c8c' }}>
                ID: {todo.id} | 创建时间: {todo.time}
              </p>
            </div>
            <button 
              onClick={() => handleDelete(todo.id)}
              style={{ 
                padding: '6px 12px',
                backgroundColor: '#ff4d4f',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            >
              删除
            </button>
          </li>
        ))}
      </ul>
       <div style={{ 
        marginTop: '20px', 
        padding: '10px', 
        backgroundColor: '#e6f7ff', 
        borderRadius: '4px' 
      }}>
        <p style={{ margin: 0, color: '#1890ff' }}>
          📝 共{todos.length} 个待办事项
        </p></div>
    </div>
  );
}


export default App
