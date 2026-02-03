import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Menu from "./pages/Menu"
import Cart from "./pages/Cart"
import PlaceOrder from "./pages/PlaceOrder"

import Navbar from "./components/Navbar"
import MobileNav from "./components/MobileNav"
import AuthPage from "./pages/AuthPage"

export default function App() {
  return (
    <Router>
      {/* TOP NAV */}
      <Navbar />

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/auth" element={<AuthPage />}/>
      </Routes>

      {/* MOBILE BOTTOM NAV */}
      <MobileNav />
    </Router>
  )
}
