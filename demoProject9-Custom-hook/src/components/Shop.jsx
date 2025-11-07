import React, { useState } from 'react'
import { useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Outlet } from 'react-router-dom'

import useFetch from './custom-hook/useFetch'

const Shop = () => {

// let [data,setData]= useState([])
// let [error,setError]=useState("");
// let [isLoading,setLoading]= useState(true)

//   useEffect(()=>{
//       fetch("http://localhost:4000/products ",{method : "GET"})
//       .then((response)=>{
//         if(response.ok){
//            return response.json();
//         }
//         else{
//           throw new Error("Search proper data...")
//         }
        
//       })
//       .then((data)=>{ setData(data)
//       })
//       .catch((e)=>{
//           setError(e.message)
          
//       })
//       .finally(()=>{
//         setLoading(false);
//       })
//   },[])


let {data,error,isLoading} = useFetch("https://fakestoreapi.com/products");

console.log(data);


if(isLoading){
 return  <div>
    <h1>Loading....</h1>
  </div>
}else{
  return (
    <div>
      <h1>Product List</h1>
      {
        data.length !==0 && 
     <section className='products'>
        {
          data.map((product)=>{
      return (
      <Card key={product.id} style={{ width: '18rem' }} className='product'>
        <center>
      <Card.Img variant="top" src={product.image} style={{width:'9rem',height:'12rem'}}/>
      </center>
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text style={{overflow:'scroll',height:"200px"}}>
         {product.description}
        </Card.Text>
        
      </Card.Body>
      <Card.Footer style={{display:"flex",justifyContent:'space-evenly',alignItems:'center'}}>
        <Card.Text>{product.price}</Card.Text>
        <Button variant="primary">Add Card</Button>
      </Card.Footer>
    </Card>)
          })
        }
      </section>
      }
  
      {
        error && <p>{error}</p>
      }
    </div>
  )
}

}
export default Shop
