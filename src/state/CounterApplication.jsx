import { useState } from "react"

function CounterApplication() {
    let[counter,setCounter]=useState(0);

    function increment(){
        // setCounter(counter+1);
        // setCounter(counter+1);
        console.log("function trigered",counter);
        // functional update
        setCounter(prevCount=>prevCount+1)//1
        setCounter(prevCount=>prevCount+1)//2
        // counter+1    bad practice
    }
  return (
    <>
     <div className="container m-4">
        <div className="row">
            <div className="col-5">
                <h3>count : {counter}</h3>
                <button className="btn btn-warning" onClick={increment}>Increment</button>
            </div>
        </div>
     </div>
    </>
  )
}

export default CounterApplication