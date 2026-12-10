import ChildComponent from "./ChildComponent"

function ParentComponent() {
  return (
    <>
    <h2>Parent Component</h2>
    <ChildComponent name="Rohit" greeting="Good Morning"/>
    </>
  )
}

export default ParentComponent