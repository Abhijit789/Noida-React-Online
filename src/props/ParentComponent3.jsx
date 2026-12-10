import { contacts } from "../list rendering/userData"
import ChildComponent2 from "./ChildComponent2";
import ChildComponent3 from "./ChildComponent3";

const ParentComponent3 = () => {
    let userDetails=contacts;
  return (
    <>
      <h2>Parent Component 3</h2>
      <ChildComponent3 user={userDetails}/>
      {/* <ChildComponent2 userData={{name:"shaktiman",age:34,email:"shakti@123.com"}}/> */}
    </>
  )
}

export default ParentComponent3