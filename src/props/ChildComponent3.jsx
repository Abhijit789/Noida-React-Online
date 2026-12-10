
function ChildComponent3({user}) {
    console.log(user);
    
  return (
    <>
     <div className="container">
        <div className="row">
            {
                user.map(cUser=>{
                    return <div className="col-5" key={cUser.id}>
                        <div className="card">
                            <div className="card-title">
                                {cUser.name}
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

export default ChildComponent3