import React from 'react'

function GeometricProgress() {
  return (
    <div>
        <div className='w-full bg-white'>
  <div className='w-full ml-100px '>
    <div className=''>
      <h1 className='text-blue-500 font-bold text-5xl ml-[100px] py-[80px]'>
        Geometric Progression
      </h1>
    </div>

    <div className='ml-[100px] mb-6'>
      <h1 className='text-2xl font-bold mb-[50px]'>Definition</h1>
      <h2 className='mr-[100px] font-semibold'>
        A <strong>geometric progression (GP)</strong> is a sequence in which 
        each term is obtained by multiplying the previous term by a fixed, 
        non-zero number called the <strong>common ratio (r)</strong>.
        <br /> <br />
        The general form of GP is: <code>a, ar, ar², ar³, …</code> 
        <br /> <br />
        Here <code>a</code> is the first term and <code>r</code> is the common ratio.
      </h2>
    </div>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Basic Rules</h2>
      <p className='text-gray-500 text-xl font-bold'>
        Some important formulas of geometric progression:
      </p>
      <p className='font-bold text-xl'>
        1. n-th term: <code>Tₙ = arⁿ⁻¹</code> <br />
        2. Sum of first n terms (r ≠ 1): <code>Sₙ = a( rⁿ − 1 ) / (r − 1)</code> <br />
        3. Sum of infinite GP (if |r| &lt; 1): <code>S∞ = a / (1 − r)</code>
      </p>
      <p className='font-bold text-gray-500 text-xl'>
        These formulas help to quickly calculate terms and sums in GP.
      </p>
    </section>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Examples</h2>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>
          Example 1: Find the 5th term of GP: 2, 6, 18, 54, …
        </p>
        <p className='font-semibold text-xl text-gray-500'>
          Answer: T₅ = 2 × 3⁴ = 162
        </p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>
          Example 2: Find the sum of first 6 terms of GP: 3, 6, 12, 24, …
        </p>
        <p className='font-semibold text-xl text-gray-500'>
          Answer: S₆ = 3(2⁶ − 1) / (2 − 1) = 189
        </p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>
          Example 3: Find the sum to infinity of GP: 5, 2.5, 1.25, …
        </p>
        <p className='font-semibold text-xl text-gray-500'>
          Answer: S∞ = 5 / (1 − 0.5) = 10
        </p>
      </div>
    </section>
  </div>
</div>

    </div>
  )
}

export default GeometricProgress