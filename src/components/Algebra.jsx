import React from 'react'
import Mathematik from '../components/Mathematik'
import {Link} from 'react-router-dom'
import Kontact from './Kontact'
function Algebra() {
  return (
    <div className='bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200'>
   <Mathematik />
   <div className="p-4">
      <h1 className="text-4xl font-bold text-black w-[400px] h-[60px] bg-white mx-auto mt-[100px] flex justify-center items-center ">Algebra Topics ✅</h1>
      <ul className="list-disc pl-5  space-y-2 grid grid-cols-2 grid-rows-5 gap-[40px] w-[700px] mx-auto mt-[50px]">
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/kvadratTenglama" >Quadratic Equations</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/chiziqliTenglama">Linear Equations</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/irratsionalTenglama">Irrational Equations</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/funksiyalar">Functions</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/arifmetikProgressiya"> Arithmetic Progressions</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/geometrikProgressiya"> Geometric Progressions </Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/hosila">Derivative</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/integral">Integral</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/logarifm">Logarithms</Link></li>
        <li className='text-black list-none font-bold text-2xl flex justify-center items-center rounded-2xl w-[300px] h-[50px] bg-white'><Link to="/trigonometriya">Trigonometry</Link></li>
      </ul>
    </div>
    <Kontact />
    </div>
  )
}

export default Algebra