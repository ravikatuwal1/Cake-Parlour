import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Collapse } from 'react-bootstrap';
import { House, BarChart, PlusCircle, Basket, Bag, Cart, List, Gear } from 'react-bootstrap-icons';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css'

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  return (
    <div
      className="sidebar vh-100 d-flex flex-column p-3">
      <ul className="nav nav-pills flex-column mt-4">

        {/* Dashboard */}
        <li className="nav-item mb-2">
          <Link to="/" className={`nav-link text-dark d-flex align-items-center ${location.pathname === "/" && "active"}`}>
                <span className="icon-wrapper">
                  <House />
                </span>
            <span className="d-none d-md-inline mn">Dashboard</span>
          </Link>
        </li>

        {/* Add Product */}
        <li className="nav-item mb-2">
          <Link to="/addproduct" className={`nav-link text-dark d-flex align-items-center ${location.pathname === "/addproduct" && "active"}`}>
            <span className="icon-wrapper">
                  <PlusCircle />
                </span>
            <span className="d-none d-md-inline">Add Product</span>
          </Link>
        </li>

        {/* Ecommerce Collapse */}
        <li className="nav-item mb-2">
          <button
            className="btn nav-link text-dark d-flex align-items-center w-100 collapse-btn"
            onClick={() => setOpen(!open)}
            aria-controls="ecommerce-collapse"
            aria-expanded={open}>
                <span className="icon-wrapper">
                  <Basket />
                </span>
            <span className="d-none d-md-inline">Ecommerce</span>
          </button>
          <Collapse in={open}>
            <ul id="ecommerce-collapse" className="nav flex-column ms-3">
              <li className="nav-item">
                <Link to="/shop" className={`nav-link text-dark d-flex align-items-center ${location.pathname === "/shop" && "active"}`}>
                  <span className="icon-wrapper">
                  <Bag />
                </span>
                  <span className="d-none d-md-inline">Shop</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/checkout" className={`nav-link text-dark d-flex align-items-center ${location.pathname === "/checkout" && "active"}`}>
                  <span className="icon-wrapper">
                  <Cart />
                </span>
                  <span className="d-none d-md-inline">Checkout</span>
                </Link>
              </li>
            </ul>
          </Collapse>
        </li>

        {/* Product List */}
        <li className="nav-item mb-2">
          <Link to="/productlist" className={`nav-link text-dark d-flex align-items-center ${location.pathname === "/productlist" && "active"}`}>
            <span className="icon-wrapper">
                  <List />
                </span>
            <span className="d-none d-md-inline">Product List</span>
          </Link>
        </li>

        {/* Settings */}
        <li className="nav-item mb-2">
          <Link to="/settings" className={`nav-link text-dark d-flex align-items-center ${location.pathname === "/settings" && "active"}`}>
            <span className="icon-wrapper">
                  <Gear />
                </span>
            <span className="d-none d-md-inline">Settings</span>
          </Link>
        </li>
      </ul>

  
    </div>
  );
};

export default Sidebar;
