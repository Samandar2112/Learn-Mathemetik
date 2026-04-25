import React from 'react'

function Logarithms() {
  return (
    <div>
<div className='w-full bg-white'>
  <div className='w-full ml-100px '>
    <div className=''>
      <h1 className='text-blue-500 font-bold text-5xl ml-[100px] py-[80px]'>Logarithm</h1>
    </div>

    <div className='ml-[100px] mb-6'>
      <h1 className='text-2xl font-bold mb-[50px]'>Definition</h1>
      <h2 className='mr-[100px] font-semibold'>
        A <strong>logarithm</strong> is the inverse of exponentiation. 
        If <code>a^b = c</code>, then <code>logₐ(c) = b</code>. 
        <br /> <br />
        For example, since <code>2³ = 8</code>, it follows that <code>log₂(8) = 3</code>. 
        <br /> <br />
        The most common logarithms are:
        <br /> <br />
        • <code>log₁₀(x)</code> (common logarithm) <br />
        • <code>ln(x)</code> = logₑ(x) (natural logarithm, base e ≈ 2.718)
        <br /> <br />
        Logarithms are widely used in mathematics, computer science, physics, 
        and engineering to simplify large numbers, solve exponential equations, 
        and measure growth rates.
      </h2>
    </div>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Basic Rules</h2>
      <p className='text-gray-500 text-xl font-bold'>
        Some basic rules of logarithms are: 
      </p>
      <p className='font-bold text-xl'>
        1. logₐ(1) = 0 <br />
        2. logₐ(a) = 1 <br />
        3. logₐ(x·y) = logₐ(x) + logₐ(y) <br />
        4. logₐ(x / y) = logₐ(x) − logₐ(y) <br />
        5. logₐ(xⁿ) = n·logₐ(x) <br />
        6. Change of base: logₐ(x) = log_b(x) / log_b(a)
      </p>
      <p className='font-bold text-gray-500 text-xl'>
        These rules make it easier to work with logarithmic expressions and simplify calculations.
      </p>
    </section>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Examples</h2>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 1: log₂(8)</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: 3 (since 2³ = 8)</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 2: log₁₀(1000)</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: 3 (since 10³ = 1000)</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 3: ln(e⁵)</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: 5</p>
      </div>
    </section>
  </div>
</div>

    </div>
  )
}

export default Logarithms