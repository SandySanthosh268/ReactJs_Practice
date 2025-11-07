import { createContext, useState } from "react"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Main from "./components/Main"

export let context=createContext()
function App() {
  let car = {
    name : "yamaha",
    color : "red",
    model  :"2002"
  }
  let [user,setuser]= useState(car);

  return (
  <context.Provider value={user}>
    <>
    <Header/>
    <Main/>
    <Footer/>

    </>
    </context.Provider>

  )
}

export default App
