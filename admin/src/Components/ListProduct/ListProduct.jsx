import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './ListProduct.css'
const ListProduct = () => {
  const [allProducts, setAllProducts] = useState([]);

const API_BASE = import.meta.env.VITE_API_BASE_URL; // <-- use env variable

  const fetchInfo = async () => {
    try {
      const res = await fetch(`${API_BASE}/allproducts`);
      const data = await res.json();
      if (data.success) {
        setAllProducts(data.products); // <-- set only the products array
      } else {
        console.error("❌ Failed to fetch products:", data);
      }
    } catch (err) {
      console.error("❌ Fetch error:", err);
    }
  };

  // const fetchInfo = async ()=>{
  //   try{
  //     const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/allproducts`);
  //     const data = await res.json();
  //     setallproducts(data.product); //update state
  //   } catch (err) {
  //     console.error("❌ Error fetching products:", err);
  //   }
  // }

  useEffect(()=>{
    fetchInfo();
  }, []);

  const remove_product = async(id)=>{
    await fetch(`${API_BASE}/removeproduct`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'content-type': 'application/json'
      },
      body: JSON.stringify({id:id})
    })
    await fetchInfo();
  }

  return (
    <div className='listproduct'>
      <h1>All Products List</h1>
        <table className="table table-striped">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Products</th>
              <th scope="col">Title</th>
              <th scope="col">Old Price</th>
              <th scope="col">New Price</th>
              <th scope="col">Category</th>
              <th scope="col">Remove</th>
            </tr>
          </thead>
        
      <tbody>
        <hr />
        {allProducts?.map((product, index)=>{
          return <tr key={index}>
            <th scope="row">1</th>
            <td><img src={product.image} alt="" className="listproduct-product-icon" /></td>
            <td>{product.name}</td> 
            <td>${product.old_price}</td>
            <td>${product.new_price}</td>
            <td>{product.category}</td>
            <td className='listproduct-remove-icon' onClick={()=>{remove_product(product.id)}}>❌</td>
          </tr>
        })}
      </tbody>
      </table>
    </div>
  )
}

export default ListProduct;