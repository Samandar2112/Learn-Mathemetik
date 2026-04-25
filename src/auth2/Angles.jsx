import React from 'react'
import angle1 from '../image/angle1.png'
import angle2 from '../image/angle2.png'
import angle3 from '../image/angle3.png'
import Circle from './Circle'
import AnglesTest from '../Auth3/AnglesTest'
import AnglesHomework from '../Auth3/AnglesHomework'
function Angles() {
  return (
    <div className='bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-25'>
      <div className='flex flex-col gap-12'>
        <div className='flex flex-col gap-7'>
          <h1 className='text-4xl text-blue-600 font-bold'>ANGLES-DEFINATION</h1>
          <h2 className='text-xl text-semibold'>Angles are an important part of geometry. An angle is formed when two rays meet at a common point called the vertex. Angles are measured in degrees (°). A right angle is exactly 90°, while an acute angle is less than 90°. An obtuse angle is greater than 90° but less than 180°, and a straight angle is exactly 180°. A reflex angle is more than 180° but less than 360°. In geometry, the sum of angles in a triangle is always 180°, and the sum of angles in a quadrilateral is always 360°. Complementary angles add up to 90°, while supplementary angles add up to 180°. Angles are not only useful in mathematics but also in physics and engineering. Understanding angles helps us in construction, architecture, design, and even in our daily life activities.</h2>
        </div>
        <div className='flex justify-between'>
          <div className='flex flex-col gap-4'>
            <img src={angle1} alt="" />
            <h1 className='text-semibold text-xl'>Acute Angle</h1>
          </div>
          <div className='flex flex-col gap-4'>
            <img src={angle2} alt="" />
            <h1 className='text-semibold text-xl'>Right Angle</h1>
          </div>
          <div className='flex flex-col gap-4'>
            <img src={angle3} alt="" />
            <h1 className='text-semibold text-xl'>Obsute Angle</h1>
          </div>
        </div>
        <div className='flex flex-col gap-7'>
          <h1 className='text-4xl text-blue-600 font-bold'>Formulas</h1>
          <div>
            <ul className='flex flex-col gap-2'>
             <li className='text-xl font-semibold'>1. In a triangle, the sum of angles is 180°.</li>
             <li className='text-xl font-semibold'>2. In a quadrilateral, the sum of angles is 360°.</li>
             <li className='text-xl font-semibold'>3. In a polygon, the sum of interior angles is (n − 2)·180°.</li>
             <li className='text-xl font-semibold'>4. Each interior angle of a regular polygon is ((n − 2)·180°)/n.</li>
             <li className='text-xl font-semibold'>5. The sum of exterior angles of any polygon is always 360°.</li>
            </ul>
          </div>
        </div>
      </div>
      <Circle />
      <AnglesTest />
      <AnglesHomework />
    </div>
  )
}

export default Angles
