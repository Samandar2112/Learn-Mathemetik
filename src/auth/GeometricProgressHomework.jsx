import React from 'react'

function GPHomework() {
  return (
    <div>
      <div className='w-full h-30 bg-white p-25 flex flex-col gap-12'>
        <div>
          <h1 className='font-bold text-black text-3xl'>Homework!</h1>
        </div>
        <div>
          <ul className='flex flex-col gap-5 mb-10'>
            <li className='text-xl font-semibold'>
              1. Find the 4th term of GP: 2, 6, 18, …
            </li>
            <li className='text-xl font-semibold'>
              2. If a = 3 and r = 2, find the 5th term of the GP
            </li>
            <li className='text-xl font-semibold'>
              3. Find the sum of first 4 terms of GP: 1, 3, 9, 27, …
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default GPHomework
