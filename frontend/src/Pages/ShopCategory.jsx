import React, { useContext } from 'react';
import './css/ShopCategory.css';
import { ShopContext } from '../Context/ShopContext.jsx';
import dropdown_icon from '../Components/Assets/img/icons/dropdown_icon.png';
import Item from '../Components/Items/Item.jsx'

const ShopCategory = (props) => {
  const {products} = useContext(ShopContext);
  return (
    <div className='shop-category'>
      <img className='shopcategory-banner' src={props.banner} alt="" />
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-12</span> out of 36 products
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={dropdown_icon} alt='cake drop down icon' />
        </div>
      </div>
<div className="container-fluid">
  <div className="row">
    {products?.length>0?(products.map((item, i) => {
      if (props.category === item.category) {
        return (
          <div
            key={i}
            className="col-12 col-md-6 col-lg-3"
          >
            <Item
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          </div>
        );
      } else {
        return null
      }
    })
  ):(<p>Loading Products...</p>)
  }
  </div>
</div>

      <div className="shopcategory-loadmore">
        Explore more
      </div>
    </div>
  )
}

export default ShopCategory
