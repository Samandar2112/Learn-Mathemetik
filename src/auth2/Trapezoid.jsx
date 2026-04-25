import React from 'react'
import trapezium from '../image/trapezium.jpg'
import trapezium1 from '../image/trapezium1.png'
import TrapeziumQuiz from '../Auth3/TrapeziumQuiz'
import TrapeziumHomework from '../Auth3/TrapeziumHomework'
function Trapezoid() {
  return (
    <div className='w-full bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-25'>
  <div className='flex flex-col gap-12'>
    <div className='flex flex-col gap-7'>
      <h1 className='text-4xl text-blue-600 font-bold'>TRAPEZIUM-DEFINITION</h1>
      <h2 className='text-xl font-semibold'>
        A trapezium (trapezoid) is a four-sided polygon with at least one pair of parallel sides. The parallel sides are called bases, and the non-parallel sides are called legs. The height (h) of a trapezium is the perpendicular distance between its bases. The sum of the interior angles of any trapezium is always 360°. Trapeziums are commonly used in architecture, bridges, and design. They can be right-angled, isosceles, or scalene. Understanding trapeziums helps in calculating area, perimeter, and in solving geometric problems in real life.
      </h2>
    </div>

    <div className='flex justify-around'>
      <img src={trapezium} alt="Trapezium" />
      <img src={trapezium1} alt="Trapezium" />
    </div>

    <div className='flex flex-col gap-7'>
      <h1 className='text-4xl font-bold text-blue-600'>FORMULAS</h1>
      <ul className='flex flex-col gap-2'>
        <li className='text-xl font-semibold'>Area of a trapezium: A = ½ × (base₁ + base₂) × height</li>
        <li className='text-xl font-semibold'>Perimeter of a trapezium: P = sum of all sides</li>
        <li className='text-xl font-semibold'>Height (if diagonals known in isosceles trapezium): h = √(leg² - ((base₂ - base₁)/2)²)</li>
        <li className='text-xl font-semibold'>Midsegment (median) length: m = ½ × (base₁ + base₂)</li>
        <li className='text-xl font-semibold'>Sum of interior angles: 360°</li>
        <li className='text-xl font-semibold'>Angle between base and leg (if right trapezium): tanθ = height / leg)</li>
        <li className='text-xl font-semibold'>Diagonal length (for isosceles trapezium): d = √(leg² + ((base₂ - base₁)/2)²)</li>
      </ul>
    </div>
  </div>
<TrapeziumQuiz />
<TrapeziumHomework />
  
</div>

  )
}

export default Trapezoid