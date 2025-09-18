import React, {useState, useEffect} from "react";
import { useProduct } from "../context/ProductContext";

const Cart = () => {
  const { cartProducts, setCartProducts, isCartModalOpen, setCartModelOpen, totalBill, setTotalBill } = useProduct();
  

  useEffect(()=>{
    setTotalBill(cartProducts.reduce((acc,prod)=> acc + (prod.quantity * prod.price),0))
  },[cartProducts])

  const updateQuantity=(id, quantity)=>{
    setCartProducts((prevCart)=>{
     return prevCart.map((cart)=>cart.id === id ? {...cart, quantity:quantity}: cart);
    })
  }

  const handleRemove=(prod)=>{
    return setCartProducts((prev)=>prev.filter((p)=>p.id!==prod.id))
  }

  return (
    <div
      className={`fixed top-0 right-0 h-full w-[40%] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out 
  ${isCartModalOpen ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Items</h2>
          <button onClick={() => setCartModelOpen(false)}>X</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 min-h-0">
          {cartProducts.length === 0 && (
            <div className="text-center text-gray-500">Cart is empty</div>
          )}
          {cartProducts.map((prod) => (
            <div key={prod.id} className="mb-4 border-b pb-2">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{prod.name}</div>
                  <div className="text-sm text-gray-500">{prod.category}</div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <button className="w-16 h-6 flex items-center justify-center border rounded bg-gray-100 hover:bg-gray-200 ml-6" onClick={()=>handleRemove(prod)}>Remove</button>
                  <button
                    className="w-6 h-6 flex items-center justify-center border rounded bg-gray-100 hover:bg-gray-200"
                    onClick={() => updateQuantity(prod.id, prod.quantity - 1)}
                    disabled={prod.quantity <= 1}
                  >
                    -
                  </button>
                  <span className="px-2">{prod.quantity}</span>
                  <button
                    className="w-6 h-6 flex items-center justify-center border rounded bg-gray-100 hover:bg-gray-200"
                    onClick={() => updateQuantity(prod.id, prod.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <div className="font-semibold">
                  ₹{prod.price * prod.quantity}
                </div>
              </div>
            </div>
          ))}
        </div>

        {cartProducts.length > 0 &&
          <div className="p-4 border-t flex flex-col gap-2 justify-center items-center">
            <div className="flex justify-center gap-12 font-semibold text-lg">
              <span>Total</span>
              <span> ₹{totalBill}</span>
            </div>
            <button className="w-[50%] mt-3 bg-blue-500 text-white py-2 rounded-lg">
              Checkout
            </button>
          </div>
        }
      </div>
    </div>
  );
};

export default Cart;
