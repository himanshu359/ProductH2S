import React from "react";
import * as strings from "../common/ProductManagement.string.json";
import { useProduct } from "../context/ProductContext";
import { Link } from "react-router-dom";
import CartIcon from "../assets/CartIcon.png"


const Navbar = () => {
  const { cartProducts, setCartModelOpen } = useProduct();
  return (
    <div className="flex flex-wrap items-center justify-between bg-white px-8 py-2 border-b-2 border-solid">
      <div className="flex flex-wrap gap-20">
        
        <a className="text-xl font-bold">{strings.H2S}</a>
         <Link to="/" className="text-xl font-semi">{strings.Dashboard}</Link>
         <Link to="/products" className="text-xl font-semi">{strings.Products}</Link>
      </div>

      <div className="flex flex-wrap items-center gap-20">
        <input
          type="text"
          placeholder="search"
          className="w-40 px-2 py-1 rounded-md border"
        ></input>
        {true && (
          <div
            className="flex flex-wrap items-center justify-center gap-2 w-50 h-10"
            onClick={() => setCartModelOpen(true)}
          >
            <div tabIndex={0} role="button" className="flex items-center gap-2">
              <img src={CartIcon} className="w-[20%]" /> <span> {cartProducts.length}</span> 
            </div>
          </div>
        )}
        <div
          tabIndex={0}
          role="button"
          className="w-10 h-10 flex justify-center items-center bg-gray-300 rounded-full"
        >
          <span className="text-sm font-bold"> U </span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
