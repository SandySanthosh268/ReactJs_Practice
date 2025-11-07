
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
import NavBar from './components/NavBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import NotFound from './components/NotFound';
import NewProduct from './components/NewProduct';
import UpdateProduct from './components/updateProduct';
import WishList from './components/WishList';


if(!localStorage.getItem("cart")){
localStorage.setItem("cart",JSON.stringify ([]));
}
// let dataFromWeb= JSON.parse(localStorage.getItem("card"));
// console.log(dataFromWeb);

function App() {
  let user="sandy";
  return ( 
    <>
    <BrowserRouter>
    <NavBar/>
    <Routes>
      <Route path="/" element={ <Home/>} >
         <Route index element={<ShopOwner/>}/>
         <Route path='product' element={<Product/>}/>
      </Route>
      <Route path="/about" element={ <About/>} />
      <Route path="/todo-list" element={ <CommonFile/>}/>
      <Route path='/login/:UserName' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/shop' element={<Shop/>}/>
      <Route path='*' element={<NotFound/>}/>
      <Route path='/newProduct' element={<NewProduct/>}/>
      <Route path='/cards' element={<WishList/>}/>
      <Route path='/updateProduct/:id' element={<UpdateProduct/>}/>
    </Routes>
    </BrowserRouter>
    </>
  
)
}

export default App
