import React from 'react'
import {useSelector} from "react-redux";
import {navigate} from "react-router-dom";

const protected = ({children ,role="buyer"}) => {
  //const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const loading = useSelector((state) => state.auth.loading);

  if(loading){
    return <div>Loading...</div>
  }
  if(!user) {
    return navigate("/login");
  }
  if(user.role !== role){
    return navigate("/");
  }
  return (
    
      children
   
  )
}

export default protected
