import { useEffect, useState } from "react";
import { CartContext } from "./context";

function CartProvider({ children }) {

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : []
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  function addToCart(el) {
    setCart((old) => { return [...old, { ...el, qty: 1 }] })
  }

  function increase(id) {
    setCart((prev) => { return prev.map((el) => el.id === id? { ...el, qty: el.qty + 1 } : el) })
  }

  function decrease(id) {
    setCart((prev) => {
      return prev.map((el) => el.id === id ? { ...el, qty: el.qty - 1} : el).filter((item) => item.qty > 0);
    });
  }

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, increase, decrease }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider