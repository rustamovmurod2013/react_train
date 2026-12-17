import { useEffect, useState } from "react";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';


// import required modules
import { Pagination } from 'swiper/modules';

export default function SwiperCategoryProducts() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [swiperProducts, setSwiperProducts] = useState("1");

    useEffect(() => {
        async function fetchData() {
            try {
                const raw = await fetch("https://6a6b0e70eb87a96865a8e50a.mockapi.io/categories");
                const raw1 = await fetch("https://6a6b0e70eb87a96865a8e50a.mockapi.io/products");
                const data = await raw.json()
                const data1 = await raw1.json()
                setCategories(data)
                setProducts(data1)
                if (data.length > 0) {
                    setSwiperProducts(data[0].id)
                }
            } catch (error) {
                console.log(error)
            }
        }

        fetchData()
    }, [])

    return (
        <div>
            <div className="flex gap-[10px] justify-between items-center py-[30px]">
                {
                    categories?.map((el) => {
                        return (
                            <button
                                key={el.id}
                                type="button"
                                onClick={() => {
                                    setSwiperProducts(el.id)
                                }}
                                className="flex flex-col items-center justify-center gap-[10px] border border-[#F0F0F0] py-[20px] px-[40px] text-center rounded-[12px] cursor-pointer hover:text-[red] hover:shadow-lg transition-all duration-300 w-full max-w-[200px] h-[150px] bg-white"
                            >
                                <div className="w-[50px] h-[50px]">
                                    <img className="w-full h-full object-contain" src={el.categoryImg} alt="" />
                                </div>
                                <h1 className="text-[18px] font-[400] line-clamp-1">{el.categoryName}</h1>
                            </button>
                        )
                    })
                }
            </div>
            <Swiper
                slidesPerView={1}
                spaceBetween={10}
                pagination={false}
                breakpoints={{
                    640: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 4,
                        spaceBetween: 40,
                    },
                    1024: {
                        slidesPerView: 5,
                        spaceBetween: 50,
                    },
                }}
                modules={[Pagination]}
                className="mySwiper"
            >
                {
                    products?.filter((el) => swiperProducts === el.categoryId).map((el) => {
                        return (
                            <SwiperSlide key={el.id}>
                                <div className="flex flex-col items-center justify-center gap-2 border border-[#F0F0F0] p-3 rounded-xl max-h-[160px]  hover:text-red-500 cursor-pointer hover:shadow-lg transition-all duration-300 bg-white">
                                    <div className="w-[100px] h-[100px]">
                                        <img className="w-full h-full object-contain" src={el.productImg} alt="" />
                                    </div>
                                    <h1 className="text-lg font-bold line-clamp-1">{el.productName}</h1>
                                </div>
                            </SwiperSlide>
                        )
                    })
                }
            </Swiper>
        </div>
    );
}
