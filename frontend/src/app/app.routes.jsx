import { createBrowserRouter } from "react-router-dom";

import Register from "../features/auth/pages/Register";
import Login from "../features/auth/pages/login";

import CreateProduct from "../features/products/pages/CreateProduct";
import SellerDashboard from "../features/products/pages/SellerDashboard";
import SellerProductDetail from "../features/products/pages/SellerProductDetail";

//import ProductDetail from "../features/products/pages/ProductDetail";
import ProductDetail from "../features/products/pages/productDetail.jsx";
import SellerProductVariant from "../features/products/pages/productVarient.jsx";
import Home from "../features/products/pages/home";
import Cart from "../features/cart/pages/Cart.jsx";

import Protected from "../features/auth/components/protected";
import Applayout from "./Applayout.jsx";

console.log("SellerProductVariant:", SellerProductVariant);

export const routes = createBrowserRouter([

  //console.log("ROUTES FILE LOADED")
  
  // =========================
  // AUTH
  // =========================

  {
    path: "/register",
    element: <Register />,
  },

  {
    path: "/login",
    element: <Login />,
  },
  // =========================
  // BUYER
  // =========================

  {
    element: <Applayout />,
    
    children: [
      
      {
    path: "/",
    element: <Home />,
  },

  {
    path: "/product/:productId",
    element: <ProductDetail />,
  },

  // =========================
  // SELLER
  // =========================

  {
    path: "/seller/dashboard",
    element: (
      <Protected role="seller">
        <SellerDashboard />
      </Protected>
    ),
  },
  

  {
    path: "/seller/create-product",
    element: (
      <Protected role="seller">
        <CreateProduct />
      </Protected>
    ),
  },

  {
    path: "/seller/product/:productId",
    element: (
      <Protected role="seller">
        <SellerProductDetail />
      </Protected>
    ),
  },
  {
  path: "/seller/product/:productId/variant",
  element: (
    <Protected role="seller">
      <SellerProductVariant />
    </Protected>
  ),
},
  {
    path:"/cart",
    element:<Protected><Cart /></Protected>
  }
    ]
      
  }
]);