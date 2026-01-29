


import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AppName from "./components/AppName"
import AddToDo from "./components/AddToDo"
import TodoItems from "./components/TodoItems"
// import TodoItem2 from "./components/TodoItem2"
import TodoItem3 from "./components/TodoItem3"

function App() {
  // const [count, setCount] = useState(0)
  const todoItems = [{
    name :'Buy Milk' ,
    dueDate:'06/09/2025'
  } , 
  {
    name :'Go to College' ,
    dueDate:'06/09/2025'
  } , 
  {
    name :'Like this' ,
    dueDate:'06/09/2025'
  } ,
];
  

  return (
    <center className="todo-container">
      <AppName/>

      <AddToDo/>
      <TodoItems todoItems={todoItems}></TodoItems>

      
     
      
    </center>
  )
}

export default App
