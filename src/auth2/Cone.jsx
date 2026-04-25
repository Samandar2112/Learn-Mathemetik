import React from 'react'
import cone1 from '../image/cone1.png'
import cone2 from '../image/cone2.png'
import ConeQuiz from '../Auth3/ConeQuiz'
import ConeHomework from '../Auth3/ConeHomework'
function Cone() {
  return (
    <div>
      <div className='w-full bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-25'>
  <div className='flex flex-col gap-12'>
    <div className='flex flex-col gap-7'>
      <h1 className='text-4xl text-blue-600 font-bold'>CONE-DEFINITION</h1>
      <h2 className='text-xl font-semibold'>
        A cone is a three-dimensional solid shape with a circular base and a single vertex. 
        The line connecting the vertex to the center of the base is called the axis. 
        If the axis is perpendicular to the base, it is a right cone; if slanted, it is an oblique cone. 
        The height of a cone is the perpendicular distance from the vertex to the base. 
        The radius is the distance from the center of the base to its boundary. 
        The volume of a cone is calculated using the formula (1/3)·π·r²·h. 
        The surface area is the sum of the base area and lateral surface area, given by πr(r + l), where l is the slant height. 
        Cones are common in real life objects, such as ice cream cones, traffic cones, and funnels. 
        In mathematics, cones are used in geometry and calculus, and they are important in engineering and design. 
        Cones can be hollow or solid depending on the context, and they are one of the fundamental 3D shapes in geometry.
      </h2>
    </div>
    <div className='flex justify-around'>
      <img src={cone1} alt="cone diagram" />
      <img src={cone2} alt="cone diagram" />
    </div>
    <div className='flex flex-col gap-7'>
      <h1 className='text-4xl font-bold text-blue-600'>FORMULAS</h1>
      <ul className='flex flex-col gap-2'>
        <li className='text-xl font-semibold'>Volume of a cone: V = (1/3)·π·r²·h</li>
        <li className='text-xl font-semibold'>Lateral surface area: S_lateral = π·r·l</li>
        <li className='text-xl font-semibold'>Total surface area: S_total = π·r(r + l)</li>
        <li className='text-xl font-semibold'>Base area: S_base = π·r²</li>
        <li className='text-xl font-semibold'>Slant height (l) using Pythagoras: l = √(r² + h²)</li>
        <li className='text-xl font-semibold'>Height in terms of slant height and radius: h = √(l² - r²)</li>
        <li className='text-xl font-semibold'>Circumference of the base: C = 2·π·r</li>
      </ul>
    </div>
  </div>
<ConeQuiz />
<ConeHomework />
</div>

    </div>
  )
}

export default Cone