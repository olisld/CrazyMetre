import { useAPI } from "../Component/Hook/useAPI"
import { useEffect,useState } from "react"
import useDebugConsoleLog from "../Component/Hook/useDebugConsoleLog"
import {
    ModelCard,
    ModelHeader,
    ModelTitle,
    ModelDate,
    TaskList,
    TaskItem,
    ModelActionsMiddle,
    ModelActions,
    Button,
    ModelColumn,
    AlignMiddle
} from '../styled/MainPages/styled'


function Ronde(){
    const{data:models,isloading,fetchData:fetchModel,}=useAPI("http://localhost:5000")
    const {fetchData:fetchRonde,postData}=useAPI("http://localhost:5000")
// gestion des staes
const [selectedModel,setSelectedModel]=useState(null)
const [taskItem,setTaskItem]= useState([])

    useEffect(()=>{
        fetchModel("/models")
        fetchRonde('/ronde')
    },[])

    
useEffect(() => {
  if (selectedModel !== null) {
    setTaskItem(selectedModel.Taches.map(t => ({ ...t, fait: false, rater: false })))
  }
}, [selectedModel])

async function handleSaveModel(item){
    item={...selectedModel,
        Taches: taskItem
    }
    await postData('/ronde',item)
    await fetchRonde('/ronde')
    setSelectedModel(null)
}
useDebugConsoleLog("Case cocher",taskItem)
    return(
        <>
        {isloading ?(
            <p>...chargement</p>
        ):(
            <>
                {selectedModel === null && models.length>0 ?(
                    <ModelColumn>
                        {models.map((item,index)=>(
                            <ModelCard key={index}>
                                <ModelHeader>
                                <ModelTitle>{item.Title || "Sans titre"}</ModelTitle>
                                <ModelDate>Créé le {item.Date}</ModelDate>
                                </ModelHeader>

                                <TaskList>
                                    {item.Taches.map((tache, i) => (
                                        <TaskItem key={i}>
                                            <div>
                                                <strong>{tache.content}</strong>
                                                <div style={{ color: "#7f8c8d", fontSize: "13px" }}>
                                                {tache.equipement}
                                                </div>
                                            </div>
                                            {/* <input type="checkbox"/> */}
                                        </TaskItem>
                                    ))}
                                </TaskList>

                                <ModelActionsMiddle>
                                    <Button onClick={()=>setSelectedModel(item)}>Lancer la ronde</Button>
                                </ModelActionsMiddle>
                            </ModelCard>

                        ))}
                    
                    </ModelColumn>

                ):models.length>0 &&(
                    <ModelCard>
                        <ModelHeader>
                        <ModelTitle>{selectedModel.Title || "Sans titre"}</ModelTitle>
                        <ModelDate>Créé le {selectedModel.Date}</ModelDate>
                        </ModelHeader>

                        <TaskList>
                            {selectedModel.Taches.map((tache, i) => (
                                <TaskItem key={i}>
                                    <div>
                                        <strong>{tache.content}</strong>
                                        <div style={{ color: "#7f8c8d", fontSize: "13px" }}>
                                        {tache.equipement}
                                        </div>
                                    </div>
                                    <AlignMiddle>
                                        Fait <input type="checkbox"
                                            checked={taskItem[i]?.fait || false}
                                            onChange={()=>{
                                                const updated = [...taskItem]
                                                updated[i].fait = !updated[i].fait
                                                setTaskItem(updated)
                                            }}
                                        
                                        />
                                        Rater <input type="checkbox"
                                            checked={taskItem[i]?.rater || false}
                                            onChange={()=>{
                                                const updated=[...taskItem]
                                                updated[i].rater = !updated[i].rater
                                                setTaskItem(updated)
                                                console.log(taskItem)
                                            }}
                                        />
                                    </AlignMiddle>
                                    
                                </TaskItem>
                            ))}
                        </TaskList>

                        <ModelActions>
                            <Button onClick={()=>handleSaveModel(selectedModel)}>Terminé</Button>
                            <Button  $cancel onClick={()=>setSelectedModel(null)}>Annuler</Button>
                        </ModelActions>
                    </ModelCard>

                )}
                
                
            </>
            

        )}
            
        </>
        
    )
}
export default Ronde