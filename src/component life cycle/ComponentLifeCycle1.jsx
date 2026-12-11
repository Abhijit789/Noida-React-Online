import { useEffect, useState } from "react"

function ComponentLifeCycle1() {
  let [count,setCount]=useState(0);
  let [count2,setCount2]=useState(0)
//    Mouting Phase
   useEffect(()=>{
       console.log("Mouting Phase");
       
   },[])

// Unnesarry rendering
  useEffect(()=>{
    console.log("Unnessesary Rendering");
    
  })

//   Updating Phase
useEffect(()=>{
    console.log("updating Phase count1",count);
    
},[count,count2])

useEffect(()=>{
    console.log("updating phase count 2",count2);
    
},[count2])

  function increment(){
    setCount(prevCount=>prevCount+1)
  }

  function increment2(){
    setCount2(prevCount=>prevCount+1)
  }

  return (
    <>
     <h2>Component Life Cycle 1</h2>
     <h3>{count}</h3>
     <button className="btn btn-warning" onClick={increment}>Increment</button>
     <h2>{count2}</h2>
     <button className="btn btn-warning" onClick={increment2}>Increment2</button>
    </>
  )
}

export default ComponentLifeCycle1