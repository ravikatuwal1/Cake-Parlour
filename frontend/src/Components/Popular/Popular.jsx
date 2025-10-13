import React, { useEffect, useState } from 'react'
import './Popular.css';

import Item from '../Items/Item';

const Popular = () => {

  const [popularCake, setPopularCakes]= useState([]);

  useEffect(()=>{
    fetch(`${process.env.REACT_APP_API_BASE_URL}/popularcake`)
    .then((res)=>res.json())
    .then((data)=>{
        console.log("Fetched popular cakes:", data);
        
        setPopularCakes(data.products || data); 
      })
      .catch((err) => console.error("❌ Error fetching popular cakes:", err));
  }, []);

  return (
    <div className='popular'>
      <h1>Popular Cakes</h1>
      <hr />

      <div className="popular-item">
        {popularCake.map((item,i)=>{
            return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
        })}
      </div>
    </div>
  )
}

export default Popular
