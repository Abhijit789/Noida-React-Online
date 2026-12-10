import { useState } from "react"

function ToggleFunctionality() {
    let[isDark,setIsDark]=useState(false);

    function toggleTheme(){
        setIsDark(!isDark);
    }
    console.log(isDark);
    
  return (
    <>
      <div style={{height:"400px",width:"400px"}} className={`${isDark?"bg-dark":"bg-primary"}`}>
            
      <h1 className={`${isDark?"text-light":"text-dark"}`}>{isDark?"Dark Theme":"Light Theme"}</h1>
      </div>
      <button className={`btn ${isDark?"btn-dark":"btn-warning"}`} onClick={toggleTheme}>{isDark?"Dark Theme":"Light Theme"}</button>
    </>
  )
}

export default ToggleFunctionality