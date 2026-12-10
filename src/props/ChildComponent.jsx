
function ChildComponent(props) {
    // console.log(props);
    let {name,greeting}=props;
    
  return (
    <>
      <h2>Child Component</h2>
      <h2>Hey {name} , {greeting}</h2>
    </>
  )
}

export default ChildComponent