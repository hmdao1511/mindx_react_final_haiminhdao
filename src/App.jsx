import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TodoTab from './components/TodoTab'

function App() {
  

  return (
    <>
      <div className="content-container">
        <h1 className='title-todo'>#todo</h1>
        <TodoTab></TodoTab>
      </div>
    </>
  )
}

export default App
