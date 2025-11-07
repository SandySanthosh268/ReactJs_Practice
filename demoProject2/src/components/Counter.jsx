import React, { useState } from 'react'

const Counter = () => {
    // let count= 0;
    function increCounter(){
        setCount( (precount)=>{
           return  precount+1; 

        });
        console.log(count);
        
    }
    function decreCounter(){
        setCount((precount)=>{
            return precount-1;

        });
        console.log(count);
        
    }
    let [count,setCount] =useState(0);
    // let [data,setData]=useState("loading");
    return (
    <div>
      <h3>Hii I am Counter : 🤞{count} </h3>
      <button onClick={increCounter}>Increase</button>
      {count>=10?(<p>you have reached 10❤</p>):(<p><span>🐱‍🏍</span></p>)}
      {count<0?(<p>your are bad <span>🤷‍♂️</span></p>):(null)};
      {
        count>=20 && <p>your reached 20 ,you are great💋</p>
      }
      <button onClick={decreCounter}>Decrease</button>
    </div>
  )
}

export default Counter


