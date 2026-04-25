import React from 'react';

function TrigonometryHomework() {
  return (
    <div>
      <div className='w-full h-30 bg-white p-25 flex flex-col gap-12'>
        <div>
          <h1 className='font-bold text-black text-3xl'>Homework!</h1>
        </div>
        <div>
          <ul className='flex flex-col gap-5 mb-10'>
            <li className='text-xl font-semibold'>
              1. Find sin(π/6) + cos(π/3)
            </li>
            <li className='text-xl font-semibold'>
              2. If tan(x) = 1, find x in [0, 2π]
            </li>
            <li className='text-xl font-semibold'>
              3. Find the value of sin²(π/4) + cos²(π/4)
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default TrigonometryHomework;
