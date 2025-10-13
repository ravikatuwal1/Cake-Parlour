import React from 'react'
import './Breadcrum.css';
import arrow_icon from '../Assets/img/icons/breadcrum_arrow.png'
const Breadcrum = (props) => {
    const{product} = props;
  return (
    <div className='breadcrum'>
      HOME <img src={arrow_icon} alt="mero cake breadcrum" /> SHOP <img src={arrow_icon} alt="mero cake breadcrum" /> {product.category} <img src={arrow_icon} alt="mero cake breadcrum" /> {product.name}
    </div>
  )
}

export default Breadcrum
