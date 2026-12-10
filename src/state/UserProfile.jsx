import { useState } from "react"

function UserProfile() {
    let[user,setUser]=useState({
        name:"john",
        age:25
    })

    function updateName(){
        setUser((prevUser)=>({
            ...prevUser,
            name:prevUser.name==="john"?"shaktiman":"john"

        }))

        // setUser({name:"shaktiman"})   bad practice
    }

    function ageIncrement(){
        setUser((prevUser)=>({
            ...prevUser,
            age:prevUser.age+1
        }))
    }

    console.log(user);
    
  return (
    <>
    <div className="col m-4">
     <h2>Object State</h2>
     <h3>{user.name}</h3>
     <h3>{user.age}</h3>
     <button onClick={updateName} className="btn btn-secondary text-light">Name Update</button>
     <button onClick={ageIncrement} className="btn btn-secondary text-light ms-3">Age Update</button>
     </div>
    </>
  )
}

export default UserProfile