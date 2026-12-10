import Button from "./Button"

function Reusability() {
    function parentGreetings(){
        alert("hey good morning son")
    }
  return (
    <>
     <h2>Reusability</h2>
     <Button className="btn btn-primary" handleClick={()=>{alert("Function 1 is trigger")}} btnText="Submit" id="btn" disabled={false}/>
     <Button className="btn btn-danger" btnText="Delete" handleClick={parentGreetings} id="btn" disabled={false}/>
     <Button className="btn btn-secondary" btnText="Edit" id="btn" disabled={false}/>
    </>
  )
}

export default Reusability