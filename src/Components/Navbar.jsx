import React from 'react'
import { BsCart4 } from "react-icons/bs";
import { Link } from 'react-router-dom'
import { FaMoon, FaSun  } from "react-icons/fa";
import { useTheme } from './Theme.jsx';
import { useKart } from './KartContext.jsx';

const Navbar = () => {
const { totalQty } = useKart();
const { theme, toggleTheme } = useTheme();

  return (
    <div className='fixed top-0 w-full max-w-[1450px] mt-4 p-2 px-4 rounded-xl border-2 border-gray-700 bg-purple-200 bg-opacity-90 z-20'>
        <div className='flex justify-between text-lg bg-transparent'>
        <Link className='bg-transparent' to="/">Dashboard</Link>
        <div className = 'bg-transparent flex gap-6 items-center'>
          <button className='text-orange-400 size-6' onClick={toggleTheme}>
            {theme === "dark" ? <FaSun  /> : <FaMoon />}
            </button>
          <Link className='bg-transparent flex items-center gap-2' to="/kart">
          <BsCart4 className='relative size-6 bg-transparent' />
          <div className='absolute size-[17px] flex items-center justify-center border  rounded-full top-1 right-[80px] text-xs bg-yellow-400'>{totalQty}</div>
           My Kart</Link>
        </div>
        </div>
    </div>
  )
}

export default Navbar
