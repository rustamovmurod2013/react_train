
import Footer from "../components/Footer"
import Header from "../components/Header"
import SwiperPlanets from "../components/Swiper";
import SwiperPeople from "../components/Swiper2";


export default function  App() {
    return (
        <>
            <Header />
            <main>
                <section className="bg-[black]">
                    <SwiperPlanets />
                    <div className="container mx-auto flex justify-center items-center gap-[50px]">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-[48px] font-normal text-[white]">80</h1>
                            <p className="text-[28px] font-normal text-[white]">Satisfied clients</p>
                        </div>
                        <div>
                            <img src="/Line 22.png" alt="" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <h1 className="text-[48px] font-normal text-[white]">200</h1>
                            <p className="text-[28px] font-normal text-[white]">Posts completed</p>
                        </div>
                        <div>
                            <img src="/Line 22.png" alt="" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <h1 className="text-[48px] font-normal text-[white]">99</h1>
                            <p className="text-[28px] font-normal text-[white]">Reviews given</p>
                        </div>
                    </div>
                </section>
                <section className="bg-[black]">
                    <div className="container mx-auto flex justify-between items-center py-[70px]">
                        <div className="fle flex-col gap-[20px]">
                            <h1 className="text-[62px] font-normal text-[#EFF2F5]">Our team</h1>
                            <div className="flex gap-[35px]">
                                <img src="/Line 22.png" alt="" />
                                <p className="text-[23px] font-normal text-[#9BA1A8] max-w-186.5">Lorem ipsum dolor sit amet consectetur adipiscing elit Maecenas iaculis ac justo vitae ornare Lorem ipsum dolor sit amet consectetur adipiscing elit Maecenas iaculis ac justo vitae ornare Lorem ipsum dolor sit amet consectetur adipiscing elit</p>
                            </div>
                            <div>
                                <img src="/unsplash_QckxruozjRg.png" alt="" />
                            </div>
                        </div>
                        <div className="max-w-121 max-h-116.5">
                            <img className="w-full h-full" src="/533-5331505_planet-mars-hd-png-download 1.png" alt="" />
                        </div>
                    </div>
                </section>
                <section className="bg-[black]">
                    <div className="container mx-auto flex justify-between items-center gap-[100px] py-[110px]">
                        <div className="flex flex-col gap-[37px]">
                            <h1 className="text-[60px] font-[400] text-[#FFFFFF] max-w-[445px]">My Creative Works Latest Projects</h1>
                            <p className="text-[24px] font-[400] text-[#FFFFFF] max-w-[541px]">I have selected and mentioned here some of my latest projects to share with you</p>
                            <button className="text-[25px] font-[400] text-[#FFFFFF] py-[15px] px-[25px] bg-[black] border border-[white] hover:cursor-pointer">Show More</button>
                        </div>
                        <div className="grid grid-cols-2 gap-[40px]">
                            <img className="w-[522px] h-[390px]" src="/unsplash_qtRF_RxCAo0.png" alt="" />
                            <img className="w-[281px] h-[390px]" src="/unsplash_e5eDHbmHprg.png" alt="" />
                            <img className="w-[590px] h-[393px]" src="/unsplash_yZygONrUBe8.png" alt="" />
                            <img className="w-[282px] h-[501px]" src="/unsplash_HQPJEEjHqSE.png" alt="" />
                        </div>
                    </div>
                </section>
                <section className="bg-[black]">
                    <SwiperPeople />
                </section>
            </main>
            <Footer />
        </>
    );
}

