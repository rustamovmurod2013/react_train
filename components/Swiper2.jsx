
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';



// import required modules
import { Pagination } from 'swiper/modules';

export default function SwiperPeople() {
    
    return (
        <>
            <Swiper slidesPerView={1.5}
                spaceBetween={10} pagination={true} modules={[Pagination]} className="mySwiper container mx-auto">
                <SwiperSlide>
                    <div className='flex bg-[white] rounded-2xl w-[745px] h-[300px]'>
                        <div className='h-full'>
                            <img className='h-full' src="/Rectangle 1 (1).png" alt="" />
                        </div>
                        <div className='flex flex-col justify-center gap-[10px] py-[29px] px-[42px]'>
                            <h2 className='text-[12px] font-[400] text-[#525252]'>May 8, 2020</h2>
                            <h1 className='text-[24px] font-[700] text-[#525252]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h1>
                            <p className='text-[12px] font-[400] text-[#525252] max-w-[437px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.</p>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='flex bg-[white] rounded-2xl w-[745px] h-[300px]'>
                        <div className='h-full'>
                            <img className='h-full' src="/Rectangle 1 (1).png" alt="" />
                        </div>
                        <div className='flex flex-col justify-center gap-[10px] py-[29px] px-[42px]'>
                            <h2 className='text-[12px] font-[400] text-[#525252]'>May 8, 2020</h2>
                            <h1 className='text-[24px] font-[700] text-[#525252]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h1>
                            <p className='text-[12px] font-[400] text-[#525252] max-w-[437px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.</p>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='flex bg-[white] rounded-2xl w-[745px] h-[300px]'>
                        <div className='h-full'>
                            <img className='h-full' src="/Rectangle 1 (2).png" alt="" />
                        </div>
                        <div className='flex flex-col justify-center gap-[10px] py-[29px] px-[42px]'>
                            <h2 className='text-[12px] font-[400] text-[#525252]'>May 8, 2020</h2>
                            <h1 className='text-[24px] font-[700] text-[#525252]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h1>
                            <p className='text-[12px] font-[400] text-[#525252] max-w-[437px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.</p>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </>
    );
}
