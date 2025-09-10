import styled ,{keyframes}from "styled-components"
import { AiOutlinePlus } from "react-icons/ai"
import { useState } from "react"

// Animation
const ZoomIn = keyframes`
    from {
        opacity: 0.5;
        transform: scale(0.95);
    } to {
        opacity: 1;
        transform: scale(1);
    }
`;

// Fond général
const PagesStyled = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height:100vh;
  height: auto;
  background: #f4f6f9; 
  padding: 20px;
  font-family: Arial, sans-serif;
`;

// Titre
const TitleContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
`;
const Titre = styled.h1`
  color: #333;
`;

// Page modèle
const ModelPages = styled.div`
  background: #fff;
  margin: 20px auto;
  padding: 30px;
  width: 80%;
  max-width: 800px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  animation: ${ZoomIn} 0.5s ease-out;
`;

// Liste des tâches
const LiTache = styled.li`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: start;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 12px;
  background: #fafafa;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
`;

// Conteneur colonne pour organiser contenu et boutons
const DivListeDisplayColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

// Boutons
const Button = styled.button`
  background: ${props => props.danger ? "#e74c3c" : props.cancel ? "#95a5a6" : "#3498db"};
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 5px;
  transition: 0.3s;

  &:hover {
    background: ${props => props.danger ? "#c0392b" :props.cancel ? "#7f8c8d" :"#2980b9"};
  }
`;

const PrimaryButton = styled(Button)`
  margin: 20px auto;
  display: block;
`;
 const ModelButton = styled(Button)`
    width: 20%;
 `
 const DivAlignSpaceAround = styled.div`
    display:flex;
    justify-content:space-Around;
 `
// Inputs
const Input = styled.input`
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  outline: none;
  font-size: 14px;
  transition: 0.2s;

  &:focus {
    border-color: #3498db;
    box-shadow: 0 0 4px rgba(52,152,219,0.5);
  }
`;

// Formulaire
const FormNewTask = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
`;

// Conteneur bouton nouveau modèle
const DivNouveauModel = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-left: 20px;
`;

// Affichage des différents model

// Carte qui contient un modèle existant
const DispositionCard = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); 
  gap: 20px;
  margin: 20px 0;
`;
const ModelCard = styled.div`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  padding: 20px;
  margin: 20px auto;
  width: 70%;
  max-width: 700px;
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-3px);
  }
`;

// Header de la carte (titre + date alignés)
const ModelHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

// Titre du modèle
const ModelTitle = styled.h2`
  margin: 0;
  color: #2c3e50;
`;

// Date du modèle
const ModelDate = styled.span`
  color: #7f8c8d;
  font-size: 14px;
`;

// Liste des tâches dans un modèle existant
const TaskList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 15px 0;
`;

// Élément tâche affiché dans un modèle existant
const TaskItem = styled.li`
  background: #f9f9f9;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #eee;
  margin-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

// Zone boutons Modifier/Supprimer sous chaque modèle
const ModelActions = styled.div`
  display: flex;
  justify-content:space-between;
  gap: 10px;
`;

// -------------------------
// Composant principal
// -------------------------
function MainPages(){
    const [PagesIsOpen,SetPagesIsOpen] = useState(false);

    const [NewTache,SetNewTaches] = useState([]);
    const [isNewTache,SetIsNewTache]= useState(false);

    const [isEditing,setIsEditing] = useState(false);
    const [indexEditing,setIndexEditing]=useState(null); 

    const [content,setContent] =useState("");
    const [equipement,setEquipement]= useState("");

    const [model,setModel] =useState([]);
    function HandleOpenpages(){ SetPagesIsOpen(true) }
    function HandleOpenFormTask(){ SetIsNewTache(true) }

    function HandleSubmitTask(e){
        e.preventDefault();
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
        setEquipement("");
        SetIsNewTache(false);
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
        const NouveauModel = {
            Title:"",
            Date:new Date().toISOString().split("T")[0],
            Taches:[...NewTache]
        }
        setModel([...model,NouveauModel])
        SetNewTaches([]);    
        SetPagesIsOpen(false)        
    

    }
    function CancelModel(){
        SetPagesIsOpen(false)
    }

    return(
        <>
            <PagesStyled>
                {!PagesIsOpen && model.length === 0 &&(
                    <TitleContainer>
                        <Titre>Commencer</Titre>
                    </TitleContainer>
                )}
{/* Affichage des model Existant */}
                {!PagesIsOpen && model.length > 0 && (
                    <DispositionCard>
                        {model.map((item, index) => (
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
                                </TaskItem>
                            ))}
                            </TaskList>

                            <ModelActions>
                            <Button>Modifier</Button>
                            <Button danger>Supprimer</Button>
                            </ModelActions>
                        </ModelCard>
                        ))}
                    </DispositionCard>
                )}
{/* Affichage de la feuille de model a creer avec ajout de tâche */}
                {PagesIsOpen ? (
                    <>
                      <ModelPages>
                          <h1 style={{textAlign:"center"}}>Nouveau Modèle</h1>

                          <ul style={{padding: "0", listStyle:"none"}}>
                              {NewTache.map((tache,index)=>{
                                  if (isEditing && indexEditing === index) return null;
                                  return(
                                      <LiTache key={index}>
                                          <DivListeDisplayColumn>
                                              <div>{tache.content}</div>
                                              <div style={{color:"#666", fontSize:"14px"}}>{tache.equipement}</div>
                                          </DivListeDisplayColumn>
                                          <DivListeDisplayColumn>
                                              <Button danger onClick={()=>DeleteTask(index)}>Supprimer</Button>
                                              <Button onClick={()=>UpdateTask(index)}>Modifier</Button>
                                          </DivListeDisplayColumn>
                                      </LiTache>
                                  )
                              })}  
                          </ul>
{/* Bouton Pour ajouter une tâche */}
                          {!isNewTache && (
                              <PrimaryButton onClick={HandleOpenFormTask}>
                                  <AiOutlinePlus style={{ marginRight: "8px" }} /> Nouvelle Tâche
                              </PrimaryButton>
                          )}
{/* Formulaire de création de Tache afficher lors du clique sur le bouton "Nouvelle Tache" ou lors de la modification d'une tâche avec le bouton modifier */}
                          {isNewTache && (
                              <FormNewTask onSubmit={HandleSubmitTask}>
                                  <Input 
                                      type="text" 
                                      placeholder="Contenu de la tâche" 
                                      value={content}
                                      onChange={(e)=>setContent(e.target.value)}
                                  />
                                  <Input 
                                      type="text"
                                      placeholder="Équipement de la tâche" 
                                      value={equipement}
                                      onChange={(e)=>setEquipement(e.target.value)}
                                  />
                                  <Button type="submit">{isEditing ? "Modifier la tâche": "Créer la tâche"}</Button>
                                  {!isEditing && (
                                      <Button cancel type="button" onClick={()=>SetIsNewTache(false)}>Annuler</Button>
                                  )}
                              </FormNewTask>
                          )}
                      </ModelPages>
                      <DivAlignSpaceAround>
                          <ModelButton type="Button" onClick={HandleSaveModel}>Enregistrer le modèle</ModelButton>
                          <ModelButton  cancel type="Button" onClick={CancelModel}>Annuler</ModelButton>
                      </DivAlignSpaceAround>
                    
                    </>
                ) : (
// Affichage du Bouton pour ouvrir un nouveau model 
                    <DivNouveauModel>
                        <PrimaryButton onClick={HandleOpenpages}>
                            <AiOutlinePlus style={{ marginRight: "8px" }}/> Nouveau Modèle
                        </PrimaryButton>
                    </DivNouveauModel>

                    
                )}
                
            </PagesStyled>
            
        </>
    )
}

export default MainPages;