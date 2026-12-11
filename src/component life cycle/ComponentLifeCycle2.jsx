import { useEffect, useState } from "react"

function ComponentLifeCycle2() {
    let[id,setId]=useState(1);
    let[user,setUser]=useState({});
    let[loading,setLoading]=useState(true)

    async function getUser(){
        
        let resp=await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        let data=await resp.json();
        setUser(data)
        setLoading(false)
    }

    useEffect(()=>{
        setLoading(true)
        let apiTimer=setTimeout(()=>{
          getUser();
        },2000)
        // unmounting phase
    return ()=>{
        clearTimeout(apiTimer)
    }
    },[id])
  return (
    <>
     <pre>{JSON.stringify(user)}</pre>
     {
        loading?"Loading...":<ul>
        <li>{user.id}</li>
        <li>{user.name}</li>
        <li>{user.email}</li>
     </ul>
     }
     <button className="btn btn-secondary" onClick={()=>{setId(prevId=>prevId+1)}}>Change ID</button>
    </>
  )
}

export default ComponentLifeCycle2