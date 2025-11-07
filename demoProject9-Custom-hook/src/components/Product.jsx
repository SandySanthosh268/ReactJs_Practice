import React from 'react'
import useFetch from './custom-hook/useFetch'

const Product = () => {
 let {data}= useFetch("https://fakestoreapi.com/products")
  return (
    <div>
      <h1>Product Page</h1>
      <h2>products count {data.length}</h2>
    </div>
  )
}

export default Product
