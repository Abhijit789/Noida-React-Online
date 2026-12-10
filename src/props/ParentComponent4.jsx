import ChildComponent4 from "./ChildComponent4"
import Reusability from "./Reusability"

function ParentComponent4() {
  return (
    <>
     <h2>Parent Component 4</h2>
     <ChildComponent4>
        <h1>Welcome to React</h1>
        <h2>React is JS library</h2>
     </ChildComponent4>
     <ChildComponent4>
        <h1>Welcome to Angular</h1>
        <h2>Angular is JS framework</h2>
     </ChildComponent4>
     <Reusability/>
     <ChildComponent4>
        
     </ChildComponent4>
    </>
  )
}

export default ParentComponent4