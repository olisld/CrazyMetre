// import d'outils
import { useState } from "react";
import { AiOutlinePlus } from "react-icons/ai"
import { useAPI } from "../../Component/Hook/useAPI";
//Import de tous les styled nécessaire
import {
  PagesStyled,
  TitleContainer,
  Titre,
  PrimaryButton,
  DivNouveauModel,
  DispositionCard,} from "../../styled/MainPages/styled";

  // Import des composants
  import ModelCardComponnent from "./ModelCard";
  import ModelEditor from "./ModelEditor";

  // Hook de debogage
  // import useDebugConsoleLog from "../../Component/Hook/useDebugConsoleLog";
function Main(){
  // Declaration du Hook de l'API
  const {isloading, errorApi, data,fetchData,postData}= useAPI("http://localhost:5000")

  const [PagesIsOpen,SetPagesIsOpen] = useState(false);
  
  const [NewTache,SetNewTaches] = useState([]);
  const [isNewTache,SetIsNewTache]= useState(false);

  const [isEditing,setIsEditing] = useState(false);
  const [indexEditing,setIndexEditing]=useState(null); 

  const [content,setContent] =useState("");
  const [equipement,setEquipement]= useState("");
// Etat des model
  const [model,setModel] =useState([]);
  const[isEditingModel,setIsEditingModel]= useState(false)
  const [indexEditingModel,setIndexEditingModel]= useState(null);

// Declaration du tableau d'erreur
const[error,setError]= useState("");
const [isError,setIsError]=useState(false)

// Verification des formulaires
  function IsEmpty(Content){
    return  Content.trim() === "";
  }
// Function gérant l'ouverture des différentes sections
  function HandleOpenpages(){ SetPagesIsOpen(true) }
  function HandleOpenFormTask()
  { 
    setError("")  
    SetIsNewTache(true) }
// Function gérant la soumission des données des taches dans les models et leur enregistrement 
  function HandleSubmitTask(e){
      e.preventDefault();
      if(IsEmpty(content)|| IsEmpty(equipement)){
        setError("Vous devez remplir tous les champs")
        setIsError(true)
      }else{
        const newTask ={ content, equipement };

        if(isEditing){
            const updatedTasks = [...NewTache];
            updatedTasks[indexEditing]= newTask;
            SetNewTaches(updatedTasks);
            setIsEditing(false);
            setIndexEditing(null);
        }else{
            SetNewTaches([...NewTache, newTask]);
        }
        setContent("");
        setError("")
        setEquipement("");
        SetIsNewTache(false);
      }
      
  }

  function CancelTask(){
    SetIsNewTache(false)
    setContent("")
    setEquipement("")
    setError("")
  }
  function DeleteTask(index){
      const updatedTasks = NewTache.filter((_, i) => i !== index);
      SetNewTaches(updatedTasks);
  }
  function UpdateTask(index){
      setIsEditing(true);
      setIndexEditing(index);
      SetIsNewTache(true);
      setContent(NewTache[index].content);
      setEquipement(NewTache[index].equipement);
  }

  function HandleSaveModel(){
    
    if (NewTache.length===0){
      setError("Vous devez avoir au moins une tâche pour enregistrer ce model")
      setIsError(true)
    }else{
      const NouveauModel = {
          Title:"",
          Date:new Date().toISOString().split("T")[0],
          Taches:[...NewTache]
      }
      
      if(isEditingModel){
          const updatedModel =[...model]
          updatedModel[indexEditingModel] = NouveauModel
          setModel(updatedModel)
          SetPagesIsOpen(false)
          setIndexEditingModel(null)
          setIsEditingModel(false)
      }else{
        setModel([...model,NouveauModel])
      }
      setIsError(false)
      SetNewTaches([]);    
      SetPagesIsOpen(false)        
    }        
  }

  function CancelModel(){
      SetPagesIsOpen(false)
      SetIsNewTache(false)
      SetNewTaches([])
      setContent("")
      setEquipement("")
      setError("")
  }

  function UpdateModel(index){
    setIsEditingModel(true)
    setIndexEditingModel(index)
    SetNewTaches(model[index].Taches)
    SetPagesIsOpen(true)
  }

  function DeleteModel(index){
    const updatedModels = model.filter((_, i) => i !== index);
    setModel(updatedModels);
  }
  // useDebugConsoleLog(isEditingModel,"isEditingModel")
  return(
      <PagesStyled>
        {!PagesIsOpen && model.length === 0 &&(
          <TitleContainer>
              <Titre>Commencer</Titre>
          </TitleContainer>
        )}
{/* Affichage des model Existant */}
        {!PagesIsOpen && model.length > 0 && (
          <DispositionCard>
            {model.map((item,index)=>(
              <ModelCardComponnent key={index} model={item} onDeleteModel={()=>DeleteModel(index)} onUpdateModel={()=>UpdateModel(index)} />
            ))

            }
          </DispositionCard>
        )}
{/* Affichage de la feuille de model a creer avec ajout de tâche */}
        {PagesIsOpen ?(
          <ModelEditor
            NewTache={NewTache}
            isEditing={isEditing}
            indexEditing={indexEditing}
            DeleteTask={DeleteTask}
            UpdateTask={UpdateTask}
            isNewTache={isNewTache}
            HandleOpenFormTask={HandleOpenFormTask}
            HandleSubmitTask={HandleSubmitTask}
            content={content}
            setContent={setContent}
            equipement={equipement}
            setEquipement={setEquipement}
            SetIsNewTache={SetIsNewTache}
            HandleSaveModel={HandleSaveModel}
            CancelModel={CancelModel}
            CancelTask={CancelTask}
            isError={isError}
            error={error}
          />
          
        ):(
          <DivNouveauModel>
              <PrimaryButton onClick={HandleOpenpages}>
                  <AiOutlinePlus style={{ marginRight: "8px" }}/> Nouveau Modèle
              </PrimaryButton>
          </DivNouveauModel>
        )}
      </PagesStyled>
  )
}

export default Main