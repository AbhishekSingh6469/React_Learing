function FormSub(){
  alert("Form Submitted")
}
 export default function  From(){

  return (
    <from>
      <input type="text" placeholder="Enter Somethings" />
      <button onClick={FormSub}>Submit</button>
    </from>
  )

}