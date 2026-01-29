import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1 className='bg-green-500 text-5xl text-white p-4 rounded-xl'> Engineer Abhishek Singh Becoming </h1>
    <div className=' animate-spin text-3xl'>Abhishek</div>

{/* <span class="box-decoration-slice bg-linear-to-r from-indigo-600 to-pink-500 px-2 text-white ... text-5xl">
  Hello<br />World
</span>
<span class="box-decoration-clone bg-linear-to-r from-indigo-600 to-pink-600 px-5 text-white ...  text-5xl">
  Hello<br />World
</span> */}
{/* <Card/> */}



    </>
  )
}

export default App
