import { useState } from "react";

export function useAPI(url){
    const [isloading,setIsLoading]= useState(false);
    const[errorApi,setErrorApi]=useState(null)
    const [data,setData]= useState([])

    async function fetchData(endpoint) {

        try{
            setIsLoading(true)
            const response =await fetch(url+endpoint)
            const data = await response.json()
            setData(data)    
        }
        catch(err){
            console.log("Erreur de récupération des donné methode GET"+ err)
            setErrorApi(err)
        }
        finally{
            setIsLoading(false)
        }
    }

    async function postData(endpoint,body={}){
        try{
            const response = await fetch(`${url}${endpoint}`,{
                method:"POST",
                headers:{
                    "Content-Type": "application/json"
                },
                body:JSON.stringify(body)
            })
           const addData =response.json()
           return addData
        }
        catch(err){
            console.log(err)

        }
        finally{
            setIsLoading(false)
        }
    }
    async function deleteData(endpoint,id){
        try{
            const response = await fetch(`${url}${endpoint}/${id}`,{
                method: "delete"
            })
            const deleted = await response.json()
            return deleted
        }
        catch(err){
            console.log(err)
        }
        finally{
            setIsLoading(false)
        }
    }
    async function updatedData(endpoint,index,body){
        try {
        const response = await fetch(`${url}${endpoint}/${index}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        })
        if (!response.ok) throw new Error("Erreur UPDATE")
        const updated = await response.json()
        return updated
        } catch(err) {
            setErrorApi(err)
        } finally {
            setIsLoading(false)
        }

    }
    return{isloading, errorApi, data,fetchData,postData,deleteData,updatedData}

}