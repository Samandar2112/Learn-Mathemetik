import React from 'react'
import triangle from '../image/uch1.png'
import triangle2 from '../image/uch2.png'
import TriangleQuiz from '../Auth3/TriangleQuiz'
import TriangleHomework from '../Auth3/TriangleHomework'
function Triangles() {
  return (
<div className='w-full bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-25'>
  <div className='flex flex-col gap-12'>
    <div className='flex flex-col gap-7'>
      <h1 className='text-4xl text-blue-600 font-bold'>TRIANGLE-DEFINITION</h1>
      <h2 className='text-xl font-semibold'>
        A triangle is a three-sided polygon. It has three edges and three vertices. Triangles can be classified by their sides: equilateral (all sides equal), isosceles (two sides equal), or scalene (no sides equal). They can also be classified by angles: acute (all angles less than 90°), right (one angle is 90°), or obtuse (one angle greater than 90°). The area of a triangle can be calculated using different formulas depending on the known values. Triangles are fundamental shapes in geometry and are widely used in engineering, architecture, and design.
      </h2>
    </div>
    <div className='flex justify-around'>
      <img src={triangle} alt="triangle" />
      <img src={triangle2} alt="triangle" />
    </div>
    <div className='flex flex-col gap-7'>
      <h1 className='text-4xl font-bold text-blue-600'>FORMULAS</h1>
      <ul className='flex flex-col gap-2'>
        <li className='text-xl font-semibold'>Area: A = ½ × base × height</li>
        <li className='text-xl font-semibold'>Perimeter: P = a + b + c</li>
        <li className='text-xl font-semibold'>Area (Heron's formula): A = √[s(s-a)(s-b)(s-c)] where s = (a+b+c)/2</li>
        <li className='text-xl font-semibold'>Sum of angles: 180°</li>
        <li className='text-xl font-semibold'>Height from vertex: h = (2 × Area) / base</li>
        <li className='text-xl font-semibold'>Area in terms of sides and sine: A = ½ab sin(C)</li>
      </ul>
    </div>
  </div>
  <TriangleQuiz />
  <TriangleHomework />
</div>

  )
}

export default Triangles