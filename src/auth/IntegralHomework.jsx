import React from 'react'

function IntegralHomework() {
  return (
    <div>
      <div className='w-full h-30 bg-white p-25 flex flex-col gap-12 '>
        <div>
          <h1 className='font-bold text-black text-3xl'>Homework!</h1>
        </div>
        <div>
          <ul className='flex flex-col gap-5 mb-10'>
            <li className='text-xl font-semibold'>
              1. ∫ 2x dx
            </li>
            <li className='text-xl font-semibold'>
              2. ∫ (3x² − x + 4) dx
            </li>
            <li className='text-xl font-semibold'>
              3. ∫ sin(x) dx
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default IntegralHomework
