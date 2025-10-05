import React, { useState } from 'react';
import './AddProduct.css';
// const API_BASE = process.env.REACT_APP_API_BASE_URL;
const API_BASE = import.meta.env.VITE_API_BASE_URL; //For Vite

const AddProduct = () => {
  const [image,setImage] = useState(null);
  const [productDetails, setProductDetails] = useState({
    name: "",
    image: "",
    category: "cake",
    new_price: "",
    old_price: "",
  })

  const imageHandler = (e) =>{
    setImage(e.target.files[0]);
  }

  const changeHandler = (e) =>{
    setProductDetails({...productDetails, [e.target.name]: e.target.value})
  }

  const Add_Product = async () => {
  console.log(productDetails);
  let product = { ...productDetails };

  let formData = new FormData();
  formData.append("product", image); // change key if your backend expects 'image'

  try {
    const resp = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      body: formData,
    });

    const responseData = await resp.json();

    if (responseData.success) {
      product.image = responseData.image_url;

      const addResp = await fetch(`${API_BASE}/addproduct`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      const data = await addResp.json();

      data.success ? alert("✅ Product Added") : alert("❌ Failed to add");
      console.log("✅ Uploaded Product:", product);
    } else {
      console.error("❌ Upload failed:", responseData);
    }
  } catch (err) {
    console.error("❌ Fetch error:", err);
  }
};


  return (
    <div className='addproduct-container'>
      <div className="addproduct-card p-4">
        {/* Product Title */}
        <div className="input-group mb-3">
          <span className="input-group-text" id="product-title">Product Title</span>
          <input value={productDetails.name} onChange={changeHandler}
            type="text"
            className="form-control"
            name='name'
            aria-label="Mero Cake Title"
            aria-describedby="product-title"
            placeholder='Product Name'
          />
        </div>

        {/* Old Price and New Price */}
        <div className="row g-3 mb-3">
          <div className="col-12 col-md-6">
            <div className="input-group">
              <span className="input-group-text" id="old-price">Old Price</span>
              <input value={productDetails.old_price} onChange={changeHandler}
                type="text"
                className="form-control"
                name='old_price'
                aria-label="Mero Cake Old Price"
                aria-describedby="old-price"
                placeholder='Product Old Price'
              />
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="input-group">
              <span className="input-group-text" id="new-price">Offer Price</span>
              <input value={productDetails.new_price} onChange={changeHandler}
                type="text"
                className="form-control"
                name='new_price'
                aria-label="Mero Cake New Price"
                aria-describedby="new-price"
                placeholder='Product New Price'
              />
            </div>
          </div>
        </div>

        {/* Category & File input side by side */}
        <div className="row g-3 mb-3">
          {/* Category */}
          <div className="col-12 col-md-6">
            <div className="input-group">
              <span className="input-group-text">Category</span>
              <select value={productDetails.category} onChange={changeHandler} className="form-select" name="category">
                <option value="">Select Category</option>
                <option value="cake">Cake</option>
                <option value="icecream">Icecream</option>
                <option value="sides">Sides</option>
                <option value="gifts">Gift</option>
              </select>
            </div>
          </div>

          {/* File Input */}
          <div className="col-12 col-md-6">
            <label htmlFor="file-input" className="input-group file-input-label">
              <span className="input-group-text">Upload Image</span>
              <input onChange={imageHandler} type="file" name="image" id="file-input" />
            </label>
            {image && (<img src={URL.createObjectURL(image)} alt="Uploaded preview" className="addedImage" />)}
          </div>
        </div>

        <button onClick={() => {Add_Product()}} className='btn btn-primary w-50 mx-auto d-block'>Add</button>

      </div>
    </div>
  )
}

export default AddProduct;
