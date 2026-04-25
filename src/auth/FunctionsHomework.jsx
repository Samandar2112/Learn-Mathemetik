import React from 'react'

function FunctionsHomework() {
  return (
    <div>
      <div className='w-full h-30 bg-white p-25 flex flex-col gap-12 '>
        <div>
          <h1 className='font-bold text-black text-3xl'>Homework!</h1>
        </div>
        <div>
          <ul className='flex flex-col gap-5 mb-10'>
            <li className='text-xl font-semibold'>
              1. If f(x) = 3x + 4, find f(5)
            </li>
            <li className='text-xl font-semibold'>
              2. If f(x) = x² − 2x + 1, find f(3)
            </li>
            <li className='text-xl font-semibold'>
              3. If f(x) = √x + 2, find f(9)
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default FunctionsHomework
