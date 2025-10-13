import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Blog from './Pages/Blog';
import Connect from './Pages/Connect';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import LoginSignup from './Pages/LoginSignup';
import Footer from './Components/Footer/Footer';
import cake_banner from './Components/Assets/img/banner/banner_cake.png';
import icecream_banner from './Components/Assets/img/banner/banner_icecream.png';
import sides_banner from './Components/Assets/img/banner/banner_sides.png';
import gifts_banner from './Components/Assets/img/banner/banner_gifts.png';


function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Shop />} />
        <Route path='/cake' element={<ShopCategory banner={cake_banner} category="cake"/>} />
        <Route path='/icecream' element={<ShopCategory banner={icecream_banner} category="icecream" />} />
        <Route path='/sides' element={<ShopCategory banner={sides_banner} category="sides" />} />
        <Route path='/gifts' element={<ShopCategory banner={gifts_banner} category="gifts" />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/connect' element={<Connect />} />
        <Route path='/product/:productId' element={<Product />} />
        
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<LoginSignup />} />
      </Routes>
      <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
