import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';


import image1 from '../images/swiper1.jpg';
import image2 from '../images/swiper2.jpg';
import image3 from '../images/swiper3.jpg';
import image4 from '../images/swiper4.jpg';

const ImageSwiper = () => {
  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      autoplay={{ delay: 2000, disableOnInteraction: false }}
      loop={true}
      className='w-[1000px]'
    >
      <SwiperSlide><img className=' w-[1000px] h-[500px] mx-auto mt-[50px]' src={image1} alt="Rasm 1" /></SwiperSlide>
      <SwiperSlide><img className=' w-[1000px] h-[500px] mx-auto mt-[50px]' src={image2} alt="Rasm 2" /></SwiperSlide>
      <SwiperSlide><img className=' w-[1000px] h-[500px] mx-auto mt-[50px]' src={image3} alt="Rasm 3" /></SwiperSlide>
      <SwiperSlide><img className=' w-[1000px] h-[500px] mx-auto mt-[50px]' src={image4} alt="Rasm 4" /></SwiperSlide>
    </Swiper>
  );
};

export default ImageSwiper;
