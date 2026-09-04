import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { useState } from "react"
import { HiMenu, HiX } from "react-icons/hi"

export default function Navbar() {
  const { cart } = useCart()
  const count = cart.reduce((sum, i) => sum + i.qty, 0)

  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-brand-dark text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          MasalaDiaries
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 items-center text-sm font-medium">
          <Link to="/" className="hover:text-brand-accent">Home</Link>
          <Link to="/menu" className="hover:text-brand-accent">Menu</Link>

          <Link to="/cart" className="relative hover:text-brand-accent">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-3 bg-brand-primary text-xs px-2 rounded-full">
                {count}
              </span>
            )}
          </Link>

          <Link
            to="/auth"
            className="bg-white text-brand-dark px-3 py-1 rounded-lg text-xs hover:bg-gray-100 transition"
          >
            Login
          </Link>
          <Link
            to="/auth"
            className="bg-gradient-to-r from-brand-primary to-brand-secondary text-white px-3 py-1 rounded-lg text-xs hover:scale-105 transition"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 flex flex-col gap-3 bg-brand-dark p-4 rounded-xl shadow-lg">
          <Link to="/" className="hover:text-brand-accent" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/menu" className="hover:text-brand-accent" onClick={() => setIsOpen(false)}>Menu</Link>

          <Link to="/cart" className="relative hover:text-brand-accent" onClick={() => setIsOpen(false)}>
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-3 bg-brand-primary text-xs px-2 rounded-full">
                {count}
              </span>
            )}
          </Link>

          <Link
            to="/auth"
            className="bg-white text-brand-dark px-3 py-1 rounded-lg text-md flex justify-center hover:bg-gray-100 transition"
            onClick={() => setIsOpen(false)}
          >
            Login
          </Link>
          <Link
            to="/auth"
            className="bg-gradient-to-r from-brand-primary to-brand-secondary text-white flex justify-center px-3 py-1 rounded-lg text-md hover:scale-105 transition"
            onClick={() => setIsOpen(false)}
          >
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  )
}
