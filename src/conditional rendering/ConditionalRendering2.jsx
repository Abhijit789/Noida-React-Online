import Dashboard from "./Dashboard";
import Registration from "./Registration";

function ConditionalRendering2() {
    // conditional rendering using varible
    let message;
     let isLogdIn=false;
    if(isLogdIn){
        message=<Dashboard/>
    }else{
        message=<Registration/>
    }
  return (
    <>
    {message}
    </>
  )
}

export default ConditionalRendering2