
const ChildComponent4 = ({children="guest"}) => {
    console.log(children);
    
  return (
    <>
      <h2>Child Component 4 </h2>
      <h3>{children}</h3>
    </>
  )
}

export default ChildComponent4