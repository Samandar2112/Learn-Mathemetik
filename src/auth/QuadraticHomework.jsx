import React from 'react'

function QuadraticHomework() {
  return (
    <div className='w-full h-30 bg-white p-25 flex flex-col gap-12 '>
    <div>
        <h1 className='font-bold text-black text-3xl' >Homework!</h1>
    </div>
    <div>
        <ul className='flex flex-col gap-5 mb-10'>
            <li className='text-xl font-semibold'>1. Solve the equation: x² − 9 = 0 → x = 3 or x = −3</li>
            <li className='text-xl font-semibold'>2. Solve the equation: x² + 5x + 6 = 0 → x = −2 or x = −3</li>
            <li className='text-xl font-semibold'>3. Solve the equation: 2x² − 8x = 0 → x = 0 or x = 4</li>
        </ul>
    </div>
</div>
  )
}

export default QuadraticHomework