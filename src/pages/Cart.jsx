import { useContext } from "react"
import { CartContext, ChangeLangContext } from "../context/context"
import axios from "axios";


function Cart() {

    const { cart, decrease, increase } = useContext(CartContext);
    const { currentLang } = useContext(ChangeLangContext);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    async function submitForm(e) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = {
            location: formData.get("location"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            name: formData.get("name"),
            house: formData.get("house"),
            entrance: formData.get("entrance"),
            floor: formData.get("floor"),
            apartment: formData.get("apartment"),
            intercom: formData.get("intercom")
        }

        const message = `
        🪪 New order

        ${cart?.map((el) => {
            return `
            🧾 Order ID: ${el.id}
            🍽️ Name: ${el.productName}
            💰 Price: ${el.price}
            📝 Description: ${el.productDescription}
            📦 Quantity: ${el.qty}
            `
        }).join("\n")}
        💰 Total: $ ${total.toFixed(2)}

        👤 Name: ${data.name}
        📱 Phone: ${data.phone}
        📙 Email: ${data.email}
        🏠 Street: ${data.location}
        🏢 House: ${data.house}
        🚪 Entrance: ${data.entrance}
        🪜 Floor: ${data.floor}
        🚪 Apartment: ${data.apartment}
        🔔 Intercom: ${data.intercom}

        `

        try {
            const BOT_TOKEN = import.meta.env.VITE_BOT_TOKEN;
            const CHAT_ID = import.meta.env.VITE_CHAT_ID;

            const res = await axios.post(
                `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
                {
                    chat_id: CHAT_ID,
                    text: message,
                }
            );

            if (res.status === 200) {
                alert(currentLang.orderSent);
                e.target.reset();
            } else {
                alert(currentLang.sendError);
            }

        } catch (err) {
            alert(`❌ ${currentLang.sendError}`);
            console.error(err);
        }
    };

    return (
        <div className="container mx-auto">
            <h1 className="text-[40px] font-[600] mt-[40px]">{currentLang.yourOrder}</h1>
            <div className="flex flex-col py-[20px] gap-5">
                {
                    cart.map((el) => {
                        return (
                            <div className="w-full flex justify-between p-[16px] h-[152px] bg-white border border-[#F0F0F0] rounded-[12px]" key={el.id}>
                                <div className="flex items-center gap-[16px]">
                                    <div className="max-w-[120px] max-h-[120px] w-full">
                                        <img className="w-full overflow-hidden" src={el.productImg} alt="" />
                                    </div>
                                    <div className="flex flex-col gap-[8px]">
                                        <h1 className="text-[20px] font-[600]">{el.productName}</h1>
                                        <p className="text-[16px] font-[400]">{el.productDescription}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-[40px]">
                                    <div className="flex items-center justify-between rounded-2xl overflow-hidden">
                                        <button onClick={() => decrease(el.id)} className="flex justify-center items-center w-[50px] h-[50px] py-[10px] px-[22px] bg-amber-500 text-white text-xl font-bold hover:bg-amber-600">-</button>
                                        <span className="flex w-[50px] h-[50px] py-[10px] px-[22px] justify-center items-center bg-white border-y border-gray-200 text-center text-xl font-bold">{el.qty}</span>
                                        <button onClick={() => increase(el.id)} className="flex justify-center items-center w-[50px] h-[50px] py-[10px] px-[22px] bg-amber-500 text-white text-xl font-bold hover:bg-amber-600">+</button>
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
            <div className="py-[40px]">
                <form onSubmit={submitForm}>
                    <div className="flex flex-col gap-[16px] py-[20px]">
                        <h1 className="text-[24px] font-[600]">{currentLang.aboutYou}</h1>
                        <div className="flex items-center gap-[20px]">
                            <div className="flex flex-col gap-[8px] w-full">
                                <label className="text-[14px] font-[400] text-[#A5A5A5]" htmlFor="name">{currentLang.name}</label>
                                <input id="name" name="name" className="bg-white text-[16px] font-[400] text-[#A5A5A5] py-[13px] px-[16px] rounded-[6px] border border-[#F0F0F0] w-full" type="text" required />
                            </div>
                            <div className="flex flex-col gap-[8px] w-full">
                                <label className="text-[14px] font-[400] text-[#A5A5A5]" htmlFor="phone">{currentLang.phone}</label>
                                <input id="phone" name="phone" className="bg-white text-[16px] font-[400] text-[#A5A5A5] py-[13px] px-[16px] rounded-[6px] border border-[#F0F0F0] w-full" type="tel" required />
                            </div>
                            <div className="flex flex-col gap-[8px] w-full">
                                <label className="text-[14px] font-[400] text-[#A5A5A5]" htmlFor="email">{currentLang.email}</label>
                                <input id="email" name="email" className="bg-white text-[16px] font-[400] text-[#A5A5A5] py-[13px] px-[16px] rounded-[6px] border border-[#F0F0F0] w-full" type="email" required />
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between py-[15px]">
                            <h1 className="text-[24px] font-[600]">{currentLang.delivery}</h1>
                            <div className="flex justify-end w-full">
                                <button type="button" className="text-[16px] font-[400] text-[#FFFFFF] py-[13px] px-[20px] rounded-[6px] bg-[#FF7010] max-w-[175px] w-full">{currentLang.delivery}</button>
                                <button type="button" className="text-[16px] font-[400] py-[13px] px-[20px] rounded-[6px] bg-[white] max-w-[175px] w-full">{currentLang.pickup}</button>
                            </div>
                        </div>
                        <div className="flex flex-col gap-[8px] w-full py-[15px]">
                            <label className="text-[14px] font-[400] text-[#A5A5A5]" htmlFor="location">{currentLang.street}</label>
                            <input id="location" name="location" className="text-[16px] text-[#A5A5A5] font-[400] bg-white py-[13px] px-[16px] rounded-[6px] border border-[#F0F0F0] w-full" type="text" required />
                        </div>
                        <div className="flex gap-[20px] py-[15px]">
                            <div className="flex flex-col gap-[8px] w-full">
                                <label className="text-[14px] font-[400] text-[#A5A5A5]" htmlFor="house">{currentLang.house}</label>
                                <input id="house" name="house" className="text-[16px] text-[#A5A5A5] font-[400] bg-white py-[13px] px-[16px] rounded-[6px] border border-[#F0F0F0] w-full" type="text" required />
                            </div>
                            <div className="flex flex-col gap-[8px] w-full">
                                <label className="text-[14px] font-[400] text-[#A5A5A5]" htmlFor="entrance">{currentLang.entrance}</label>
                                <input id="entrance" name="entrance" className="text-[16px] text-[#A5A5A5] font-[400] bg-white py-[13px] px-[16px] rounded-[6px] border border-[#F0F0F0] w-full" type="text" required />
                            </div>
                            <div className="flex flex-col gap-[8px] w-full">
                                <label className="text-[14px] font-[400] text-[#A5A5A5]" htmlFor="floor">{currentLang.floor}</label>
                                <input id="floor" name="floor" className="text-[16px] text-[#A5A5A5] font-[400] bg-white py-[13px] px-[16px] rounded-[6px] border border-[#F0F0F0] w-full" type="text" required />
                            </div>
                            <div className="flex flex-col gap-[8px] w-full">
                                <label className="text-[14px] font-[400] text-[#A5A5A5]" htmlFor="apartment">{currentLang.apartment}</label>
                                <input id="apartment" name="apartment" className="text-[16px] text-[#A5A5A5] font-[400] bg-white py-[13px] px-[16px] rounded-[6px] border border-[#F0F0F0] w-full" type="text" required />
                            </div>
                            <div className="flex flex-col gap-[8px] w-full">
                                <label className="text-[14px] font-[400] text-[#A5A5A5]" htmlFor="intercom">{currentLang.intercom}</label>
                                <input id="intercom" name="intercom" className="text-[16px] text-[#A5A5A5] font-[400] bg-white py-[13px] px-[16px] rounded-[6px] border border-[#F0F0F0] w-full" type="text" required />
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex gap-3 border-t border-[#F0F0F0] py-5 text-[24px] font-[600]">
                            <span className="text-[#FF7010]">{currentLang.total}</span>
                            <span className="text-[#FF7010]">${total.toFixed(2)}</span>
                        </div>
                        <button className="text-[16px] font-[400] text-[#FFFFFF] py-[13px] px-[20px] rounded-[6px] bg-[#FF7010] max-w-[175px] w-full">{currentLang.checkout}</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Cart