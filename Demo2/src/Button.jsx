function Hello(){
  alert("Hello Button Clicked");
}

function printBye(){
  alert("Bye Button Clicked");
}


export default function button(){
  return (
    <div>
      <button onClick={Hello}>Click me</button>
      <p onMouseOver={printBye}>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam ut provident facere quia fugiat blanditiis quo itaque expedita, id temporibus, omnis asperiores placeat. Obcaecati enim voluptatum iusto provident, facilis eaque?
      </p>
    </div>
  )
}