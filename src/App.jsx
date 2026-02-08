
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { useEffect, useState } from 'react';

function App() {
  //第一步：定义state
  const [users, setUsers]=useState([])
  const [loading, setLoading]=useState(true)

  //第二步：useEffect
  useEffect(()=>{
    console.log('开始获取数据');

    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res=>res.json())
    .then(data=>{
      console.log('数据获取成功');
      setUsers(data);
      setLoading(false);
  });
},[])

//第三步：条件渲染
  return(
    <div style={{padding:'20px'}}>
      <h1>用户列表</h1>
      <ul>
        {users.slice(0,5).map(user=>(
          <li key={user.id} style={{marginBottom:'15px',border: '1px solid #ddd', padding: '10px'}} >
            <p><strong>姓名：</strong>{user.name}</p>
            <p><strong>邮箱：</strong>{user.email}</p>
            <p><strong>城市：</strong>{user.address.city}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;