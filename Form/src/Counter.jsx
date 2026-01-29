import {useState} from "react" ;

export default function Counter() {
  let [ count  , setCount] = useCount(0) ;

  let inCount = () => {
    setCount((currcount) => currcount + 1) ;
  } ;

    return (
      <div>
        <h3> count  = {count}</h3> 
        <button onClick={incCount} >+1</button>
      </div>
    )

}