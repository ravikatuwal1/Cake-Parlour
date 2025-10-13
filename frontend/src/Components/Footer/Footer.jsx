import React from 'react'
import './Footer.css'
import footer_logo from '../Assets/img/logos/logo_big.jpg'
import instagram_icon from '../Assets/img/social/instagram.png'
import facebook_icon from '../Assets/img/social/facebook.png'
import tiktok_icon from '../Assets/img/social/tiktok.png'
import whatsapp_icon from '../Assets/img/social/whatsapp.png'
const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-logo">
            <img src={footer_logo} alt='Mero Cake Footer Logo' />
            <p>Mero Cake . com</p>
        </div>
        <ul className="footer-links">
            <li>Products</li>
            <li>Branches</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
        <div className="footer-social-icon">
            <div className="footer-icons-container">
                <img src={instagram_icon} alt="mero cake instagram icon" />
            </div>
            <div className="footer-icons-container">
                <img src={facebook_icon} alt="mero cake facebook icon" />
            </div>
            <div className="footer-icons-container">
                <img src={tiktok_icon} alt="mero cake tiktok icon" />
            </div>
            <div className="footer-icons-container">
                <img src={whatsapp_icon} alt="mero cake whatsapp icon" />
            </div>
        </div>
        <div className="footer-copyright">
            <hr />
            <p>Copyright @2025 - All Right Reserved</p>
        </div>
    </div>
  )
}

export default Footer
