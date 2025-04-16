'use client'

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
    
export default function NavDefault()
    {
        const [isOpen, setIsOpen] = useState(false);
      
        return(

            <>
        <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold"><span className='text-amber-300'>L</span>WRO</h1>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          <li><a href="/" className="transition hover:text-[#cad42f] ">Home</a></li>
          <li><a href="/aboutUs" className="transition hover:text-[#cad42f] ">About</a></li>
          <li><a href="#" className="transition hover:text-[#cad42f] ">Services</a></li>
          <li><a href="#" className="transition hover:text-[#cad42f] ">Contact</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden focus:outline-none">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden flex flex-col items-center space-y-4 bg-white/90 backdrop-blur-md p-6 absolute w-full left-0 transition-transform duration-300 ease-in-out ${isOpen ? 'top-16' : '-top-64'}`}
      >
        <a href="/" className="hover:text-blue-500">Home</a>
        <a href="/aboutUs" className="hover:text-blue-500">About</a>
        <a href="#" className="hover:text-blue-500">Services</a>
        <a href="#" className="hover:text-blue-500">Contact</a>
      </div>
    </nav>
            </>

        )
            
        
}