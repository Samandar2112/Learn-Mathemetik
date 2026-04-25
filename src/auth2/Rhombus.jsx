import React from 'react'
import romb1 from '../image/romb1.png'
import romb2 from '../image/romb2.jpg'
import RhombusQuiz from '../Auth3/RhombusQuiz'
import RhombusHomework from '../Auth3/RhombusHomework'
function Rhombus() {
  return (
    <div className='w-full bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-25'>
  <div className='flex flex-col gap-12'>
    <div className='flex flex-col gap-7'>
      <h1 className='text-4xl text-blue-600 font-bold'>RHOMBUS-DEFINITION</h1>
      <h2 className='text-xl font-semibold'>
        A rhombus is a type of quadrilateral in which all four sides are of equal length. Opposite angles are equal, and the diagonals bisect each other at right angles. The diagonals of a rhombus are perpendicular and divide the rhombus into four right-angled triangles. Rhombuses are commonly found in design, architecture, and mathematics. They are also called diamond shapes in everyday language.
      </h2>
    </div>
    <div className='flex justify-around'>
      <img src={romb1} alt="Rhombus" />
      <img src={romb2} alt="Rhombus with diagonals" />
    </div>
    <div className='flex flex-col gap-7'>
      <h1 className='text-4xl font-bold text-blue-600'>FORMULAS</h1>
      <ul className='flex flex-col gap-2'>
        <li className='text-xl font-semibold'>Area using diagonals: A = (d₁ × d₂) / 2</li>
        <li className='text-xl font-semibold'>Area using base and height: A = base × height</li>
        <li className='text-xl font-semibold'>Perimeter: P = 4 × side</li>
        <li className='text-xl font-semibold'>Each diagonal bisects the rhombus at right angles</li>
      </ul>
    </div>
  </div>
<RhombusQuiz />
<RhombusHomework />
</div>

  )
}

export default Rhombus