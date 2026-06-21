import React from 'react'
import {BrowserRouter as Router ,Routes,Route} from "react-router-dom"
import GymVerificationForm from "../src/Pages/GymVerificationForm.jsx"
import DataDisplay from './Pages/DataDisplay'
const App = () => {
  return (
  <>
  <Router>
    <Routes>
      <Route path='/' element={<GymVerificationForm/>}/>
      {/* <Route path='/data-display' element={<DataDisplay/>}/> */}
    </Routes>
  </Router>
  </>
  )
}

export default App
