import React, { useContext } from 'react'
import Product from '../components2/Product'
import { userContext } from '../App'

const Context2 = () => {
    let  name  =useContext( userContext );

    let {uname,s1,email}=name;
    // let firstLetter= uname.
    console.log(name);
    console.log(name.uname);
    

    
  return (
    <div>
      <main>
        <h1>{uname}</h1>
        <h1>{name.age}</h1>
        <a >{email}</a>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolores fugit rem exercitationem culpa? Nesciunt vero amet odio voluptas laborum autem fugit, ut esse itaque magnam aliquid dolore sit saepe perspiciatis.</p>
        {/* <Product/> */}

      </main>
    </div>
  )
}

export default Context2
