import { useEffect } from "react";
import { useState } from "react";
import axios from "axios"
function useFetch(URL){
    
    let [data,setData]= useState([])
    let [error,setError]=useState("");
    let [isLoading,setLoading]= useState(true)
    useEffect(()=>{
        let fetchApi= async()=>{
            try{
                // let response = await fetch(URL);
                let response= await axios.get(URL);
                setData(response.data);
                
                // if(response.ok){
                // let data = await response.json()
                // setData(data);
                // }else{
                //     throw new Error("Data not found")
                // }
            }
            catch(error){
                setError(error.message)

            }
            finally{
                 setLoading(false)
            }


        }
        fetchApi();

    },[]);
     

    return {data,error,isLoading,setData};
}
export default useFetch;