import { useState } from 'react'
import './App.css'
import { RouterProvider } from 'react-router-dom'
import { routes } from './app.routes'
import { useSelector } from 'react-redux';
import { useAuth } from '../features/auth/hook/use.auth';
import { useEffect } from 'react';

function App() {
const user= useSelector((state)=>state.auth.user);
 const {handleGetMe}=useAuth();

  useEffect(() => {
handleGetMe();
}, []);

  return (
    <>
      <RouterProvider router={routes} />
    </>
  )
}

export default App
