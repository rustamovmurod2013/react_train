import { useContext } from "react"
import { CartContext } from "../context/context"
import axios from "axios";


function Cart() {

    const { cart, decrease, increase } = useContext(CartContext);

    async function submitForm(e) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = {
            location: formData.get("location"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            name: formData.get("name")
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
        💰 Total: $ ${cart.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2)}

        👤 Name: ${data.name}
        📱 Phone: ${data.phone}
        📙 Email: ${data.email}
        🏠 Location ${data.location}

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
                alert("Malumot yuborildi");
                e.target.reset();
            } else {
                alert("Hatolik yuz berdi");
            }

        } catch (err) {
            alert("❌ Не удалось отправить заявку");
            console.error(err);
        }
    };

    return (
        <div className="container mx-auto">
            <h1 className="text-[40px] font-[600] mt-[40px]">Ваш заказ</h1>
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
                                        <button onClick={() => decrease(el.id)} className="flex-1 p-3 bg-[#FFEEE2] text-[#FF7010] text-xl font-bold hover:bg-[#fddbc2]">-</button>
                                        <span className="flex-1 p-3 bg-[#FFEEE2] border-y border-gray-200 text-center text-xl font-bold text-[#FF7010]">{el.qty}</span>
                                        <button onClick={() => increase(el.id)} className="flex-1 p-3 bg-[#FFEEE2] text-[#FF7010] text-xl font-bold hover:bg-[#fad5bb]">+</button>
                                    </div>
                                    <div>
                                        <h1 className="text-[20px] font-[600] text-[#FF7010]">от ${el.price * (cart?.find((item) => item.id === el.id)?.qty ?? 1)}</h1>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
            <div className="py-[40px]">
                <form onSubmit={submitForm} className="max-w-sm mx-auto space-y-4">
                    <div className="flex flex-col gap-[8px]">
                        <label htmlFor="location" className="block mg-2.5 text-[14px] font-[400] text-[#A5A5A5] text-heading">Location</label>
                        <input type="text" id="location" name="location" className="bg-[white] border border-[#d7d5d5] focus:border-brend block w-full px-[16px] py-[13px] shadow-xs rounded-[6px]" required />
                    </div>
                    <div className="flex flex-col gap-[8px]">
                        <label htmlFor="email" className="block mg-2.5 text-[14px] font-[400] text-[#A5A5A5] text-heading">Email</label>
                        <input type="email" id="email" name="email" className="bg-[white] border border-[#d7d5d5] focus:border-brend block w-full px-[16px] py-[13px] shadow-xs rounded-[6px]" required />
                    </div>
                    <div className="flex flex-col gap-[8px]">
                        <label htmlFor="phone" className="block mg-2.5 text-[14px] font-[400] text-[#A5A5A5] text-heading">Phone Number</label>
                        <input type="number" id="phone" name="phone" className="bg-[white] border border-[#d7d5d5] focus:border-brend block w-full px-[16px] py-[13px] shadow-xs rounded-[6px]" required />
                    </div>
                    <div className="flex flex-col gap-[8px]">
                        <label htmlFor="name" className="block mg-2.5 text-[14px] font-[400] text-[#A5A5A5] text-heading">Name</label>
                        <input type="text" id="name" name="name" className="bg-[white] border border-[#d7d5d5] focus:border-brend block w-full px-[16px] py-[13px] shadow-xs rounded-[6px]" required />
                    </div>
                    <button className="w-full h-12.5 rounded-2xl bg-amber-500 text-white text-[25px]" type="submit">Submit</button>
                </form>
            </div>
        </div>
    )
}

export default Cart