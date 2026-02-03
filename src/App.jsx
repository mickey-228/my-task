import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const name="叮当"
  const age=1
  const list=["我","最爱","叮当"]
  return (
    <>
      <h1>Hello world</h1>
      <h1>{name}是我最喜欢的猫咪，它已经{age}岁啦，今年就快{age+1}岁啦</h1>
      <ul>
        {list.map((item,index)=>(<li key={index}>{list}</li> ))}
      </ul>
    </>
  )
}

export default App
