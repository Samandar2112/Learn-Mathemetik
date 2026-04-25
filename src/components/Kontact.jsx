import React from 'react'
import instagram from '../images/instagram.jpg'
import telegram from '../images/telegram.jpg'
import youtube from '../images/youtube.png'
import telefon from '../images/telefon.jpg'
import twitter from '../images/twitter.png'
import fasebook from '../images/fasebook.png'
function Kontact() {
  return (
    <div className='w-full h-[400px] bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200'>
       <div className='w-full h-full flex flex-col gap-[70px] justify-center items-center '>
       <div className='mt-[70px]'>
            <h1 className='text-white text-[30px] font-bold uppercase'>Connect with us on social media and stay in touch</h1>
        </div>
        <div className='grid grid-cols-2 grid-rows-3 gap-[50px] mb-[50px] ml-[200px]'>
            <div className='flex gap-[20px]'>
                <img className='w-[25px] h-[25px]' src={instagram} alt="" />
                <h1 className='text-white text-xl'>Samandar_n1shonov_0621</h1>
            </div>
            <div className='flex gap-[20px]'>
                <img className='w-[25px] h-[25px]' src={telegram} alt="" />
                <h1 className='text-white text-xl'>@Nishonov_0621</h1>
            </div>
            <div className='flex gap-[20px]'>
                <img className='w-[25px] h-[25px]' src={youtube} alt="" />
                <h1 className='text-white text-xl'>https://www.youtube.com/@Nishonov_2112</h1>
            </div>
            <div className='flex gap-[20px]'>
                <img className='w-[25px] h-[25px]' src={telefon} alt="" />
                <h1 className='text-white text-xl'>+998 99 206 27 15</h1>
            </div>
            <div className='flex gap-[20px]'>
                <img className='w-[25px] h-[25px]' src={twitter} alt="" />
                <h1 className='text-white text-xl'>@Samandar</h1>
            </div>
            <div className='flex gap-[20px]'>
                <img className='w-[25px] h-[25px]' src={fasebook} alt="" />
                <h1 className='text-white text-xl'>Samandar_2006</h1>
            </div>
        </div>
       </div>
    </div>
  )
}

export default Kontact