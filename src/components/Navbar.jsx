import React from 'react'
import pi from '../images/pi.webp'
import { Link} from 'react-router-dom'
import { FaSearch } from "react-icons/fa";
function Navbar() {
  return (
    <div className=' flex justify-between px-[100px] bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700'>
        <div className='flex items-center gap-1'>
           <div className='w-[50px] h-[50px] bg-white flex justify-center items-center rounded-[50%]'> <img className='w-[30px] h-[30px]' src={pi} alt="" /></div>
            <h1 className='text-white text-4xl'>Mathverse</h1>
        </div>
        <div>
            <ul className='flex items-center gap-[20px] '>
              <li><Link to='/' className='hidden'>Home</Link></li>
                <li><Link to="/algebra" className='text-white text-2xl'>Algebra</Link></li>
                <li><Link to="/geometry" className='text-white text-2xl'>Geometry</Link></li>
                <li><Link to="/search" className="hover:text-yellow-300">
        <FaSearch size={20} />
      </Link></li>
            </ul>
        </div>
    </div>
  )
}

export default Navbar