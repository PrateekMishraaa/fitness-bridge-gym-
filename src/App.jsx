import React from 'react'
import {BrowserRouter as Router ,Routes,Route} from "react-router-dom"
import GymVerificationForm from "../src/Pages/GymVerificationForm.jsx"

import GymVerificationData from './Pages/GymVerificationData.jsx'
const App = () => {
  return (
  <>
  <Router>
    <Routes>
      <Route path='/' element={<GymVerificationForm/>}/>
      <Route path='/client-data' element={<GymVerificationData/>}/>
      {/* <Route path='/data-display' element={<DataDisplay/>}/> */}
    </Routes>
  </Router>
  </>
  )
}

export default App
