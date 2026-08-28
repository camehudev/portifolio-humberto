import './App.css'
// import NavBar from "./components/NavBar"
import Home from "./pages/Home"
// import Sobre from "./pages/Sobre"
// import Projetos from "./pages/Projetos"
// import Contato from "./pages/Contato"

import { BrowserRouter, Routes, Route } from 'react-router-dom'


function App() {
    return (
    <>
    
      <BrowserRouter>
       {/* <NavBar /> */}
      <Routes>
        <Route path='/' element={<Home />}/>
        {/* <Route path='/sobre' element={<Sobre />}/>
        <Route path='/projetos' element={<Projetos />}/>
        <Route path='/contato' element={<Contato />}/> */}
      </Routes>
    
      </BrowserRouter>
    </>
  )
}

export default App
