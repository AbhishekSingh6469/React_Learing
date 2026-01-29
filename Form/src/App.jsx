import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form from "./Form.jsx"
import CommentsForm from "./CommentsForm"
import Counter from "./Counter" ;

import Comment from "./Comment.jsx"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <Form/> 
    <CommentsForm/> */}
    <Comment/>
    <Counter/>
    </>
  )
}

export default App
