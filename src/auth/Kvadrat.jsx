import React from 'react'

function Kvadrat() {
  return (
    <div className='w-full bg-white'>
        <div className='w-full ml-100px '>
          <div className=''>
            <h1 className='text-blue-500 font-bold text-5xl ml-[100px] py-[80px]  '>Quadratic Equations</h1>
          </div>
          <div className='ml-[100px] mb-6'>
            <h1 className='text-2xl font-bold mb-[50px]'>Defination</h1>
            <h2 className='mr-[100px] font-semibold'>A quadratic equation is a type of polynomial equation. It has a degree of 2, which is the highest power of the variable. The general form of a quadratic equation is ax² + bx + c = 0. Here, a, b, and c are constants, and a cannot be zero. The variable x represents an unknown value we want to solve for. Quadratic equations can have real or complex solutions. The solutions of a quadratic equation are also called roots. The quadratic formula can be used to find the roots of any quadratic equation. The formula is x = (-b ± √(b² - 4ac)) / (2a). The expression b² - 4ac is called the discriminant. The discriminant determines the type of roots the equation has. If the discriminant is positive, the equation has two real and distinct roots. If the discriminant is zero, the equation has two equal roots. If the discriminant is negative, the equation has two complex roots. Quadratic equations can also be solved by factoring, if possible. Completing the square is another method to solve quadratic equations. Quadratic equations are widely used in mathematics and science. They appear in physics, engineering, finance, and many other fields. The graph of a quadratic equation is called a parabola. Understanding quadratic equations is essential for algebra and higher mathematics.</h2>
          </div>
          <section className='ml-25 flex flex-col gap-[30px] mb-6'>
            <p className='mt-2 text-lg font-mono bg-gray-100 p-2 rounded'>A <strong> quadratic equation</strong>is a polynomial equation of degree 2.
            Its general form is:</p>
            <p className='font-bold  text-xl '>
            ax² + bx + c = 0
            </p>
            <p className='font-bold text-gray-500 text-xl'>
            where <code>a, b, c</code> are constants (a ≠ 0) and <code>x</code> is the variable
            </p>
          </section>
          <section className='ml-[100px] flex flex-col gap-[30px] mb-6'>
            <h2 className='w-full h-10 bg-gray-100 font-bold flex items-center pl-1'>Quadratic Formula</h2>
            <p className='text-gray-500 text-xl font-bold'>The solution of a quadratic equation can be found using the formula:
            </p>
            <p className=" text-xl font-bold   ">
          x = (-b ± √(b² - 4ac)) / (2a)
        </p>
        <p className='text-xl text-gray-500 font-bold'>
        The discriminant D = b² - 4ac determines the type  of roots:
        </p>
        <table className="table-auto w-full mt-3 border border-gray-300 text-gray-700">
          <thead>
            <tr className="bg-blue-100">
              <th className="border px-4 py-2">Discriminant (D)</th>
              <th className="border px-4 py-2">Type of Roots</th>
            </tr>
          </thead>
          <tbody>
            <tr className="text-center">
              <td className="border px-4 py-2">D &gt; 0</td>
              <td className="border px-4 py-2">Two real and distinct roots</td>
            </tr>
            <tr className="text-center bg-gray-50">
              <td className="border px-4 py-2">D = 0</td>
              <td className="border px-4 py-2">Two real and equal roots</td>
            </tr>
            <tr className="text-center">
              <td className="border px-4 py-2">D &lt; 0</td>
              <td className="border px-4 py-2">Two complex roots</td>
            </tr>
          </tbody>
        </table>
          </section>
          <section className='ml-25 flex flex-col gap-7.5 mb-6 mt-10'>
            <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Example</h2>
            <div className='flex flex-col gap-[40px]'>
            <div className='flex flex-col gap-[20px]'>
                <p className='font-semibold text-xl text-gray-500'>Example 1: Solve x² - 5x + 6 = 0</p>
                <p className='font-semibold text-xl text-gray-500'>D = (-5)² - 4(1)(6) = 25 - 24 = 1</p>
                <p className='font-semibold text-xl text-gray-500'> x = (-(-5) ± √1) / 2(1) = (5 ± 1) / 2 → x₁ = 3, x₂ = 2</p>
            </div>
            <div className='flex flex-col gap-[20px]'>
                <p className='font-semibold text-xl text-gray-500'>Example 2: Solve 2x² + 4x + 2 = 0</p>
                <p className='font-semibold text-xl text-gray-500'>D = 4² - 4(2)(2) = 16 - 16 = 0</p>
                <p className='font-semibold text-xl text-gray-500'>x = (-4 ± √0) / 4 = -1 → Two equal roots x₁ = x₂ = -1</p>
            </div>
            <div className='flex flex-col gap-[20px]'>
                <p className='font-semibold text-xl text-gray-500'>Example 3: Solve x² + x + 1 = 0</p>
                <p className='font-semibold text-xl text-gray-500'>D = 1² - 4(1)(1) = -3</p>
                <p className='font-semibold text-xl text-gray-500'>x = (-1 ± √-3) / 2 = (-1 ± i√3)/2 → Two complex roots</p>
            </div>
            </div>
          </section>
          <section className='ml-[100px] flex flex-col gap-[30px] mb-6'>
            <h2 className='text-2xl font-bold w-full h-10 bg-gray-100 flex items-center pl-1 '>Factoring Method</h2>
            <p className='font-semibold text-xl text-gray-500'>Some quadratic equations can be solved by factoring:</p>
            <p className='font-semibold text-xl text-gray-500'>(x - 3)(x - 4) = 0 → x₁ = 3, x₂ = 4</p>
          </section>
          
        </div>
    </div>
  )
}

export default Kvadrat