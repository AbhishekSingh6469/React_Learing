import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

 let  [counter , setCounter ] =  useState(15) 

  // let counter = 15 

  const addValue = () => {
   console.log("Value Added" , counter) ; 
   counter += 1 ; 
   setCounter(counter)
     }

     const  removeValue = () =>{
      console.log("Value Remove" , counter)
      counter -= 1 ;
      setCounter(counter)
      if(counter === 0 ){
        counter=0;
      }
     }

  return (

    <>
      <h1>Chai aur React</h1>
      <h2>hooks counter value: {counter}</h2>

      <button onClick={addValue}>Add Value</button>
      <br></br>
      <br></br>
      <button onClick={removeValue}>Remove Value</button>
    </>
  )
}

export default App
