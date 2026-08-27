import { useState } from 'react'
import Home from './pages/Home'
import Analyze from './components/Analyze'
import './App.css'
import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import DeveloperProfile from './components/DeveloperProfile'

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/analyze/:username",
      element: <Analyze />,
    },
  ]);

  return <RouterProvider router={router} />;

 

  return (
    <>
     {/* <Home /> */}
     {/* <DeveloperProfile/> */}
    
    </>
 
  )
}

export default App
