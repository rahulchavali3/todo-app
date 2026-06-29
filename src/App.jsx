import { useState } from 'react'
import './App.css'
import TodoList from './todolist'

function App() {
  const [count, setCount] = useState(0)

  return (
    <TodoList/>
  )
}

export default App
