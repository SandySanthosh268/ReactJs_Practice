import React from 'react'

const ProductItem = ({product}) => {
    // console.log(props);
    console.log(product);
    
    
  return (
    <div>
        <h2>products</h2>
        <li style={{backgroundColor:"red",borderBlockColor:'blueviolet',height:'100px',width:'300px'}}>
            <ol>{product.name}</ol>
            <ol> {product.price}</ol>
            <ol>{product.description}</ol>
        </li>
    </div>
  )
}

export default ProductItem
