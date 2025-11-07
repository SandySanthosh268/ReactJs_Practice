import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import useFetch from './custom-hook/useFetch';
import {useDispatch} from 'react-redux';
import {addItem} from '../store/cartSlice'

const Shop = () => {
  // let [data,setData]= useState([])
  // let [error,setError]=useState("");
  // let [isLoading,setLoading]= useState(true)

  //   useEffect(()=>{
  //       fetch("http://localhost:4000/products ",{method : "GET"})
  //       .then((response)=>{
  //         if(response.ok){
  //            return response.json();
  //         }
  //         else{
  //           throw new Error("Search proper data...")
  //         }

  //       })
  //       .then((data)=>{ setData(data)
  //       })
  //       .catch((e)=>{
  //           setError(e.message)

  //       })
  //       .finally(()=>{
  //         setLoading(false);
  //       })
  //   },[])

  let newNavigate = useNavigate();

  let { data, error, isLoading, setData } = useFetch('http://localhost:4000/products');

  // console.log(data);
  let handleDelete = id => {
    axios.delete(`http://localhost:4000/products/${id}`).then(() => {
      Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!',
      }).then(result => {
        if (result.isConfirmed) {
          Swal.fire({
            title: 'Deleted!',
            text: 'Your file has been deleted.',
            icon: 'success',
          });
        }
      });
      let newProductList = data.filter(data => data.id !== id);
      setData(newProductList);
    });
  };
  let dispatch = useDispatch()
  let addItemToCart = (product)=>{
      dispatch(addItem(product))
  }

  if (isLoading) {
    return (
      <div>
        <h1>Loading....</h1>
      </div>
    );
  } else {
    return (
      <div>
        <article>
          <span>To Create New Product</span>
          <Button onClick={() => newNavigate('/newProduct')}>Click me </Button>
        </article>
        <h1>Product List</h1>
        {data.length !== 0 && (
          <section className="products">
            {data.map(product => {
              return (
                <Card key={product.id} style={{ width: '18rem' }} className="product">
                  <center>
                    <Card.Img
                      variant="top"
                      src={product.image}
                      style={{ width: '9rem', height: '12rem' }}
                    />
                  </center>
                  <Card.Body>
                    <Card.Title>{product.title}</Card.Title>
                    <center>
                      <Card.Text>{product.price}</Card.Text>
                    </center>
                  </Card.Body>
                  <Card.Footer
                    style={{
                      display: 'flex',
                      justifyContent: 'space-evenly',
                      alignItems: 'center',
                    }}
                  >
                    <Button variant="primary" onClick={()=>addItemToCart(product)}>Add Card</Button>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        newNavigate(`/updateProduct/${product.id}`);
                      }}
                    >
                      Edit
                    </Button>
                    <Button variant="danger" onClick={() => handleDelete(product.id)}>
                      Delete
                    </Button>
                  </Card.Footer>
                </Card>
              );
            })}
          </section>
        )}

        {error && <p>{error}</p>}
      </div>
    );
  }
};
export default Shop;
