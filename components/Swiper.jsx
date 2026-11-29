
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';



// import required modules
import { Pagination } from 'swiper/modules';

export default function SwiperPlanets() {
    return (
        <>
            <Swiper
                direction={'vertical'}
                pagination={{
                    clickable: true,
                }}
                modules={[Pagination]}
                className="mySwiper h-[500px]"
            >
                <SwiperSlide id="hero" className="container mx-auto flex flex-col items-center justify-center text-center">
                    <h1 className="text-[200px] font-[400] text-[#FFFFFF]">EARTH</h1>
                    <p className='text-[30px] font-[400] text-[#FFFFFF]'>This is a place for all space lovers where everyone will find a hundred things for themselves</p>
                    <button className="text-[25px] font-[400] text-[#FFFFFF] py-[15px] px-[25px] bg-[trancedent] border border-[white] hover:cursor-pointer">Start now</button>
                </SwiperSlide>
                <SwiperSlide id="hero1" className="container mx-auto flex flex-col items-center justify-center text-center">
                    <h1 className="text-[200px] font-[400] text-[#FFFFFF]">MARS</h1>
                    <p className='text-[30px] font-[400] text-[#FFFFFF]'>This is a place for all space lovers where everyone will find a hundred things for themselves</p>
                    <button className="text-[25px] font-[400] text-[#FFFFFF] py-[15px] px-[25px] bg-[trancedent] border border-[white] hover:cursor-pointer">Start now</button>
                </SwiperSlide>
                <SwiperSlide id="hero2" className="container mx-auto flex flex-col items-center justify-center text-center">
                    <h1 className="text-[200px] font-[400] text-[#FFFFFF]">MOON</h1>
                    <p className='text-[30px] font-[400] text-[#FFFFFF]'>This is a place for all space lovers where everyone will find a hundred things for themselves</p>
                    <button className="text-[25px] font-[400] text-[#FFFFFF] py-[15px] px-[25px] bg-[trancedent] border border-[white] hover:cursor-pointer">Start now</button>
                </SwiperSlide>
            </Swiper>
        </>
    );
}
