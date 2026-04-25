import React from 'react'
import Geometriya from './Geometriya'
import {Link} from 'react-router-dom'
import Contact from './Contact'
function Geometry() {
  return (
    <div className='bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200'>
   <Geometriya />
   <div className="p-4">
      <h1 className="text-4xl font-bold text-black w-[400px] h-[60px] bg-white mx-auto mt-[100px] flex justify-center items-center ">Geometry Topics ✅</h1>
      <ul className="list-disc pl-5  space-y-2 grid grid-cols-2 grid-rows-5 gap-[40px] w-[700px] mx-auto mt-[50px]">
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/angles" >Angles</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/cone">Cone</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/cylinder">Cylindir</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/parallelpiped">Parallelpeped</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/parelelogram"> Parallelgram</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/pyramid"> Pyramid </Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/quadrilaterals">Quadrilaterals</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/rhombus">Rhombus</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/trapezoid">Trapezoid</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/triangles">Triangles</Link></li>
      </ul>
    </div>
    <Contact />
    </div>
  )
}

export default Geometry