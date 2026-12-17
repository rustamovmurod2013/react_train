import { useContext } from "react";
import { CartContext, ChangeLangContext } from "../context/context";


function Header() {

    const { cart } = useContext(CartContext);
    const { setLanguage, currentLang } = useContext(ChangeLangContext);

    return (
        <header className="bg-white fixed z-10 w-full top-0">
            <div className="container mx-auto">
                <div className="flex justify-between items-center py-[11px]">
                    <div className="flex gap-[40px] items-center">
                        <div className="flex gap-[4px] items-center">
                            <div>
                                <img src="/Location.png" alt="" />
                            </div>
                            <select className="text-[14px] font-[400] hover:text-orange-500" name="" id="">
                                <option value="ru">{currentLang.countryRussia}</option>
                                <option value="en">{currentLang.countryEngland}</option>
                                <option value="uz">{currentLang.countryUzbekistan}</option>
                            </select>
                        </div>
                        <a href="#address" className="text-[14px] font-[400] hover:text-orange-500">{currentLang.checkAddress}</a>
                        <p className="text-[14px] font-[400] hover:text-orange-500">{currentLang.averageDeliveryTime} 00:24:19</p>
                    </div>
                    <div className="flex gap-[40px] items-center">
                        <p className="text-[14px] font-[400] hover:text-orange-500">{currentLang.workingHours}</p>
                        <div className="flex gap-[4px] items-center">
                            <img src="/Account.png" alt="" />
                            <p className="text-[14px] font-[400] hover:text-orange-500">{currentLang.login}</p>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between items-center py-[16px]">
                    <a className="flex gap-3 cursor-pointer" href="/">
                        <img src="/Group 2 (1).png" alt="" />
                        <h1 className="hover:text-orange-500 text-2xl font-bold">{currentLang["Куда пицца"]}</h1>
                    </a>
                    <div className="flex gap-4 items-center">
                        <select className="hover:text-orange-500" onChange={(e) => setLanguage(e.target.value)} name="" id="">
                            <option value="ru">Русский</option>
                            <option value="en">English</option>
                            <option value="uz">O'zbek</option>
                        </select>
                        <a href="/cart">
                            <button className="flex items-center gap-2 bg-[#FF7010] px-4 py-2 rounded-sm">
                                <img src="/Shopping bag.png" alt="" />
                                <span className="text-[16px] text-[white] font-normal">{cart.length}</span>
                            </button>
                        </a>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header