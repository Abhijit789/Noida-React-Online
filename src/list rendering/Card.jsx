
const Card = ({userData}) => {
    console.log("card data",userData);

    
  return (
    <>
     <div className="card">
                            <div className="row d-flex align-items-center p-3">
                                <div className="col-3">
                                    <img src={userData.image} alt={userData.name} className="card-img" />
                                </div>
                                <div className="col-7">
                                    <ul className="list-group">
                                        <li className="list-group-item list-group-item-action"><span className="fst-italic">Name :</span>{userData.name}</li>
                                        <li className="list-group-item list-group-item-action"><span className="fst-italic">Email :</span>{userData.email}</li>
                                        <li className="list-group-item list-group-item-action"><span className="fst-italic">Mobile :</span>{userData.phone}</li>
                                    </ul>
                                </div>
                                <div className="col-2 d-flex flex-column flex-wrap align-items-center">
                                    <button className="btn btn-primary my-1"><i className="fa fa-pen"></i></button>
                                    <button className="btn btn-warning my-1"><i className="fa fa-eye"></i></button>
                                    <button className="btn btn-danger my-1"><i className="fa fa-trash"></i></button>
                                </div>
                            </div>
                        </div>
    </>
  )
}

export default Card