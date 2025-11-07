
import './App.css';
import {BrowserRouter,Routes,Route, Link} from  'react-router-dom' 
import Home from "./components/Home";
import About from "./components/About";
import CommonFile from "./components/CommonFile";
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Shop from './components/Shop';
import Product from './components/Product';
import ShopOwner from './components/ShopOwner';
function App() {
  let user="sandy";
  return ( 
    <>
    <BrowserRouter>
    <ol>
      <li><Link to='/'> Home</Link></li>
      <li><Link to='/about'> About</Link></li>
      <li><Link to='/todo-list'> Todo-List</Link></li>
      <li>< Link to={`/login/${user}`}> Login</Link></li>
      <li><Link to='/register'> Register</Link></li>
      <li> <Link to='/shop'> Shop </Link>  </li>
    </ol>
    <Routes>
      <Route path="/" element={ <Home/>} />
      <Route path="/about" element={ <About/>} />
      <Route path="/todo-list" element={ <CommonFile/>}/>
      <Route path='/login/:UserName' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/shop' element={<Shop/>}>
         <Route index element={<ShopOwner/>}/>
          <Route path='product' element={<Product/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
    </>
  
)
}

export default App
