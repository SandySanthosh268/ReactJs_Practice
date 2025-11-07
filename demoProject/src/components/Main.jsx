import React, { useContext, useState } from 'react'
import { context } from '../App';
import { FaTrashAlt } from "react-icons/fa";
const Main = () => {
    let [count,setcount]=useState(0);
    let demo=useContext(context);
    console.log(demo);
    let [car,setcar]=useState(demo)
    let [get,setget]=useState([{
      id:1,name :'sandy',status:true},
      { id:2,name :'chan',status:true},
        {id:3,name :'dhush',status:false},
         {id:4,name :'ayisha',status:false
    }])
    
  return (
    <main style={{height:'500px',padding:'10px',textAlign:'center',width:'540px',backgroundColor:'blue'}}>
    <div >
      <h3>{car.name}</h3>
        <h1 style={{fontSize:'50px'}}>count is - {count}</h1>
      <button onClick={()=>{
        setcount((pre)=>{
            return pre+1;
        })
      }} style={{fontSize:"20px",backgroundColor:'red'}}>Increase</button>
      
      <button onClick={()=>{
        setcount((pre)=>{
            return pre-1;
        })
      }} style={{fontSize:"20px",backgroundColor:'red'}}>Decrease</button>
     <div>
      <input type="text" />
      <button>add</button>
     </div>
     
     <ul>
      {
        get.map((item)=>{
          return(
            
          <li key={item.id}>
            
            <input type="checkbox" name="" id="" checked={item.status} />
            <label htmlFor="">{item.name}</label>
            <FaTrashAlt role="button" tabIndex={0} />
          </li>
          )

        })
      }
     </ul>
    </div>
    </main>
  )
}

export default Main
