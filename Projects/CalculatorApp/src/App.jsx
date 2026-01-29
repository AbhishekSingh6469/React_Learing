import styles from "./App.module.css";
import Display from "./components/Display";
import ButtonsContainer from "./components/ButtonsContainer"
// import './App.css'

function App() {

  return (
    <>

    <h1>------:Calculator:-----</h1>
    <div className={styles.calculator} > 
     <Display/>
    {/* <input className={styles.display} type="text" /> */}
    <ButtonsContainer></ButtonsContainer>

    </div>


      
    </>
  )
}

export default App

// import styles from "./App.module.css";
// import Display from "./components/Display.module.css";   // ✅ Capitalized component

// function App() {
//   return (
//     <>
//       <h1>------:Calculator:-----</h1>
//       <div className={styles.calculator}>
//         <Display />   {/* ✅ Correct usage */}

//         <div className={styles.buttons}>
//           <button className={styles.button}>C</button>
//           <button className={styles.button}>1</button>
//           <button className={styles.button}>2</button>
//           <button className={styles.button}>3</button>
//           <button className={styles.button}>4</button>
//           <button className={styles.button}>5</button>
//           <button className={styles.button}>6</button>
//           <button className={styles.button}>7</button>
//           <button className={styles.button}>8</button>
//           <button className={styles.button}>9</button>
//           <button className={styles.button}>0</button>
//           <button className={styles.button}>*</button>
//         </div>
//       </div>
//     </>
//   );
// }

// export default App;

