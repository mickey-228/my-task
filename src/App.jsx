import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [formData,setFormData] = useState({
    username: '',
    password: '',
    email: '',
    age: '',
    city: 'beijing',
    gender: 'male',
    agree: false
  });

  // 处理输入框改变
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      if(!formData.username || !formData.password || !formData.email) {
        alert('请填写完整的表单信息');
        return;
        }

        if(!formData.agree){
          alert('请同意用户协议');
          return;
        }

        console.log('提交的数据',formData);
        alert('表单提交成功');
      };

  return (
    <div style={{ padding: '20px', maxWidth: '500px' }}>
      <h1>用户注册</h1><form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>用户名：</label>
          <input type="text" name="username" value={formData.username} onChange={handleChange} placeholder='请输入用户名' style={{ display: 'block', width: '100%', padding: '8px', marginTop: '5px' }}/>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>密码：</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder='请输入密码' style={{ display: 'block', width: '100%', padding: '8px', marginTop: '5px' }}/>
          </div>

        <div style={{ marginBottom: '15px' }}>
          <label>邮箱：</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder='请输入邮箱' style={{ display: 'block', width: '100%', padding: '8px', marginTop: '5px' }}/>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>年龄：</label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder='请输入年龄' style={{ display: 'block', width: '100%', padding: '8px', marginTop: '5px' }}/>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>性别：</label>
          <div style={{ marginTop: '5px' }}>
            <label style={{ marginRight: '20px' }}>
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === 'male'}
                onChange={handleChange}
              />
              男
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === 'female'}
                onChange={handleChange}
              />
              女
            </label>
          </div>
        </div>

         <div style={{ marginBottom: '15px' }}>
          <label>城市：</label>
          <select
            name="city"
            value={formData.city}
            onChange={handleChange}
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '5px' }}
          >
            <option value="beijing">北京</option>
            <option value="shanghai">上海</option>
            <option value="shenzhen">深圳</option>
            <option value="guangzhou">广州</option></select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
            />
            我同意用户协议
          </label>
        </div>

        {/* 提交按钮 */}
        <button 
          type="submit"
          style={{ 
            padding: '10px 30px',
            backgroundColor: 'blue',
            color: 'white',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          注册
        </button>
      </form>
    
    <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f5f5f5' }}>
        <h3>当前表单数据：</h3>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
}

export default App
