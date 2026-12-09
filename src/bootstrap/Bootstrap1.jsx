
function Bootstrap1() {
  return (
    <>
    {/* containers - 1. fluid-container 2. container */}
    <div className="fluid-container bg-dark text-light text-center">Fluid Container</div>
    <div className="container bg-dark text-light text-center my-2">Fluid Container</div>
    <div className="container">
        <div className="row">
            <div className="col bg-primary">
                col
            </div>
            <div className="col bg-success">
                col
            </div>
            <div className="col bg-warning">
                col
            </div>
        </div>
        <div className="row mt-2">
            <div className="col-8 bg-secondary text-light">Col-8</div>
            <div className="col-2 bg-danger">Col-2</div>
            <div className="col-2 bg-warning">Col-2</div>
        </div>
        <div className="row mt-2 bg-warning">
            <div className="col-8 bg-primary text-light">
                <div className="row">
                    <div className="col-4 border border-1">Col-4</div>
                    <div className="col-4 border border-1">Col-4</div>
                    <div className="col-4 border border-1">Col-4</div>
                </div>
            </div>
        </div>
        
    </div>
    </>
  )
}

export default Bootstrap1