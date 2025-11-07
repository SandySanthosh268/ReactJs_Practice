import { useEffect } from "react";
import { useState } from "react";

function useFetch(URL){
    
    let [data,setData]= useState([])
    let [error,setError]=useState("");
    let [isLoading,setLoading]= useState(true)
    useEffect(()=>{
        let fetchApi= async()=>{
            try{
                let response = await fetch(URL)
                if(response.ok){
                let data = await response.json()
                setData(data);
                }else{
                    throw new Error("Data not found")
                }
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
     

    return {data,error,isLoading};
}
export default useFetch;