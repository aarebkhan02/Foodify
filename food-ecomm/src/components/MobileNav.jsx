import { Link, useLocation } from "react-router-dom"

export default function MobileNav() {
  const { pathname } = useLocation()

  const linkClass = (path) =>
    `flex-1 text-center py-3 ${
      pathname === path ? "text-brand-primary font-bold" : "text-gray-500"
    }`

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-md flex md:hidden">
      <Link to="/" className={linkClass("/")}>Home</Link>
      <Link to="/menu" className={linkClass("/menu")}>Menu</Link>
      <Link to="/cart" className={linkClass("/cart")}>Cart</Link>
    </div>
  )
}
