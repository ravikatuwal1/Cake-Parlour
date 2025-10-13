import React, { createContext, useEffect, useState } from "react";

export const ShopContext = createContext(null);

const ShopContextProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});

  // Fetch products from backend and initialize cart
useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/allproducts`);
      const data = await res.json();
      console.log("data");
      console.log(data);

      if (data.success && Array.isArray(data.products)) {
        setProducts(data.products);

        // Initialize cart for fetched products
        const initialCart = {};
        data.products.forEach((product) => {
          initialCart[product.id] = 0;
        });
        setCartItems(initialCart);

        // ✅ Fetch cart from backend if user is logged in
        const token = localStorage.getItem('auth-token');
        if (token) {
          fetch(`${process.env.REACT_APP_API_BASE_URL}/getcart`, {
            method: 'POST',
            headers: {
              Accept: 'application/json',
              'auth-token': token,
              'Content-Type': 'application/json',
            } 
          })
            .then((res) => res.json())
            .then((data) => {
              if (data.success && data.cart_data) {
                setCartItems(data.cart_data); // ✅ set cart with backend data
              }
            })
            .catch((err) => console.error("❌ Error fetching cart:", err));
        }
      }
    } catch (err) {
      console.error("❌ Error fetching products:", err);
    }
  };
  fetchProducts();
}, []);


  const addToCart = (itemId) => {
      setCartItems((prev) => {
    // Ensure prev is an object
    const cartObj = typeof prev === "string" ? JSON.parse(prev) : prev;

    return { ...cartObj, [itemId]: (cartObj[itemId] || 0) + 1 };
  });
      // Update backend if user is logged in
  const token = localStorage.getItem('auth-token');
  console.log(token);
    if(token){
        fetch(`${process.env.REACT_APP_API_BASE_URL}/addtocart`,{
            method: 'POST',
            headers:{
                Accept: 'application/json',
                'auth-token': token,
                'Content-Type': 'application/json',
                },
                body: JSON.stringify({"itemId": itemId})
        })
        .then((res)=>res.json())
        .then((data)=>console.log(data))
        .catch((err) => console.error("Cart API error:", err));
    }
  };

const removeFromCart = (itemId) => {
  setCartItems((prev) => {
    // Ensure cartItems is an object
    const cartObj = typeof prev === "string" ? JSON.parse(prev) : prev;

    const currentQty = Number(cartObj[itemId] || 0);

    let updatedCart;

    if (currentQty ===0) {
      // Remove the key entirely if quantity is 0 or 1
      const { [itemId]: _, ...rest } = cartObj;
      updatedCart = rest;
    } else {
      // Otherwise just decrement
      updatedCart = { ...cartObj, [itemId]: currentQty - 1 };
    }

    return updatedCart;
  });

  // Update backend if user is logged in
  const token = localStorage.getItem('auth-token');
  if (token) {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/removefromcart`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'auth-token': token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ itemId })
    })
      .then((res) => res.json())
      .then((data) => console.log("Cart updated:", data))
      .catch((err) => console.error("Cart API error:", err));
  }
};



  const getTotalCartAmount = () => {
    let total = 0;
    for (const id in cartItems) {
      if (cartItems[id] > 0) {
        const product = products.find((p) => p.id === Number(id));
        if (product) total += product.new_price * cartItems[id];
      }
    }
    return total;
  };

const getTotalCartItems = () => {
  let cartObj;

  // Ensure cartItems is an object
  if (typeof cartItems === "string") {
    try {
      cartObj = JSON.parse(cartItems);
    } catch (err) {
      console.error("Error parsing cartItems string:", err);
      cartObj = {};
    }
  } else {
    cartObj = cartItems;
  }

  const countItems = Object.values(cartObj).reduce((sum, qty) => sum + qty, 0);
  return countItems;
};

  const contextValue = {
    products,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getTotalCartItems,
  };

  return <ShopContext.Provider value={contextValue}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
