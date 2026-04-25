import React from 'react'

export default function IrrationalEquations() {
  return (
    <div className='w-full bg-white'>
      <div className='w-full ml-100px '>
        <div className=''>
          <h1 className='text-blue-500 font-bold text-5xl ml-[100px] py-[80px]'>Irrational Equations</h1>
        </div>

        <div className='ml-[100px] mb-6'>
          <h1 className='text-2xl font-bold mb-[50px]'>Definition</h1>
          <h2 className='mr-[100px] font-semibold'>
            An <strong>irrational equation</strong> is an equation that contains one or more
            variables inside a root (usually a square root, cube root, etc.). To solve such
            equations we often isolate the radical expression and then eliminate the root (for
            square roots — by squaring both sides). Because this operation can introduce
            extraneous solutions, every candidate must be checked in the original equation.
            Irrational equations appear in geometry, physics, and applied problems where
            distances or magnitudes are involved.
          </h2>
        </div>

        <section className='ml-25 flex flex-col gap-[30px] mb-6'>
          <p className='mt-2 text-lg font-mono bg-gray-100 p-2 rounded'>Key steps to solve an irrational equation:</p>
          <ol className='list-decimal ml-[120px] text-gray-700'>
            <li>Isolate the radical term (put the root on one side).</li>
            <li>Raise both sides to the power that removes the root (usually square both sides).</li>
            <li>Solve the resulting algebraic equation.</li>
            <li><strong>Check all solutions</strong> in the original equation to remove extraneous roots.</li>
          </ol>
        </section>

        <section className='ml-[100px] flex flex-col gap-[30px] mb-6'>
          <h2 className='w-full h-10 bg-gray-100 font-bold flex items-center pl-1'>Important notes</h2>
          <p className='text-gray-500 text-xl font-bold'>
            Domain restrictions: before manipulating, determine values of the variable that make
            expressions under even roots non-negative (for square roots, radicand &ge; 0). This
            reduces the set of possible solutions.
          </p>

          <table className='table-auto w-full mt-3 border border-gray-300 text-gray-700'>
            <thead>
              <tr className='bg-blue-100'>
                <th className='border px-4 py-2'>Issue</th>
                <th className='border px-4 py-2'>What to watch for</th>
              </tr>
            </thead>
            <tbody>
              <tr className='text-center'>
                <td className='border px-4 py-2'>Squaring both sides</td>
                <td className='border px-4 py-2'>Can introduce extraneous solutions — always check.</td>
              </tr>
              <tr className='text-center bg-gray-50'>
                <td className='border px-4 py-2'>Domain (radicand)</td>
                <td className='border px-4 py-2'>Values must make expressions under even roots non-negative.</td>
              </tr>
              <tr className='text-center'>
                <td className='border px-4 py-2'>Multiple radicals</td>
                <td className='border px-4 py-2'>Might need repeated isolating and powering steps.</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className='ml-25 flex flex-col gap-7.5 mb-6 mt-10'>
          <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Examples</h2>

          <div className='flex flex-col gap-[40px]'>
            <div className='flex flex-col gap-[20px]'>
              <p className='font-semibold text-xl text-gray-500'>Example 1: Solve √(x + 3) = x - 1</p>
              <p className='font-semibold text-xl text-gray-500'>Domain: x + 3 ≥ 0 → x ≥ -3 and right side must be ≥ 0 → x - 1 ≥ 0 → x ≥ 1</p>
              <p className='font-semibold text-xl text-gray-500'>Isolate and square: x + 3 = (x - 1)<sup>2</sup> = x<sup>2</sup> - 2x + 1</p>
              <p className='font-semibold text-xl text-gray-500'>Bring all terms together: 0 = x<sup>2</sup> - 3x - 2</p>
              <p className='font-semibold text-xl text-gray-500'>Solve quadratic: x = [3 ± √(9 + 8)]/2 = [3 ± √17]/2</p>
              <p className='font-semibold text-xl text-gray-500'>Check both roots against domain (x ≥ 1) and plug into original equation — keep only valid ones (verify numerically).</p>
            </div>

            <div className='flex flex-col gap-[20px]'>
              <p className='font-semibold text-xl text-gray-500'>Example 2: Solve √(2x - 1) + 1 = x</p>
              <p className='font-semibold text-xl text-gray-500'>Domain: 2x - 1 ≥ 0 → x ≥ 0.5</p>
              <p className='font-semibold text-xl text-gray-500'>Isolate radical: √(2x - 1) = x - 1</p>
              <p className='font-semibold text-xl text-gray-500'>Square both sides: 2x - 1 = (x - 1)<sup>2</sup> = x<sup>2</sup> - 2x + 1</p>
              <p className='font-semibold text-xl text-gray-500'>Rearrange: 0 = x<sup>2</sup> - 4x + 2</p>
              <p className='font-semibold text-xl text-gray-500'>Roots: x = [4 ± √(16 - 8)]/2 = [4 ± √8]/2 = 2 ± √2</p>
              <p className='font-semibold text-xl text-gray-500'>Check: plug x = 2 + √2 (~3.414) and x = 2 - √2 (~0.586) into original — keep those that satisfy the original equation (remember x must be ≥ 0.5).</p>
            </div>

            <div className='flex flex-col gap-[20px]'>
              <p className='font-semibold text-xl text-gray-500'>Example 3 (extraneous root): Solve √(x + 2) = -x + 4</p>
              <p className='font-semibold text-xl text-gray-500'>Domain: x + 2 ≥ 0 → x ≥ -2. Note right side must be ≥ 0 → -x + 4 ≥ 0 → x ≤ 4</p>
              <p className='font-semibold text-xl text-gray-500'>Square: x + 2 = (-x + 4)<sup>2</sup> = x<sup>2</sup> - 8x + 16</p>
              <p className='font-semibold text-xl text-gray-500'>0 = x<sup>2</sup> -9x + 14 → (x - 7)(x - 2) = 0 → x = 7 or x = 2</p>
              <p className='font-semibold text-xl text-gray-500'>Check in original: x = 7 gives √9 = -7 + 4 → 3 = -3 (false) — extraneous. x = 2 gives √4 = -2 + 4 → 2 = 2 (true). So only x = 2 is valid.</p>
            </div>

          </div>
        </section>

        <section className='ml-[100px] flex flex-col gap-[30px] mb-6'>
          <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Common techniques</h2>
          <ul className='list-disc ml-[120px] text-gray-700'>
            <li>Isolate one radical at a time when there are multiple radicals.</li>
            <li>After raising to a power, simplify and solve; sometimes repeated powering is needed.</li>
            <li>Always test candidate solutions in the original equation.</li>
            <li>Watch domain restrictions for even roots (square root, 4th root, ...).</li>
          </ul>
        </section>

        

      </div>
    </div>
  )
}
