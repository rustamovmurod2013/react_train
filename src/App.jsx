import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Layout from "./components/Layout"
import Cart from "./pages/Cart"


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout/>}>
                    <Route path="/" element={<Home />} />
                    <Route path="/cart" element={<Cart />}/>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App