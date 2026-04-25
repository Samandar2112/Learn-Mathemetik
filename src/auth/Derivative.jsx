import React from 'react'

function Derivative() {
  return (
    <div>
        <div className='w-full bg-white'>
  <div className='w-full ml-100px '>
    <div className=''>
      <h1 className='text-blue-500 font-bold text-5xl ml-[100px] py-[80px]'>Derivative</h1>
    </div>

    <div className='ml-[100px] mb-6'>
      <h1 className='text-2xl font-bold mb-[50px]'>Definition</h1>
      <h2 className='mr-[100px] font-semibold'>
        A <strong>derivative</strong> represents the rate of change of a function with respect to its variable. 
        In other words, it tells us how steep or flat the graph of a function is at a given point. 
        If y = f(x), then the derivative is written as <code>f′(x)</code> or <code>dy/dx</code>. 
        <br /> <br />
        The general definition is: 
        <br /> <br />
        <code> f′(x) = lim (h → 0) [f(x + h) − f(x)] / h </code>
        <br /> <br />
        Derivatives are used in physics, engineering, economics, and many areas of mathematics 
        to measure change, slopes, velocity, and optimization.
      </h2>
    </div>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Basic Rules</h2>
      <p className='text-gray-500 text-xl font-bold'>
        Some basic rules of differentiation are: 
      </p>
      <p className='font-bold text-xl'>
        1. (xⁿ)′ = n·xⁿ⁻¹ <br />
        2. (c)′ = 0  (where c is a constant) <br />
        3. (cf(x))′ = c·f′(x) <br />
        4. (f(x) + g(x))′ = f′(x) + g′(x)
      </p>
      <p className='font-bold text-gray-500 text-xl'>
        These rules help to quickly find derivatives of polynomials, constants, 
        and combinations of functions.
      </p>
    </section>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Examples</h2>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 1: f(x) = x²</p>
        <p className='font-semibold text-xl text-gray-500'>f′(x) = 2x</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 2: f(x) = 3x³ + 5</p>
        <p className='font-semibold text-xl text-gray-500'>f′(x) = 9x²</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 3: f(x) = sin(x)</p>
        <p className='font-semibold text-xl text-gray-500'>f′(x) = cos(x)</p>
      </div>
    </section>
  </div>
</div>

    </div>
  )
}

export default Derivative