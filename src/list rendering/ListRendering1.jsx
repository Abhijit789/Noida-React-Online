
function ListRendering1() {
    let fruits=["apple","pineapple","mango","banana","custurd apple"]
  return (
    <>
      {/* <h1>{fruits[0]}</h1>
      <h1>{fruits[1]}</h1>
      <h1>{fruits[2]}</h1>
      <h1>{fruits[3]}</h1>
      <h1>{fruits[4]}</h1> */}
      {
        fruits.map((cEle,index)=>{
            return <li key={index}>{cEle}</li>

        })
      }
      <button className="btn btn-primary">Primary Button</button>
    </>
  )
}

export default ListRendering1