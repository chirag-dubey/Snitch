import { createBrowserRouter } from "react-router-dom";

import Register from "../features/auth/pages/Register";
import Login from "../features/auth/pages/login";

import CreateProduct from "../features/pages/createProduct";
import SellerDashboard from "../features/pages/SellerDashboard";
import SellerProductDetail from "../features/pages/SellerProductDetail";
import SellerProductVariant from "../features/pages/SellerDashboard";

import ProductDetail from "../features/pages/productDetail";
import Home from "../features/pages/home";

import Protected from "../features/auth/components/protected";


export const routes = createBrowserRouter([
  // =========================
  // BUYER
  // =========================

  {
    path: "/",
    element: <Home />,
  },

  {
    path: "/product/:productId",
    element: <ProductDetail />,
  },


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
]);