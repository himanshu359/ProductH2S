import React, { createContext, useState, useContext } from 'react'
import { generateMockProducts } from '../common/utils';

export const ProductContext = createContext(null);


export const useProduct = ()=>{
      const allProducts = useContext(ProductContext)
      return allProducts;
}

export const ProductProvider =(props)=>{
    const [mappedProducts, setMappedProducts] = useState(generateMockProducts(100))
    const [cartProducts, setCartProducts] = useState([])
    const [isCartModalOpen, setCartModelOpen] = useState(false)
    const [totalBill, setTotalBill] = useState(0);
    return (
        <ProductContext.Provider value={{mappedProducts, setMappedProducts,cartProducts, setCartProducts, isCartModalOpen, setCartModelOpen, totalBill, setTotalBill}}> 
            {props.children}
        </ProductContext.Provider>
    )
}