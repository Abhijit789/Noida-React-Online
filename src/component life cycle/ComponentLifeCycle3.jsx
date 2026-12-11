import { useEffect, useState } from "react"

function ComponentLifeCycle3() {
    let[count,setCount]=useState(0);


    // unmounting phase
    useEffect(()=>{
        let counter=setInterval(()=>{              
            setCount(prev=>prev+1)     
            console.log("invoking");
            
                            
        },2000);
    
        return ()=>{
            clearInterval(counter)
            console.log("clearing interval");
            
        }
    })
  return (
    <>
     <h2>{count}</h2>
    </>
  )
}

export default ComponentLifeCycle3