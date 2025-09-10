import styled from "styled-components"
import { NavLink } from "react-router-dom"
const Page = styled.div`
    width: 220px;
    height:auto;
    min-height: 100vh;
    background-color: #f5f5f5; /* gris clair */
    display: flex;
    flex-direction: column;
    padding: 20px;
    gap: 12px;
    border-radius:10px;
`
function Header(){
    return(
        <Page>
            <img  alt="Logo" />
            <h1>
                Header
            </h1>
            <NavLink to="/Help">Help</NavLink>
            <NavLink to="/">Accueil</NavLink>
            <NavLink to="/ronde">Lancer une ronde</NavLink>
            <NavLink to="/model">Gérer les modèles</NavLink>
            <NavLink to="/archive">Ancienne Ronde</NavLink>
            <NavLink to="/mainAPI">API</NavLink>
        </Page>

    )
}
export default Header