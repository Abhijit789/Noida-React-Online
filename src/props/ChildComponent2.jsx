
function ChildComponent2({user}) {
    console.log(user.name);
    let {name,age,email}=user
    
    // console.log(props.user);
    // let {name,age,email}=props.user
    
  return (
    <>
     <h2>Child Component 2</h2>
     <h3>My name is {name} and age is {age} and email is {email}</h3>
    </>
  )
}

export default ChildComponent2