import ChildComponent2 from "./ChildComponent2"

function ParentComponent2() {
   let userDetails={
    name:"jay",
    age:24,
    email:"jay@123.com"
   }
  return (
    <>
     <h2>Parent Component 2 </h2>
     <ChildComponent2  user={userDetails}/>
    </>
  )
}

export default ParentComponent2