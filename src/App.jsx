import React from 'react'
import Navbar from './components/Navbar'
import Create from './components/Create'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Read from './components/Read'
import Update from './components/Update'
function App() {
  return (
    <div>
      <BrowserRouter>
          <Navbar>
          </Navbar>
          <Routes>
            <Route path="/" element={<Create/>}/>
            <Route path="/read" element={<Read/>}/>
            <Route path="/edit/:id" element={<Update/>}></Route>
          </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App
