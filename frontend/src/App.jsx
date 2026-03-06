import React, { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ShopContext } from './context/ShopContext'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Collection from './pages/Collection'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import Verify from './pages/Verify'
import PlaceOrder from './pages/PlaceOrder'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Protect routes that require login
const ProtectedRoute = ({ children }) => {
  const { token } = useContext(ShopContext);
  if (!token) {
    return <Navigate to='/login' replace />;
  }
  return children;
};

const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] xl:px-[11vw]'>
      <ToastContainer />
      <Navbar />
      <SearchBar />
      <Routes>
        {/* Public Routes */}
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/product/:productId' element={<Product />} />

        {/* Protected Routes — require login */}
        <Route path='/cart' element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path='/orders' element={<ProtectedRoute><Orders /></ProtectedRoute>} />
        <Route path='/placeorder' element={<ProtectedRoute><PlaceOrder /></ProtectedRoute>} />
        <Route path='/verify' element={<ProtectedRoute><Verify /></ProtectedRoute>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App