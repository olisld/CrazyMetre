import { useState } from "react"
import useDebugConsoleLog from "./Hook/useDebugConsoleLog"
function Help(){
    const[content,setContent]= useState("")

    function IsEmpty(Content){
       return  Content.trim() === "";
  }
  
  function handleSubmit(e) {
    e.preventDefault(); // éviter le rechargement de page
    if (IsEmpty(content)) {
      alert("Le champ est vide !");
    } else {
      alert("Le champ contient : " + content);
    }
  }

  useDebugConsoleLog(IsEmpty(content))
    return(

        <form action="" onSubmit={handleSubmit}>
            <input type="text" name="" id="" value={content} onChange={(e)=>setContent(e.target.value)}/>
            <input type="submit" onClick={()=>IsEmpty(content)} />
        </form>
    )
        
        
    

}
export default Help