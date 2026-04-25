import React from 'react'

function Linear() {
  return (
    <div>
        <div className='w-full bg-white'>
  <div className='w-full ml-100px '>
    <div className=''>
      <h1 className='text-blue-500 font-bold text-5xl ml-[100px] py-[80px]'>Linear Equation</h1>
    </div>

    <div className='ml-[100px] mb-6'>
      <h1 className='text-2xl font-bold mb-[50px]'>Definition</h1>
      <h2 className='mr-[100px] font-semibold'>
        A <strong>linear equation</strong> is an equation in which the highest power of the variable is 1. 
        <br /> <br />
        The general form is: <code>ax + b = 0</code>, where a ≠ 0. 
        <br /> <br />
        For example: <code>2x + 3 = 0</code>. 
        <br /> <br />
        Linear equations represent straight lines on a graph and usually have a single solution.
      </h2>
    </div>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Basic Rules</h2>
      <p className='text-gray-500 text-xl font-bold'>
        Solving a linear equation usually involves: 
      </p>
      <p className='font-bold text-xl'>
        1. Simplify both sides (remove parentheses, combine like terms). <br />
        2. Move variables to one side and constants to the other. <br />
        3. Divide by the coefficient of the variable. <br />
      </p>
      <p className='font-bold text-gray-500 text-xl'>
        The solution will be the value of <code>x</code> that makes the equation true.
      </p>
    </section>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Examples</h2>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 1: 2x + 5 = 0</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: x = -5/2</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 2: 3x - 7 = 8</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: x = 5</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 3: x + 9 = 0</p>
        <p className='font-semibold text-xl text-gray-500'>Answer: x = -9</p>
      </div>
    </section>
  </div>
</div>

    </div>
  )
}

export default Linear