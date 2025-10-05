import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import CustomNavbar from './Components/Navbar/Navbar.jsx'
import Admin from './Pages/Admin/Admin.jsx'
const App = () => {
  return (
    <div className="app-container">
      <CustomNavbar />
      <Admin />
    </div>
  )
}

export default App
