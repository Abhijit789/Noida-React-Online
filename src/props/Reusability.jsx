import Button from "./Button"

function Reusability() {
  return (
    <>
     <h2>Reusability</h2>
     <Button className="btn btn-primary" btnText="Submit" id="btn" disabled={true}/>
     <Button className="btn btn-danger" btnText="Delete" id="btn" disabled={false}/>
     <Button className="btn btn-secondary" btnText="Edit" id="btn" disabled={false}/>
    </>
  )
}

export default Reusability