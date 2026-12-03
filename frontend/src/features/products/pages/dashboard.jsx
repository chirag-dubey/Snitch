import React from 'react'
import {useEffect} from "react";
import { useProduct } from '../products/hooks/useProduct';

const dashboard = () => {
    const {handleGetSellerProducts}=useProduct();
    const sellerProducts=useSelector((state)=>state.product.sellerProducts);

    useEffect(()=>{
        handleGetSellerProducts();
    },[])
    
  return (
    <div>
      ghfsvv
    </div>
  )
}

export default dashboard
