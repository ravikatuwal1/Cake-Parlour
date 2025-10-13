import React, { useContext } from 'react'
import './CartItem.css'
import { ShopContext } from '../../Context/ShopContext'
import remove_icon from '../Assets/img/icons/cart_cross_icon.png'

const CartItem = () => {
    const{getTotalCartAmount, products, cartItems, removeFromCart} = useContext(ShopContext);
    const totalAmount = getTotalCartAmount();
  return (
    <div className='cartitems'>
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      
{products.map((e) => {
  const id = e.id.toString(); // normalize to string

  // Ensure cartItems is an object
  let cartObj = {};
  if (typeof cartItems === "string") {
    try {
      cartObj = JSON.parse(cartItems);
    } catch (err) {
      console.error("Error parsing cartItems:", err);
    }
  } else {
    cartObj = cartItems;
  }

  console.log(id, "checking in cartObj:", cartObj);

  if (id in cartObj && cartObj[id] > 0) { // use cartObj here
    return (
      <div key={e.id}>
        <div className="cartitems-format cartitems-format-main">
          <img src={e.image} alt="" className="carticon-product-icon" />
          <p>{e.name}</p>
          <p>Rs. {e.new_price}</p>
          <button className="cartitems-quantity">{cartObj[id]}</button>
          <p>Rs. {e.new_price * cartObj[id]}</p>
          <img
            className="cartitems-remove-icon"
            src={remove_icon}
            onClick={() => removeFromCart(id)}
            alt="Mero Cake Remove Item from Cart"
          />
          <hr />
        </div>
      </div>
    );
  } else {
    return null; // skip items not in cart
  }
})}

      <div className="cartitems-down">
        <div className="cartitems-total">
            <h1>Cart Totals</h1>
            <div>
                <div className="cartitems-total-item">
                    <p>Sub Total</p>
                    <p>Rs {getTotalCartAmount()}</p>
                </div>
                <hr />
                <div className="cartitems-total-item">
                    <p>Shipping Fee</p>
                    <p>Free</p>
                </div>
                <hr />
                <div className="cartitems-total-item">
                  <h3>Total</h3>
                  <h3>Rs. {getTotalCartAmount()} </h3>
                </div>
            </div>
            <button disabled={totalAmount === 0}>Proceed to Checkout</button>
        </div>
        <div className="cartitems-promocode">
          <p>If you have a promo code, Enter it here.</p>
          <div className="cartitems-promobox">
            <input type='text' placeholder='Promo Code' />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartItem
