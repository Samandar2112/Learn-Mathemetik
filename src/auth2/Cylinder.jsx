import React from 'react'
import cylinder from '../image/silinder.png'
import silinder from '../image/cylinder.jpg'
import CylinderQuiz from '../Auth3/CylinderQuiz'
import CylinderHomework from '../Auth3/CylinderHomework'
function Cylinder() {
  return (
    <div className='w-full bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-25'>
      <div className='flex flex-col gap-12'>
        <div className='flex flex-col gap-7'>
          <h1 className='text-4xl text-blue-600 font-bold'>CYLINDER-DEFINATION</h1>
          <h2 className='text-xl font-semibold '>A cylinder is a three-dimensional solid shape. It has two parallel circular bases and one curved surface. The line connecting the centers of the two circles is called the axis. If the axis is perpendicular to the bases, it is a right cylinder. If the axis is slanted, it is an oblique cylinder. The height of a cylinder is the distance between its two bases. The radius is the distance from the center of the base to its boundary. The volume of a cylinder is calculated using the formula π·r²·h. The surface area is given by the formula 2πr(r + h). Cylinders are common in real life objects. Examples include cans, pipes, and water tanks. In mathematics, a cylinder is used in geometry and calculus. It is also an important shape in engineering and design. Cylinders can be hollow or solid depending on the context. They are one of the most fundamental 3D shapes in geometry.</h2>
        </div>
        <div className='flex justify-around'>
          <img src={cylinder} alt="" />
          <img src={silinder} alt="" />
        </div>
        <div className='flex flex-col gap-7'>
          <h1 className='text-4xl font-bold text-blue-600'>FORMULAS</h1>
          <ul className='flex flex-col gap-2'>
            <li className='text-xl font-semibold'>Volume of a cylinder: V = πr²h</li>
            <li className='text-xl font-semibold'>Total surface area of a cylinder: S = 2πr(r + h)</li>
            <li className='text-xl font-semibold'>Lateral surface area of a cylinder: Sₗₐₜₑᵣₐₗ = 2πrh</li>
            <li className='text-xl font-semibold'>Base area of a cylinder: S_bₐₛₑ = πr²</li>
            <li className='text-xl font-semibold'>Area of two bases: S_two_bases = 2πr²</li>
            <li className='text-xl font-semibold'>Volume in terms of diameter: V = (πd²h)/4</li>
            <li className='text-xl font-semibold'>Perimeter of the base (circumference): P = 2πr</li>
          </ul>
        </div>
      </div>
      <CylinderQuiz />
      <CylinderHomework />
    </div>
  )
}

export default Cylinder