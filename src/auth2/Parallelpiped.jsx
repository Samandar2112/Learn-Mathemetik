import React from 'react'
import paralepeped from '../image/paralepeped.png'
import parallepeped from '../image/parallepeped.png'
import ParallelepipedTest from '../Auth3/ParallepepedTest'
import ParallepepedHomework from '../Auth3/ParallepepedHomework'
function Parallelpiped() {
  return (
    <div>
      <div className='w-full bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-25'>
      <div className='flex flex-col gap-12'>
        <div className='flex flex-col gap-7'>
          <h1 className='text-4xl text-blue-600 font-bold'>PARALLEPEPED-DEFINATION</h1>
          <h2 className='text-xl font-semibold '>A parallelepiped is a three-dimensional solid figure. It has six faces, and each face is a parallelogram. Opposite faces of a parallelepiped are equal and parallel. It has twelve edges and eight vertices. The volume of a parallelepiped is found by multiplying the base area with the height. The surface area is the sum of the areas of all six faces. A rectangular parallelepiped is also called a cuboid. In a cuboid, all angles are right angles. A cube is a special case of a rectangular parallelepiped with all sides equal. Parallelepipeds are studied in geometry and vector mathematics. They can represent shapes in physics and engineering. The diagonals of a parallelepiped do not always have the same length. If the faces are rectangles, then it becomes a rectangular box. The shape is often used to model buildings, boxes, and crystals. Parallelepipeds are generalizations of cubes and cuboids.</h2>
        </div>
        <div className='flex justify-around'>
          <img src={paralepeped} alt="" />
          <img src={parallepeped} alt="" />
        </div>
        <div className='flex flex-col gap-7'>
          <h1 className='text-4xl font-bold text-blue-600'>FORMULAS</h1>
          <ul className='flex flex-col gap-2'>
            <li className='text-xl font-semibold'>Volume = length × width × height</li>
            <li className='text-xl font-semibold'>Surface Area = 2(lw + lh + wh)</li>
            <li className='text-xl font-semibold'>Space diagonal = √(l² + w² + h²)</li>
            <li className='text-xl font-semibold'>Face diagonal 1 = √(l² + w²)</li>
            <li className='text-xl font-semibold'>Face diagonal 2 = √(l² + h²)</li>
            <li className='text-xl font-semibold'>Face diagonal 3 = √(w² + h²)</li>
            <li className='text-xl font-semibold'>Sum of all edges = 4(l + w + h)</li>
          </ul>
        </div>
      </div>
    <ParallelepipedTest />
    <ParallepepedHomework />
    </div>
    </div>
  )
}

export default Parallelpiped