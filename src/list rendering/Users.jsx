import Card from "./Card";
import { contacts } from "./userData"

function Users() {
    let userDetails=contacts;
    console.log(userDetails);
    
  return (
    <>
      <div className="fluid-container">
         <div className="row d-flex justify-content-around gap-2 my-3">
            {
                userDetails.map((cUser)=>{
                    return <div className="col-md-5 col-sm-12 col-lg-3" key={cUser.id}>
                        <Card userData={cUser}/>
                    </div>

                })
            }
         </div>
      </div>
    </>
  )
}

export default Users