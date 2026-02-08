import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// function UserCard({name,age,city}){
//   return(
//     <div style={{
//       border:'1px solid #ddd',
//       padding:'15px',
//       margin:'10px',
//       borderRadius:'8px'
//     }}>
//       <p><strong>姓名：</strong>{name}</p>
//       <p><strong>年龄：</strong>{age}</p>
//       <p><strong>城市：</strong>{city}</p>
//     </div>
//   );
// }

function UserCard({name,age,city,onDelete}){
  return(
    <div style={{
      border:'1px solid #ddd',
      padding:'15px',
      margin:'10px',
      borderRadius:'8px',
      display:'flex',
      justifyContent:'space-between',
      alignItems:'center'
    }}>
      <div>
        <p><strong>姓名：</strong>{name}</p>
        <p><strong>年龄：</strong>{age}</p>
        <p><strong>城市：</strong>{city}</p>
      </div>
      <button
      onClick={onDelete}
      style={{
        padding:'8px 15px',
        backgroundColor:'red',
        color:'white',
        border:'none',
        cursor:'pointer'
      }}
      >
        删除
      </button>
    </div>
  )
}
function App() {
  const [users,setUsers]=useState([
    { id: 1,name:'张三',age:18,city:'上海'},
    { id: 2,name:'李四',age:19,city:'北京'},
    { id: 3,name:'王五',age:20,city:'广州'}
  ]);

  const [name,setName]=useState('');
  const [age,setAge]=useState('');
  const [city,setCity]=useState('');

  const handleAdd=()=>{
    if(!name||!age||!city){
      alert('请完整填写信息');
      return;
    }

    const newUser={
      id:Date.now(),
      name,
      age:parseInt(age),
      city
    };

    setUsers([...users,newUser]);
    setName('');
    setAge('');
    setCity('');
  };

  const handleDelete=(id)=>{
    setUsers(users.filter(user=>user.id!==id));
  };

  return(
    <div style={{padding:'20px',maxWidth:'600px'}}>
      <h1>用户管理</h1>

      <div style={{
        border:'1px solid #ddd',
        padding:'15px',
        marginBottom:'20px',
        borderRadius:'8px'
      }}>
        <h2>添加用户</h2>
        <input
        type="text"
        placeholder="姓名"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        style={{display:'block',marginBottom:'10px',padding:'8px',width: '100%' }}
        />
        <input
        type="number"
        placeholder="年龄"
        value={age}
        onChange={(e)=>setAge(e.target.value)}
        style={{display:'block',marginBottom:'10px',padding:'8px',width: '100%' }}
        />
        <input type="text"
        placeholder="城市"
        value={city}
        onChange={(e)=>setCity(e.target.value)}
        style={{display:'block',marginBottom:'10px',padding:'8px',width: '100%' }}
         />
         <button
         onClick={handleAdd}
         style={{
          padding:'10px 20px',
          backgroundColor:'blue',
          color: 'white',
           border: 'none',
           cursor: 'pointer'
         }}>
          添加用户
         </button>
      </div>
      <h2>用户列表</h2>
      {users.map(user=>(
        <UserCard
        key={user.id}
        name={user.name}
        age={user.age}
        city={user.city}
        onDelete={()=>handleDelete(user.id)}
        />
        ))}
    </div>
  );
}

  // const handleDelete=(id)=>{
  //   setUsers(users.filter(user=>user.id!==id));

  // }
  // const users=[
  //   {name:'张三',age:18,city:'上海'},
  //   {name:'李四',age:25,city:'北京'},
  //   {name:'王五',age:30,city:'广州'}
  // ];



  // return(
  //   <div style={{padding:'20px'}}>
  //     <h1>用户列表</h1>
  //     {users.map((user,index)=>(
  //       <UserCard
  //       key={index}
  //       name={user.name}
  //       age={user.age}
  //       city={user.city}
  //       />
  //     ))}
  //   </div>

//   <div style={{padding:'20px'}}>
//     <h1>用户列表</h1>
//     {users.map(user=>(
//      <UserCard
//       key={user.id}
//       name={user.name}
//       age={user.age}
//       city={user.city}
//       onDelete={()=>handleDelete(user.id)}
//       />
//     ))}
//     </div>
//   );
// }

export default App;
