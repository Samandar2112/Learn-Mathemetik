import React from 'react'

function LinearHomework() {
  return (
    <div>
         <div className='w-full h-30 bg-white p-25 flex flex-col gap-12 '>
        <div>
            <h1 className='font-bold text-black text-3xl' >Homework!</h1>
        </div>
        <div>
            <ul className='flex flex-col gap-5 mb-10'>
                <li className='text-xl font-semibold'>1. Find the antwort (3x + 4) = 16</li>
                <li className='text-xl font-semibold'>2. Solve for x: 5(2x − 3) = 3(x + 7)</li>
                <li className='text-xl font-semibold'>3. Solve for x: 2(x − 4) + 3 = x + 9</li>
            </ul>
        </div>
    </div>
    </div>
  )
}

export default LinearHomework