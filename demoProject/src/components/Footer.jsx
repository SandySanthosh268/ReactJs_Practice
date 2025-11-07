import React, { useContext } from 'react'
import { context } from '../App'
const Footer = () => {
  return (
    
    <div style={{backgroundColor:'red'}}>
    <footer>
      <h1 style={{textAlign:'center'}}>FOOTER</h1>
      <context.Consumer>
      {
        (value)=>{
          return <h5 style={{color:'black'}}>{value.model}</h5>
        } 
      }
        </context.Consumer>
       </footer>
    
    </div>
 
  )
}

export default Footer
