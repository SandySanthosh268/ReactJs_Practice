import { useReducer } from 'react';
import './App.css';

function App() {
  // const [count, setCount] = useState(0)

  let reducer = (state, counterAction) => {
    console.log(counterAction);
    console.log(state);
    
    
    switch (counterAction.type) {
      case 'increment':
        return { ...state, count: state.count + 1 };
      case 'decrement':
        return { ...state, count: state.count - 1 };
      case 'reset':
        return { ...state, count: 0 };
      default:
        return { state };
    }
  };
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  // console.log(state);
  // console.log(dispatch);

  return (
    <>
      <h1>Use reducer</h1>
      <div className="card">
        <button onClick={() => {return dispatch({type:'increment'})}}>Increase</button>
        <button onClick={() => {return dispatch({type:'decrement'})}}>Decrease</button>
        <p>{state.count}</p>
        <button onClick={() => {return dispatch({type:'reset'})}}>Reset</button>
      </div>
    </>
  );
}

export default App;
