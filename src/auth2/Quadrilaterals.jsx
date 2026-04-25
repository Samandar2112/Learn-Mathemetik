import React from 'react'
import tortburchak from '../image/tortburchak.png'
import tortburchak1 from '../image/torburchak1.png'
import QuadrilateralQuiz from '../Auth3/QuadrilateralQuiz'
import QuadrilateralHomework from '../Auth3/CylinderHomework'
function Quadrilaterals() {
  return (
    <div>
      <div className='w-full bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-25'>
      <div className='flex flex-col gap-12'>
        <div className='flex flex-col gap-7'>
          <h1 className='text-4xl text-blue-600 font-bold'>QUADRILATERALS-DEFINATION</h1>
          <h2 className='text-xl font-semibold '>A quadrilateral is a polygon with four sides. It has four vertices and four angles. The sum of interior angles of a quadrilateral is always 360°. Quadrilaterals can be regular or irregular. A rectangle has opposite sides equal and all angles 90 degrees. A square has all sides equal and all angles 90 degrees. A rhombus has all sides equal but angles may not be 90 degrees. A parallelogram has opposite sides parallel and equal. A trapezium has only one pair of parallel sides. Diagonals of a quadrilateral connect opposite vertices. In rectangles and squares, diagonals are equal. In a rhombus, diagonals bisect each other at right angles. Quadrilaterals are used in architecture and design. They appear in windows, doors, tiles, and furniture. Understanding quadrilaterals is fundamental in geometry and mathematics.</h2>
        </div>
        <div className='flex justify-around'>
          <img src={tortburchak} alt="" />
          <img src={tortburchak1} alt="" />
        </div>
        <div className='flex flex-col gap-7'>
          <h1 className='text-4xl font-bold text-blue-600'>FORMULAS</h1>
          <ul className='flex flex-col gap-2'>
            <li className='text-xl font-semibold'>Area of rectangle: A = length × width</li>
            <li className='text-xl font-semibold'>Area of square: A = side²</li>
            <li className='text-xl font-semibold'>Area of parallelogram: A = base × height</li>
            <li className='text-xl font-semibold'>Area of rhombus: A = (d₁ × d₂)/2</li>
            <li className='text-xl font-semibold'>Area of trapezium: A = ½ × (sum of parallel sides) × height</li>
            <li className='text-xl font-semibold'>Perimeter of rectangle: P = 2(length + width)</li>
            <li className='text-xl font-semibold'>Perimeter of square: P = 4 × side</li>
          </ul>
        </div>
      </div>
    <QuadrilateralQuiz />
    <QuadrilateralHomework />
    </div>

    </div>
  )
}

export default Quadrilaterals