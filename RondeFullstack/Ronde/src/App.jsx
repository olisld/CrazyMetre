import { useEffect } from 'react'

// import './App.css'
// Import de page ou de composant
import Header from './Component/header'
import MainPages from './Pages/PagesArchive/MainPages'
import Model from './Pages/Model'
import Archive from './Pages/Archive'
import Ronde from './Pages/Ronde'
import Main from './Pages/DecoupageMainPages/main'
import styled from 'styled-components'
import { Routes,Route, } from 'react-router-dom'
import Help from './Component/Help'
// Import page de test
import MainApi from './Pages/mainApi'
// Import du hook de l'API pour que les données soit charger des le début
import { useAPI } from './Component/Hook/useAPI'
const DivInline = styled.div`
  display: flex;
`
function App() {
  // const {fetchData}= useAPI("http://localhost:5000")
  // useEffect(()=>{
  //   fetchData("/models")
  // },[])
  return (
    <DivInline>
      <Header/>
      <Routes>
        <Route path='/Help' element={<Help/>}/>
        <Route path='/' element={<Main/>}/>
        <Route path='/model' element={<Model/>}/>
        <Route path='/archive' element={<Archive/>}/>
        <Route path='/ronde' element={<Ronde/>}/>
        <Route path='/mainAPI' element={<MainApi/>}/>
      </Routes>
    </DivInline>
  )
}

export default App
