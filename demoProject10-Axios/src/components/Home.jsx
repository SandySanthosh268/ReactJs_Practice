import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <h1>Wecome to the home page</h1>
      
      <Outlet/>
      <Link to='product' > Product </Link>
    </div>
  )
}

export default Home
