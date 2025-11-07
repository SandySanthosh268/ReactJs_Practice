import React, { useState } from 'react'
import ProductItem from './ProductItem';

const Product = () => {
    let [product,setProduct] =useState({name:"IPhone",price:10000,description:"8GB RAM with multiple "});
  return (
    <div>
      <h1>welcome to my shop</h1>
      <ProductItem /> 

    </div>
  )
}

export default Product
