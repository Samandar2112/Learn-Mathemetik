import React from 'react'
import parallegram from '../image/parallegram.png'
import parallelgram from '../image/parallelgram.jpg'
import ParalelogramTest from '../Auth3/ParalelogramTest'
import ParallelogramHomework from '../Auth3/ParalelogramHomework'
function Parelelogram() {
  return (
    <div className='w-full bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-25'>
    <div className='flex flex-col gap-12'>
      <div className='flex flex-col gap-7'>
        <h1 className='text-4xl text-blue-600 font-bold'>PARALLELOGRAM-DEFINATION</h1>
        <h2 className='text-xl font-semibold '>A parallelogram is a quadrilateral with two pairs of opposite sides that are parallel. The opposite sides of a parallelogram are equal in length. The opposite angles of a parallelogram are also equal. The sum of the interior angles of a parallelogram is always 360 degrees. Adjacent angles in a parallelogram are supplementary, meaning they add up to 180 degrees. The diagonals of a parallelogram bisect each other. The diagonals of a parallelogram are not necessarily equal in length. The area of a parallelogram is found using the formula: base × height. The perimeter of a parallelogram is calculated as 2a + 2b. A rectangle is a special type of parallelogram with right angles. A rhombus is a parallelogram where all sides are equal. A square is both a rectangle and a rhombus, making it a special parallelogram. Parallelograms are commonly used in geometry, architecture, and engineering. In real life, tiles, bridges, and certain designs often use parallelogram shapes. The properties of parallelograms make them an important part of mathematics.</h2>
      </div>
      <div className='flex justify-around'>
        <img src={parallegram} alt="" />
        <img src={parallelgram} alt="" />
      </div>
      <div className='flex flex-col gap-7'>
        <h1 className='text-4xl font-bold text-blue-600'>FORMULAS</h1>
        <ul className='flex flex-col gap-2'>
          <li className='text-xl font-semibold'>Area = base × height</li>
          <li className='text-xl font-semibold'>Perimeter = 2(a + b)</li>
          <li className='text-xl font-semibold'>Opposite sides are equal: a = c, b = d</li>
          <li className='text-xl font-semibold'>Opposite angles are equal: ∠A = ∠C, ∠B = ∠D</li>
          <li className='text-xl font-semibold'>Adjacent angles are supplementary: ∠A + ∠B = 180°</li>
          <li className='text-xl font-semibold'>Diagonals bisect each other: AO = OC, BO = OD</li>
          <li className='text-xl font-semibold'>Sum of interior angles = 360°</li>
        </ul>
      </div>
    </div>
   <ParalelogramTest />
   <ParallelogramHomework />
  </div>
  )
}

export default Parelelogram