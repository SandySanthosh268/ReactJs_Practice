import React, { useContext } from 'react'
import { userContext } from '../App'

const Header = () => { 
  let received = useContext(userContext);
  // let = received;
  return (
    <>
    <header style={{backgroundColor:'yellowgreen'}}>
        <h1>Todo List </h1>
        <span style={{fontSize:'3em'}}>{received.uname.split(0,1)}</span>
    </header>
    </>
  )
}

export default Header
