import { createContext, Fragment, useState } from 'react'
import Header from './components/Header.Jsx';
import Context from './components/Context'
import Footer from './components/Footer'
import Context2 from './components/Context2';

export let userContext=createContext();
function App() {
  let  [user ,setName]=useState({uname : "sandy",age:35,email:"sandy@gmail.com"})
  
  console.log(userContext);
  
  return (
    <userContext.Provider value = {user }> 
    <>
      <Header />
      <Footer/>
    </>
    </userContext.Provider>
)
}

export default App
