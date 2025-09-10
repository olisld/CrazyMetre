import {
    ModelCard,
    ModelHeader,
    ModelTitle,
    ModelDate,
    TaskList,
    TaskItem,
    ModelActions,
    Button
} from '../../styled/MainPages/styled'

function ModelCardComponnent({model,onDeleteModel,onUpdateModel}){


    return(

        <ModelCard>
            <ModelHeader>
            <ModelTitle>{model.Title || "Sans titre"}</ModelTitle>
            <ModelDate>Créé le {model.Date}</ModelDate>
            </ModelHeader>

            <TaskList>
            {model.Taches.map((tache, i) => (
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
            <Button onClick={onUpdateModel}>Modifier</Button>
            <Button $danger onClick={onDeleteModel}>Supprimer</Button>
            </ModelActions>
        </ModelCard>


    )

}
export default ModelCardComponnent