import Navbar from './Navbar'
import Footer from './Footer'
import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";


import Cart from "./Cart"
import { useProduct } from '../context/ProductContext'

const Dashboard = lazy(() => import("./Dashboard"));
const Products = lazy(() => import("./Products"));

const Wrapper = () => {
    const {isCartModalOpen} = useProduct();
  return (
    <Suspense fallback={<p>Loading page...</p>}>
   <div className="mx-2">
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </div>
     {isCartModalOpen && <Cart/>}
     <Footer/>
   </div>
   </Suspense>
  )
}

export default Wrapper