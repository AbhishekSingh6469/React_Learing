import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css"
import ClockHeading from "./components/ClockHeading"
import ClockSlogan from "./components/ClockSlogan"
import CurrentTime from "./components/CurrentTime"

function App() {
  // const [count, setCount] = useState(0)

  return (
    <center>
     <div>
    <ClockHeading></ClockHeading>
    <ClockSlogan></ClockSlogan>
    <CurrentTime></CurrentTime>
  </div>
  </center>
  );
}

export default App
