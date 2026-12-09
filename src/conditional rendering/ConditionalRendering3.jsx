import Dashboard from "./Dashboard"

function ConditionalRendering3() {
    let user="Super Admin"
  return (
    <>
     <h2>Conditional Rendering : Short circuit operator</h2>
      {user==="Admin"&&<Dashboard/>}
    </>
  )
}

export default ConditionalRendering3