import ContactPage from "../compoenent based architechture/ContactPage";
import HomePage from "../compoenent based architechture/HomePage";

function ConditionalRendering1() {
    let isActive=false;
    let isHome=false;

    // conditional rendering using if -else
    if(isHome){
        return <HomePage/>
    }else{
        return <ContactPage/>
    }
  return (
    <>
     {/* <h2>Conditional Rendering : Ternery Operator</h2> */}
     {/* condition?state1:state2 */}
      {/* {isActive?<h2>User is active</h2>:<h2>User is In-active</h2>} */}
    </>
  )
}

export default ConditionalRendering1


// Conditional rendering : It is rendering(displying) the UI based on the condition.
// 1.Ternery Operator 
// 2.if else 
// 3.varible
// 4.short circuit operator 