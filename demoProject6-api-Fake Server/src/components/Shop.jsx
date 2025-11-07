import React, { useState } from 'react'
import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'

const Shop = () => {

  let [count ,setCount]=useState(0);

  // useEffect(()=>{
  //   console.log("useEffect start");
    
  // })

  //  useEffect(()=>{
  //   console.log("useEffect start");
    
  // },[])


   useEffect(()=>{
    console.log("useEffect start");
    
  },[count])


  console.log("use....");
  
  
  return (
    <div>
      <h1>Shop</h1>
      <h1>count {count}</h1>
      <button onClick={()=>{
        return setCount(count+1);
      }}>Increase</button>
      <Outlet/>
    </div>
  )
}

export default Shop
