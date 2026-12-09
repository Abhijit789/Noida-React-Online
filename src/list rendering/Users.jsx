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
                    return <div className="col-md-5 col-sm-12 col-lg-3">
                        <div className="card">
                            <div className="row d-flex align-items-center p-3">
                                <div className="col-3">
                                    <img src={cUser.image} alt={cUser.name} className="card-img" />
                                </div>
                                <div className="col-7">
                                    <ul className="list-group">
                                        <li className="list-group-item list-group-item-action"><span className="fst-italic">Name :</span>{cUser.name}</li>
                                        <li className="list-group-item list-group-item-action"><span className="fst-italic">Email :</span>{cUser.email}</li>
                                        <li className="list-group-item list-group-item-action"><span className="fst-italic">Mobile :</span>{cUser.phone}</li>
                                    </ul>
                                </div>
                                <div className="col-2 d-flex flex-column flex-wrap align-items-center">
                                    <button className="btn btn-primary my-1"><i className="fa fa-pen"></i></button>
                                    <button className="btn btn-warning my-1"><i className="fa fa-eye"></i></button>
                                    <button className="btn btn-danger my-1"><i className="fa fa-trash"></i></button>
                                </div>
                            </div>
                        </div>
                    </div>

                })
            }
         </div>
      </div>
    </>
  )
}

export default Users