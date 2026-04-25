import React from 'react'

function IrratsionalHomework() {
  return (
    <div className='w-full h-30 bg-white p-25 flex flex-col gap-12 '>
        <div>
            <h1 className='font-bold text-black text-3xl' >Homework!</h1>
        </div>
        <div>
            <ul className='flex flex-col gap-5 mb-10'>
                <li className='text-xl font-semibold'>1. Solve the equation: √x = 12 → x = 144</li>
                <li className='text-xl font-semibold'>2. Solve the equation: √(x + 9) = 8 → x = 55</li>
                <li className='text-xl font-semibold'>3. Solve the equation: √(3x − 6) = 9 → x = 29</li>
            </ul>
        </div>
    </div>
  )
}

export default IrratsionalHomework