import React from 'react'
import xorazmiy from '../images/xorazmiy.jpg'
import arximed from '../images/arximed.jpg'
import euclid from '../images/euclid.jpg'
import isak from '../images/isak.webp'
import Leonhard from '../images/Leonhard.jpg'
import pifagor from '../images/pifagor.jpg'
function Founders() {
  return (
    <div className='w-full flex flex-col gap-[100px]'>
        <div className='flex justify-center mt-[50px]'>
            <h1 className='uppercase text-[60px] text-white font-bold'>Founders of Mathematik</h1>
        </div>
        <div className='w-full flex flex-col gap-[50px]'>
            <div className='w-[80%] h-[500px] border-2 border-black bg-gradient-to-r from-blue-500 to-purple-600 flex ml-[70px]' >
                <div className='w-[50%] h-[100%]'>
                    <h1 className='w-[100%] h-[50px] bg-gradient-to-r from-amber-500 to-pink-500 text-white text-[25px] font-bold flex justify-center items-center'>Abu Abdullah Muhammad ibn Musa al-Khwarizmi</h1>
                    <h2 className='text-white font-bold text-center mt-[30px] ml-[30px] mr-[30px] mb-[30px] text-[16px]'>Al-Khwarizmi was a Persian mathematician and astronomer who lived during the ninth century he is often called the father of algebra his full name is Abu Abdullah Muhammad ibn Musa al-Khwarizmi he worked in the House of Wisdom in Baghdad where he wrote many important scientific texts his book Al-Kitab al-Mukhtasar fi Hisab al-Jabr wal-Muqabala introduced systematic solutions for linear and quadratic equations he also contributed to the development of algorithms and Hindu-Arabic numerals his work was later translated into Latin influencing European mathematics he made significant contributions to astronomy geography and trigonometry his methods formed the basis of modern algebra and computational mathematics. Al-Khwarizmi, whose full name was Abu Abdullah Muhammad ibn Musa al-Khwarizmi, was a great Persian scholar from Khwarazm, near modern-day Khiva in Uzbekistan. He lived during the Abbasid Caliphate, around 780–850 AD. He worked in the famous “House of Wisdom” in Baghdad.</h2>
                </div>
                <div className='w-[50%] h-[100%]'>
                    <img className='w-[100%] h-[100%]' src={xorazmiy} alt="" />
                </div>
            </div>
            <div className='w-[80%] h-[500px] border-2 border-black bg-gradient-to-r from-blue-500 to-purple-600 flex ml-[220px]' >
                <div className='w-[50%] h-[100%]'>
                    <h1 className='w-[100%] h-[50px] bg-gradient-to-r from-amber-500 to-pink-500 text-white text-[25px] font-bold flex justify-center items-center'>Archimedes of Syracuse</h1>
                    <h2 className='text-white font-bold text-center mt-[30px] ml-[30px] mr-[30px] mb-[30px] text-[16px]'>Archimedes was a Greek mathematician, physicist, engineer, inventor, and astronomer. He was born in 287 BC in the city of Syracuse, a Greek settlement in Sicily. His father was an astronomer named Phidias. Archimedes is regarded as one of the greatest minds of classical antiquity. He made fundamental contributions to mathematics. He studied geometry, calculus, and number theory. He also worked in physics, especially in mechanics and hydrostatics. Archimedes discovered the principle of buoyancy, now called Archimedes’ Principle. It explains why objects float or sink in water. According to legend, he discovered this principle while bathing. He shouted “Eureka!” meaning “I have found it!” when he made the discovery. Archimedes also invented the Archimedean screw. This device is used to raise water from a lower level to a higher one. It is still used today in irrigation systems. He created war machines to protect his city from Roman attacks. These included catapults, giant claws, and even mirrors to burn ships. </h2>
                </div>
                <div className='w-[50%] h-[100%]'>
                    <img className='w-[100%] h-[100%]' src={arximed} alt="" />
                </div>
            </div>
            <div className='w-[80%] h-[500px] border-2 border-black bg-gradient-to-r from-blue-500 to-purple-600 flex ml-[70px]' >
                <div className='w-[50%] h-[100%]'>
                    <h1 className='w-[100%] h-[50px] bg-gradient-to-r from-amber-500 to-pink-500 text-white text-[25px] font-bold flex justify-center items-center'>Euclid of Alexandria.</h1>
                    <h2 className='text-white font-bold text-center mt-[30px] ml-[30px] mr-[30px] mb-[30px] text-[16px]'>Euclid was a Greek mathematician who lived around 300 BC. He is often called the Father of Geometry. Euclid studied and taught in Alexandria, Egypt. He worked during the reign of Ptolemy I. His most famous work is called The Elements. The Elements is a collection of thirteen books. These books cover geometry, number theory, and mathematical proofs. The Elements became the most influential textbook in the history of mathematics. For over 2000 years it was used as a standard reference. Euclid introduced the axiomatic method in mathematics. This method begins with definitions, postulates, and common notions. From these, logical theorems are proved step by step. His style of reasoning shaped mathematics for centuries. Euclid’s geometry is based on straight lines, circles, and simple constructions. He proved many theorems about triangles, circles, and polygons. He also discussed prime numbers and divisibility. In The Elements he described the Euclidean algorithm for finding the greatest common divisor. He explained the infinitude of prime numbers. Euclid also wrote works on optics and music.</h2>
                </div>
                <div className='w-[50%] h-[100%]'>
                    <img className='w-[100%] h-[100%]' src={euclid} alt="" />
                </div>
            </div>
            <div className='w-[80%] h-[500px] border-2 border-black bg-gradient-to-r from-blue-500 to-purple-600 flex ml-[220px]' >
                <div className='w-[50%] h-[100%]'>
                    <h1 className='w-[100%] h-[50px] bg-gradient-to-r from-amber-500 to-pink-500 text-white text-[25px] font-bold flex justify-center items-center'>Sir Isaac Newton</h1>
                    <h2 className='text-white font-bold text-center mt-[30px] ml-[30px] mr-[30px] mb-[30px] text-[16px]'>Isaac Newton was an English mathematician, physicist, and astronomer. He was born on January 4, 1643, in Woolsthorpe, England. Newton is one of the most influential scientists in history. He studied at the University of Cambridge. During the plague years, he returned home and made many discoveries. He developed the laws of motion. These laws describe how objects move in space and time. He also discovered the law of universal gravitation. The story of the falling apple is connected with his idea of gravity. Newton invented calculus independently around the same time as Leibniz. He studied light and optics in detail. Newton discovered that white light is made of different colors. He built the first practical reflecting telescope. In 1687 he published his famous book Principia Mathematica. This book explained the laws of motion and gravitation. Newton also worked on mathematics, astronomy, and mechanics. He later became the president of the Royal Society. In 1705 he was knighted by Queen Anne and became Sir Isaac Newton. He died on March 31, 1727, in London. Newton is remembered as a genius who changed science forever. </h2>
                </div>
                <div className='w-[50%] h-[100%]'>
                    <img className='w-[100%] h-[100%]' src={isak} alt="" />
                </div>
            </div>
            <div className='w-[80%] h-[500px] border-2 border-black bg-gradient-to-r from-blue-500 to-purple-600 flex ml-[70px]' >
                <div className='w-[50%] h-[100%]'>
                    <h1 className='w-[100%] h-[50px] bg-gradient-to-r from-amber-500 to-pink-500 text-white text-[25px] font-bold flex justify-center items-center'>Leonhard Euler.</h1>
                    <h2 className='text-white font-bold text-center mt-[30px] ml-[30px] mr-[30px] mb-[30px] text-[16px]'>Leonhard Euler was a Swiss mathematician and physicist. He was born on April 15, 1707, in Basel, Switzerland. Euler studied at the University of Basel. He became one of the most prolific mathematicians in history. Euler made important contributions to calculus and geometry. He developed many formulas in trigonometry. He introduced much of the modern mathematical notation. For example, he popularized the use of the symbol e for the base of natural logarithms. He also used the symbol i for the square root of minus one. Euler worked on number theory and graph theory. He solved the famous Königsberg bridge problem. Euler also contributed to mechanics, optics, and astronomy. Despite losing his sight later in life, he continued to work. He dictated many volumes of research even when blind. Euler published more than 800 books and papers. He died on September 18, 1783, in St. Petersburg, Russia. Today, Euler is remembered as one of the greatest mathematicians of all time.</h2>
                </div>
                <div className='w-[50%] h-[100%]'>
                    <img className='w-[100%] h-[100%]' src={Leonhard} alt="" />
                </div>
            </div>
            <div className='w-[80%] h-[500px] border-2 border-black bg-gradient-to-r from-blue-500 to-purple-600 flex ml-[220px]' >
                <div className='w-[50%] h-[100%]'>
                    <h1 className='w-[100%] h-[50px] bg-gradient-to-r from-amber-500 to-pink-500 text-white text-[25px] font-bold flex justify-center items-center'>Pythagoras of Samos.</h1>
                    <h2 className='text-white font-bold text-center mt-[30px] ml-[30px] mr-[30px] mb-[30px] text-[16px]'>Pythagoras was an ancient Greek mathematician and philosopher. He was born around 570 BC on the island of Samos. Pythagoras traveled to Egypt and Babylon to study mathematics and philosophy. He later founded a school in Croton, in southern Italy. His followers were called the Pythagoreans. Pythagoras believed that numbers were the basis of all things. He is most famous for the Pythagorean Theorem. This theorem states that in a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides. The theorem is still taught in schools today. Pythagoras also studied music and discovered the relation between numbers and harmony. He believed that the universe had a mathematical order. His teachings combined mathematics, philosophy, and religion. The Pythagoreans lived by strict rules and shared their knowledge secretly. Pythagoras influenced later Greek philosophers such as Plato. He died around 495 BC in Metapontum, Italy. Pythagoras is remembered as one of the founders of mathematics and philosophy. </h2>
                </div>
                <div className='w-[50%] h-[100%]'>
                    <img className='w-[100%] h-[100%]' src={pifagor} alt="" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Founders