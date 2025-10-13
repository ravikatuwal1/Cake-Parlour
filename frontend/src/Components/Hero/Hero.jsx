import React from 'react'
import './Hero.css';
import arrow_icon from '../Assets/img/icons/arrow.png'
const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-left">
        <h2>Fresh & New Only</h2>
        <div>
            <div className="hero-hand-icon">
                <p>Because</p>
                
            </div>
            <p>every occasion</p>
            <p>deserve a  MERO CAKE</p>
        </div>
        <div className="hero-latest-btn">
            <div>Mero Cake Arrivals!</div>
            <img src={arrow_icon} alt="" />
        </div>
      </div>
      <div className="hero-right">
        <img src={arrow_icon} alt="" />
      </div>
    </div>
  )
}

export default Hero
