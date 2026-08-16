import { createBrowserRouter } from "react-router-dom";
import Register from "../features/auth/pages/Register";
import Login from "../features/auth/pages/login";
import CreateProduct from "../features/pages/createProduct";
import SellerDashboard from "../features/pages/SellerDashboard";
import home from "../features/pages/home";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <home />,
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
    path: "/seller",
    children: [
      { 
        path:"/seller/create-product",
        element:<protected><CreateProduct /></protected>
      },{
        path:"/seller/dashboard",       
         element:<SellerDashboard />
      }
    ]
  },
]);