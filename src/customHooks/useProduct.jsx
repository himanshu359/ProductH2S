import { useContext } from 'react'
import {ProductContext} from "../context/ProductContext"

export const useProduct = ()=>{
      const allProducts = useContext(ProductContext)
      return allProducts;
}

export default useProduct