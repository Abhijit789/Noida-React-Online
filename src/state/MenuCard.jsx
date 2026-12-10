import { useState } from "react";
import menu from "./menu"
import "./menu.css"
function MenuCard() {
    let menuItems = menu;
    let [dish, setDish] = useState(menuItems);
    let [filterDishMenu,setFilterDishMenu]=useState(dish);
    let [loading,setLoading]=useState(false)
    console.log(dish);
    let catogories=["Breakfast","Lunch","Snacks","Timepass","Dinner","All"];

    function filterDish(cat){
        setLoading(true)
        if(cat==="All"){
            setFilterDishMenu(dish)
            setLoading(false)
        }else{
            
         let filterDishItem=dish.filter((cMenu)=>{
               return cMenu.category===cat
         })
         setFilterDishMenu(filterDishItem)

          setLoading(false)
        }
    }

    return (
        <>
            <div className="fluid-container bg-dark " style={{ height: "100%", width: "100vw" }}>
                <div className="row">
                    <nav className="navbar navbar-expand bg-secondary p-5">
                        <div className="col d-flex justify-content-around">
                            {/* <button className="btn btn-warning">Breakfast</button>
                            <button className="btn btn-warning">Lunch</button>
                            <button className="btn btn-warning">Snacks</button>
                            <button className="btn btn-warning">Timepass</button>
                            <button className="btn btn-warning">Dinner</button>
                            <button className="btn btn-warning">All</button> */}
                            {
                                catogories.map((cat,index)=>{
                                    return <button onClick={()=>{filterDish(cat)}} className="btn btn-warning text-secondary fw-bold py-2 px-4" key={index}>{cat}</button>
                                })
                            }


                        </div>
                    </nav>
                </div>
                <div className="row d-flex justify-content-around gap-3 my-2">
                    {
                        loading?"Loading....":filterDishMenu.map(cMenu=>{
                            return <div className="col-5 m-3">
                                <div className="card">
                                    <div className="row d-flex align-items-center p-3">
                                        <div className="col-4">
                                            <img src={cMenu.image} style={{height:"150px",width:"150px"}} alt="" className="card-img img-fluid" />
                                        </div>
                                        <div className="col-7">
                                            <ul className="list-group">
                                                <li className="list-group-item">Dish Name :{cMenu.name}</li>
                                                <li className="list-group-item">Price : {cMenu.price}</li>
                                                <li className="list-group-item">Category :{cMenu.category}</li>
                                            </ul>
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

export default MenuCard