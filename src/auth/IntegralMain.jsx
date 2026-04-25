import React from 'react'

function IntegralMain() {
  return (
    <div>
        <div className='w-full bg-white'>
  <div className='w-full ml-100px '>
    <div className=''>
      <h1 className='text-blue-500 font-bold text-5xl ml-[100px] py-[80px]'>Integral</h1>
    </div>

    <div className='ml-[100px] mb-6'>
      <h1 className='text-2xl font-bold mb-[50px]'>Definition</h1>
      <h2 className='mr-[100px] font-semibold'>
        An <strong>integral</strong> represents the area under a curve or the accumulation of quantities. 
        <br /> <br />
        If <code>f(x)</code> is a function, then the integral is written as <code>∫ f(x) dx</code>. 
        <br /> <br />
        For example: <code>∫ 2x dx = x² + C</code>. 
        <br /> <br />
        Integrals are used in mathematics, physics, and engineering to calculate areas, volumes, 
        total growth, and many other quantities.
      </h2>
    </div>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Basic Rules</h2>
      <p className='text-gray-500 text-xl font-bold'>
        Some basic rules of integration: 
      </p>
      <p className='font-bold text-xl'>
        1. ∫ xⁿ dx = xⁿ⁺¹ / (n+1) + C, n ≠ -1 <br />
        2. ∫ c dx = c·x + C  (where c is a constant) <br />
        3. ∫ [f(x) + g(x)] dx = ∫ f(x) dx + ∫ g(x) dx <br />
        4. ∫ k·f(x) dx = k·∫ f(x) dx
      </p>
      <p className='font-bold text-gray-500 text-xl'>
        These rules help to quickly find integrals of polynomials, constants, and sums of functions.
      </p>
    </section>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Examples</h2>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 1: ∫ 2x dx</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: x² + C</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 2: ∫ (3x² + 4) dx</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: x³ + 4x + C</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 3: ∫ sin(x) dx</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: -cos(x) + C</p>
      </div>
    </section>
  </div>
</div>

    </div>
  )
}

export default IntegralMain