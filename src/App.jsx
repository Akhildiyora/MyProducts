import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from './Components/Dashboard';
import Kart from './Components/Kart';
import './App.css'
import Navbar from './Components/Navbar';
import MyProduct from './Components/MyProduct';

function App() {
  const router = createBrowserRouter([
    {
      path:"/",
      element:(<><Navbar /><Dashboard /></>),
    },
    {
      path:"/kart",
      element:(<><Navbar /><Kart /></>),
    },
    {
      path:"/:Id",
      element:(<><Navbar /><MyProduct /></>),
    },
    {
      path:"*",
      element:(<><Navbar /><div>Page not Found</div></>),
    },
  ])



  return (
    <>
     
      <div className="max-w-[1450px] w-full mx-auto  flex justify-center items-center">
        
        <RouterProvider router={router} />
        
      </div>
    </>
  )
}

export default App
