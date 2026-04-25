import React from 'react'

function Functions() {
  return (
    <div>
        <div className='w-full bg-white'>
  <div className='w-full ml-100px '>
    <div className=''>
      <h1 className='text-blue-500 font-bold text-5xl ml-[100px] py-[80px]'>Functions</h1>
    </div>

    <div className='ml-[100px] mb-6'>
      <h1 className='text-2xl font-bold mb-[50px]'>Definition</h1>
      <h2 className='mr-[100px] font-semibold'>
        A <strong>function</strong> is a relation that assigns each input exactly one output. 
        <br /> <br />
        If <code>f</code> is a function and <code>x</code> is the input, then <code>f(x)</code> is the output. 
        <br /> <br />
        For example: <code>f(x) = 2x + 3</code>. 
        <br /> <br />
        Functions are used to describe relationships between quantities in mathematics and real life.
      </h2>
    </div>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Basic Rules</h2>
      <p className='text-gray-500 text-xl font-bold'>
        Some important properties of functions: 
      </p>
      <p className='font-bold text-xl'>
        1. Domain: the set of all possible inputs (x-values). <br />
        2. Range: the set of all possible outputs (f(x)-values). <br />
        3. A function must give exactly one output for each input. <br />
      </p>
      <p className='font-bold text-gray-500 text-xl'>
        Functions can be linear, quadratic, exponential, logarithmic, trigonometric, etc.
      </p>
    </section>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Examples</h2>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 1: f(x) = 2x + 3, find f(4)</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: f(4) = 2(4) + 3 = 11</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 2: f(x) = x², find f(5)</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: f(5) = 25</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 3: f(x) = √x, find f(16)</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: f(16) = 4</p>
      </div>
    </section>
  </div>
</div>

    </div>
  )
}

export default Functions