
function JsxRules() {
    let name="Arham";
    function getDetails(){
        console.log("Hello friend");
        
    }
  return (
    <div>
        <h1>My name is {name}</h1>
        <h2>{4+4}</h2>
        {/* <h2>{if(true){}}</h2> */}
        {/* <h2>{for(){}}</h2> */}
        <h3>{false?"This is true":"this is false"}</h3>
        <h4 className="heading">Heading</h4>
        <h5 onClick={()=>{console.log("hello")}}>Click</h5>
        <button onClick={getDetails}>Call Function</button>
    </div>
  )
}

export default JsxRules