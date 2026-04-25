import React from 'react'

function ArifmeticProgress() {
  return (
    <div>
        <div className='w-full bg-white'>
  <div className='w-full ml-100px '>
    <div className=''>
      <h1 className='text-blue-500 font-bold text-5xl ml-[100px] py-[80px]'>Arithmetic Progression</h1>
    </div>

    <div className='ml-[100px] mb-6'>
      <h1 className='text-2xl font-bold mb-[50px]'>Definition</h1>
      <h2 className='mr-[100px] font-semibold'>
        An <strong>arithmetic progression (AP)</strong> is a sequence of numbers in which the difference 
        between any two consecutive terms is constant. This difference is called the <strong>common difference (d)</strong>. 
        The first term of the progression is usually denoted by <code>a</code>. 
        The general term (n-th term) of an arithmetic progression is given by: 
        <br /> <br />
        <code> aₙ = a + (n − 1)d </code>
        <br /> <br />
        The sum of the first n terms (Sₙ) is: 
        <br /> <br />
        <code> Sₙ = (n/2) × (2a + (n − 1)d) </code>
      </h2>
    </div>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>General Form</h2>
      <p className='text-gray-500 text-xl font-bold'>
        The arithmetic progression looks like: 
      </p>
      <p className='font-bold text-xl'>
        a, a + d, a + 2d, a + 3d, …, a + (n − 1)d
      </p>
      <p className='font-bold text-gray-500 text-xl'>
        where <code>a</code> is the first term, <code>d</code> is the common difference, 
        and <code>n</code> is the number of terms.
      </p>
    </section>

    <section className='ml-25 flex flex-col gap-[30px] mb-6'>
      <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Examples</h2>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 1: Find the 10th term of the AP: 2, 5, 8, 11, …</p>
        <p className='font-semibold text-xl text-gray-500'>Here, a = 2, d = 3</p>
        <p className='font-semibold text-xl text-gray-500'>a₁₀ = a + (10 − 1)d = 2 + 9×3 = 29</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 2: Find the sum of first 20 terms of AP: 7, 10, 13, …</p>
        <p className='font-semibold text-xl text-gray-500'>a = 7, d = 3, n = 20</p>
        <p className='font-semibold text-xl text-gray-500'>S₂₀ = (20/2)(2×7 + 19×3) = 10 × (14 + 57) = 710</p>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <p className='font-semibold text-xl text-gray-500'>Example 3: Find the 15th term if a = 4, d = −2</p>
        <p className='font-semibold text-xl text-gray-500'>a₁₅ = 4 + (15 − 1)(−2) = 4 − 28 = −24</p>
      </div>
    </section>
  </div>
</div>

    </div>
  )
}

export default ArifmeticProgress
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/Samandar2112/Learn-Mathemetik.git
// git push -u origin main