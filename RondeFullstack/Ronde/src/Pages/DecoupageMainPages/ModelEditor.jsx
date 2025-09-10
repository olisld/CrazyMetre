// import d'outils
import { AiOutlinePlus } from "react-icons/ai"

// import du Style
import {
    ModelPages,
    LiTache,
    DivListeDisplayColumn,
    Button,
    PrimaryButton,
    FormNewTask,
    Input,
    DivAlignSpaceAround,
    ModelButton,
    ErrorMessage


}from "../../styled/MainPages/styled"

function ModelEditor({
    NewTache,
    isEditing,
    indexEditing,
    DeleteTask,
    UpdateTask,
    isNewTache,
    HandleOpenFormTask,
    HandleSubmitTask,
    content,
    setContent,
    equipement,
    setEquipement,    
    HandleSaveModel,
    CancelModel,
    CancelTask,
    isError,
    error
})
{
    return(
        <>
            <ModelPages>
                <h1 style={{textAlign:"center"}}>Nouveau Modèle</h1>
                {isError && !isNewTache &&(<ErrorMessage>{error}</ErrorMessage>)}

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
                                    <Button $danger onClick={()=>DeleteTask(index)}>Supprimer</Button>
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
                    <>
                        {isError && <ErrorMessage>{error}</ErrorMessage>}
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
                                <Button $cancel type="button" onClick={CancelTask}>Annuler</Button>
                            )}
                        </FormNewTask>
                    </>
                )}
            </ModelPages>
            <DivAlignSpaceAround>
                <ModelButton type="Button" onClick={HandleSaveModel}>Enregistrer le modèle</ModelButton>
                <ModelButton  $cancel type="Button" onClick={CancelModel}>Annuler</ModelButton>
            </DivAlignSpaceAround>    

        
        </>
       
    )
}
export default ModelEditor