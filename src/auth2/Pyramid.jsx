import React from 'react'
import pyramid1 from '../image/pyramid1.jpg'
import pyramid2 from '../image/pyramid2.png'
import PyramidQuiz from '../Auth3/PyramidQuiz'
import PyramidHomework from '../Auth3/PyramidHomework'
function Pyramid() {
  return (
    <div className='w-full bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-25'>
  <div className='flex flex-col gap-12'>
    <div className='flex flex-col gap-7'>
      <h1 className='text-4xl text-blue-600 font-bold'>PYRAMID-DEFINITION</h1>
      <h2 className='text-xl font-semibold'>
        A pyramid is a three-dimensional solid shape that has a polygonal base and triangular faces that meet at a single point called the apex. The line connecting the apex to the center of the base is called the height (h). Pyramids can have different types of bases: triangular, square, rectangular, or other polygons. The slant height (l) is the distance from the apex to the midpoint of a base edge. Pyramids are widely used in architecture, design, and mathematics. Examples include the Great Pyramid of Giza and other tetrahedral or square pyramids. The volume of a pyramid is calculated using the formula (1/3)·Base Area·Height. The surface area is the sum of the base area and the lateral area of the triangular faces.
      </h2>
    </div>

    <div className='flex justify-around'>
      <img src={pyramid1} alt="Pyramid" />
      <img src={pyramid2} alt="Pyramid" />
    </div>

    <div className='flex flex-col gap-7'>
      <h1 className='text-4xl font-bold text-blue-600'>FORMULAS</h1>
      <ul className='flex flex-col gap-2'>
        <li className='text-xl font-semibold'>Volume of a pyramid: V = (1/3) × Base Area × Height</li>
        <li className='text-xl font-semibold'>Lateral surface area: S_lateral = 1/2 × Perimeter of base × Slant height</li>
        <li className='text-xl font-semibold'>Total surface area: S_total = Base Area + Lateral Surface Area</li>
        <li className='text-xl font-semibold'>Base area (square base): S_base = a²</li>
        <li className='text-xl font-semibold'>Base area (rectangular base): S_base = l × w</li>
        <li className='text-xl font-semibold'>Slant height relation (square pyramid): l = √((a/2)² + h²)</li>
        <li className='text-xl font-semibold'>Perimeter of the base (square): P = 4 × a</li>
      </ul>
    </div>
  </div>
<PyramidQuiz />
<PyramidHomework />
 
</div>

  )
}

export default Pyramid