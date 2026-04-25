import React from 'react'

function Trigonometry() {
  return (
    <div>
        <div className='w-full bg-white'>
  <div className='w-full ml-100px '>
    <div className=''>
      <h1 className='text-blue-500 font-bold text-5xl ml-[100px] py-[80px]'>Trigonometry</h1>
    </div>

    <div className='ml-[100px] mb-6'>
      <h1 className='text-2xl font-bold mb-[50px]'>Definition</h1>
      <h2 className='mr-[100px] font-semibold'>
        <strong>Trigonometry</strong> is a branch of mathematics that studies the relationships 
        between the sides and angles of triangles. 
        <br /> <br />
        The most common trigonometric functions are: <code>sin(x), cos(x), tan(x)</code>. 
        <br /> <br />
        Trigonometry is used in geometry, physics, engineering, and many real-life applications.
      </h2>
    </div>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Basic Rules</h2>
      <p className='text-gray-500 text-xl font-bold'>
        Important properties of trigonometric functions:
      </p>
      <p className='font-bold text-xl'>
        1. sin²(x) + cos²(x) = 1 <br />
        2. tan(x) = sin(x) / cos(x) <br />
        3. Reciprocal functions: csc(x) = 1/sin(x), sec(x) = 1/cos(x), cot(x) = 1/tan(x) <br />
      </p>
      <p className='font-bold text-gray-500 text-xl'>
        Trigonometric functions are periodic and have applications in waves, circles, and oscillations.
      </p>
    </section>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Examples</h2>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 1: Find sin(π/2)</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: sin(π/2) = 1</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 2: Find cos(0)</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: cos(0) = 1</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 3: Find tan(π/4)</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: tan(π/4) = 1</p>
      </div>
    </section>
  </div>
</div>

    </div>
  )
}

export default Trigonometry