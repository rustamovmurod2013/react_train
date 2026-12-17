import { useContext, useEffect, useState } from "react"
import { CartContext, ChangeLangContext } from "../context/context"
import SwiperCategoryProducts from "../components/SwiperCategoryProducts";

function Home() {

    const { cart, addToCart, increase, decrease } = useContext(CartContext);
    const { currentLang } = useContext(ChangeLangContext);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const raw = await fetch("https://6a6b0e70eb87a96865a8e50a.mockapi.io/categories");
                const raw1 = await fetch("https://6a6b0e70eb87a96865a8e50a.mockapi.io/products");
                const data = await raw.json()
                const data1 = await raw1.json()
                setCategories(data)
                setProducts(data1)
                setLoading(false)
            } catch (error) {
                console.log(error)
            }
        }

        fetchData()
    }, [])

    if(loading){
        return(
            <div className="w-full h-screen bg-white flex items-center justify-center top-0 absolute z-20">
                {currentLang.loading}
            </div>
        )
    }

    return (
        <div>
            <div className="container mx-auto w-full">
                <SwiperCategoryProducts />
                <div className="flex flex-col py-[30px]">
                    <div id="address" className="flex items-center justify-between gap-3 border border-[#F0F0F0] py-[15px] px-[32px] rounded-xl scroll-mt-28 bg-white">
                        <h1 className="text-[18px] font-[400]">{currentLang.checkDeliveryAddress}</h1>
                        <div className="flex gap-3 items-center mt-3">
                            <div className="max-w-[700px] w-full">
                                <input className="border border-[#dedcdc] p-3 rounded-xl w-full" placeholder={currentLang.address} type="address" />
                            </div>
                            <button className="bg-[#FF7010] text-[white] py-[13px] px-[32px] rounded-xl hover:bg-[#FF5C00]">{currentLang.check}</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container mx-auto">
                {
                    categories.map((cat) => {
                        return (
                            <div key={cat.id} id={`category-${cat.id}`} className="flex flex-col gap-5 py-[30px] scroll-mt-28">
                                <h1 className="text-[40px] font-[600]">{cat.categoryName}</h1>
                                <div className="grid grid-cols-4 gap-5">
                                    {
                                        products.filter((el1) => el1.categoryId === cat.id).map((el) => {
                                            return (
                                                <div key={el.id} className="flex flex-col gap-3 p-5 border border-[#F0F0F0] rounded-xl hover:shadow-lg transition-all duration-300 bg-white">
                                                    {
                                                        el.discount > 0 ? <h1 className="flex justify-end text-[14px] font-[400] text-[#FF7010]">%{el.discount}</h1> : null
                                                    }
                                                    <div className="w-full flex flex-col justify-center items-center">
                                                        <div className="max-w-[250px] h-[250px] w-full">
                                                            <img className="w-full h-full object-contain overflow-hidden" src={el.productImg} alt="" />
                                                        </div>
                                                    </div>
                                                    <h1 className="flex justify-end text-[16px] font-[400] text-[#FF7010]">*{el.rating}</h1>

                                                    <h1 className="text-[18px] font-[600] line-clamp-1">{el.productName}</h1>
                                                    <p className="text-[16px] font-[400] line-clamp-2">{el.productDescription}</p>
                                                    <div className="flex items-center justify-between gap-3 mt-3">
                                                        <div>
                                                            {
                                                                (() => {
                                                                    const cartItem = cart?.find((el2) => el2.id === el.id);
                                                                    if (cartItem) {
                                                                        return (
                                                                            <div className="flex items-center justify-between rounded-2xl overflow-hidden">
                                                                                <button onClick={() => decrease(el.id)} className="flex justify-center items-center w-[50px] h-[50px] py-[10px] px-[22px] bg-amber-500 text-white text-xl font-bold hover:bg-amber-600">-</button>
                                                                                <span className="flex w-[50px] h-[50px] py-[10px] px-[22px] justify-center items-center bg-white border-y border-gray-200 text-center text-xl font-bold">{cartItem.qty}</span>
                                                                                <button onClick={() => increase(el.id)} className="flex justify-center items-center w-[50px] h-[50px] py-[10px] px-[22px] bg-amber-500 text-white text-xl font-bold hover:bg-amber-600">+</button>
                                                                            </div>
                                                                        )
                                                                    } else {
                                                                        return (
                                                                            <button onClick={() => addToCart(el)} className="w-full flex-1 py-[13px] px-[43px] bg-amber-500 text-white text-[16px] font-medium hover:bg-amber-600 rounded-2xl">{currentLang.select}</button>
                                                                        )
                                                                    }
                                                                })()
                                                            }
                                                        </div>
                                                        <div>
                                                            <h1 className="text-[18px] font-[600] text-[#FF7010]">{currentLang.from} ${(el.price * (cart?.find((item) => item.id === el.id)?.qty ?? 1)).toFixed(2)}</h1>
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                        )
                    })
                }
            </div>
            <div className="container mx-auto">
                <div className="flex flex-col gap-5 py-[60px] items-center">
                    <h1 className="text-[32px] font-[600]">{currentLang.pizzaDeliveryTitle}</h1>
                    <p className="max-w-[850px] max-h-[308px] text-[16px] font-[400] whitespace-pre-line">{currentLang.pizzaDeliveryDescription}</p>
                    <button className="hover:text-[#FF7010] text-[16px] font-[600]">{currentLang.showMore}</button>
                </div>
            </div>
        </div>
    )
}

export default Home