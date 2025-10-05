import React from 'react'
import Sidebar from '../../Components/Sidebar/Sidebar'
import { Routes, Route } from 'react-router-dom'
import AddProduct from '../../Components/AddProduct/AddProduct.jsx'
import ListProduct from '../../Components/ListProduct/ListProduct.jsx'
import './Admin.css'

const Admin = () => {
  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-main">
        <Routes>
          <Route path="/" element={<h1>Welcome to Admin Panel</h1>} />
          <Route path="/addproduct" element={<AddProduct />} />
          <Route path="/productlist" element={<ListProduct />} />
        </Routes>
      </div>
    </div>
  )
}

export default Admin
