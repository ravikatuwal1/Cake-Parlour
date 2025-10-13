import React from 'react'
import './Offers.css'
import mero_cake_offer from '../Assets/img/offers/mero-cake-offer-1.png';

const Offers = () => {
  return (
    <div className='offers'>
      <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>Offers For You</h1>
        <p>Only on Best Sellers Products</p>
        <button>Check Now</button>
      </div>

      <div className="offers-right">
        <img src={mero_cake_offer} alt="mero cake exclusive offer" />

      </div>
    </div>
  )
}

export default Offers
