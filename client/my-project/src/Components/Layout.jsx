import React from 'react';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import { Outlet } from "react-router-dom";

const Layouts = () => {
  return (
    <div>
      
      <div className='bg-gray-50 flex flex-col min-h-screen'>
      <Navbar />

      <main className='flex-grow p-4'>
        <Outlet />
      </main>

      <Footer />
    </div>
    </div>
  )
}

export default Layouts
