import { createBrowserRouter } from "react-router-dom";
import Register from "../features/auth/pages/Register";
import Login from "../features/auth/pages/login";
import CreateProduct from "../features/pages/createProduct";
import SellerDashboard from "../features/pages/SellerDashboard";
import ProductDetail from "../features/pages/productDetail";
import Home from "../features/pages/home";
import Protected from "../features/auth/components/protected";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  
  {
    path: "/hh",
    element: <h1>Hello World</h1>,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path:"/product/:productId",
    element:<ProductDetail />
  },
  {
    path: "/seller",
    children: [
      { 
        path:"/seller/create-product",
        element:<Protected><CreateProduct /></Protected>
      }, {
        path:"/seller/dashboard",       
         element:<SellerDashboard />
      }
    ]
  },
]);