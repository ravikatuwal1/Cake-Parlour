import React, { useContext, useState } from "react";
import "./Navbar.css";
import logo from "../Assets/img/logos/MeroCakeFevicon.jpg";
import cart_icon from "../Assets/img/icons/shop-cart-icon.png";
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import { X, Menu } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menu, setMenu] = useState("shop");
  const { getTotalCartItems } = useContext(ShopContext);

  return (
    <div className="navbar">
      {/* Left side: Hamburger + Logo */}
      <div className="nav-left">
        <button className="hamburger" onClick={() => setMenuOpen(true)}>
          <Menu size={28} />
        </button>
        <div className="nav-logo" onClick={() => setMenu("shop")}>
          <Link to="/">
            <img
              className="nav-logo-img"
              src={logo}
              alt="Logo of Mero Cake Biratnagar"
            />
          </Link>
        </div>
      </div>

      {/* Center: Menu (visible only in desktop) */}
      <ul className="nav-menu desktop-menu">
        <li onClick={() => setMenu("cake")}>
          <Link className="nav-link" to="/cake">Cake</Link>
          {menu === "cake" && <hr />}
        </li>
        <li onClick={() => setMenu("icecream")}>
          <Link className="nav-link" to="/icecream">Icecream</Link>
          {menu === "icecream" && <hr />}
        </li>
        <li onClick={() => setMenu("sides")}>
          <Link className="nav-link" to="/sides">Sides</Link>
          {menu === "sides" && <hr />}
        </li>
        <li onClick={() => setMenu("gifts")}>
          <Link className="nav-link" to="/gifts">Gifts</Link>
          {menu === "gifts" && <hr />}
        </li>
        <li onClick={() => setMenu("blog")}>
          <Link className="nav-link" to="/blog">Blog</Link>
          {menu === "blog" && <hr />}
        </li>
        <li onClick={() => setMenu("connect")}>
          <Link className="nav-link" to="/connect">Connect</Link>
          {menu === "connect" && <hr />}
        </li>
      </ul>

      {/* Right side: Login + Cart */}
      <div className="nav-login-cart">
        {localStorage.getItem('auth-token')?<button onClick={()=>{localStorage.removeItem('auth-token'); window.location.replace('/')}}>Logout</button>:<Link to="/login"> <button>Login</button></Link>}
        
        <Link to="/cart"><img src={cart_icon} alt="Fast, easy and reliable Cart of Mero Cake Biratnagar"/></Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>

      {/* Drawer Menu (mobile only) */}
      <div className={`nav-drawer ${menuOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setMenuOpen(false)}>
          <X size={28} />
        </button>
        <ul className="nav-menu mobile-menu">
          <li onClick={() => { setMenu("cake"); setMenuOpen(false); }}>
            <Link className="nav-link" to="/cake">Cake</Link>
            {menu === "cake" && <hr />}
          </li>
          <li onClick={() => { setMenu("icecream"); setMenuOpen(false); }}>
            <Link className="nav-link" to="/icecream">Icecream</Link>
            {menu === "icecream" && <hr />}
          </li>
          <li onClick={() => { setMenu("sides"); setMenuOpen(false); }}>
            <Link className="nav-link" to="/sides">Sides</Link>
            {menu === "sides" && <hr />}
          </li>
          <li onClick={() => { setMenu("gifts"); setMenuOpen(false); }}>
            <Link className="nav-link" to="/gifts">Gifts</Link>
            {menu === "gifts" && <hr />}
          </li>
          <li onClick={() => { setMenu("blog"); setMenuOpen(false); }}>
            <Link className="nav-link" to="/blog">Blog</Link>
            {menu === "blog" && <hr />}
          </li>
          <li onClick={() => { setMenu("connect"); setMenuOpen(false); }}>
            <Link className="nav-link" to="/connect">Connect</Link>
            {menu === "connect" && <hr />}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
