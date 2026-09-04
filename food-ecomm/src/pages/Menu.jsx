import { useState, useMemo } from "react"
import { foodItems } from "../data/foodData"
import FoodCard from "../components/FoodCard"
import { useCart } from "../context/CartContext"
import { useSearchParams } from "react-router-dom"
import SearchBar from "../components/SearchBar"

export default function Menu() {
  const { addToCart } = useCart()
  const [params] = useSearchParams()

  const initialCategory = params.get("category") || "All"

  const [active, setActive] = useState(initialCategory)
  const [search, setSearch] = useState("")
  const [sortBy, setSortBy] = useState("default")

  const categories = ["All", "Burgers", "Pizzas", "Indian", "Chinese"]

  // 🔎 FILTER + SORT
  const filteredItems = useMemo(() => {
    let items = foodItems.filter(item => {
      const matchCategory = active === "All" || item.category === active
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase())
      return matchCategory && matchSearch
    })

    if (sortBy === "priceLow") items.sort((a, b) => a.price - b.price)
    if (sortBy === "priceHigh") items.sort((a, b) => b.price - a.price)
    if (sortBy === "rating") items.sort((a, b) => b.rating - a.rating)

    return items
  }, [active, search, sortBy])

  const clearFilters = () => {
    setActive("All")
    setSearch("")
    setSortBy("default")
  }

  return (
    <div className="bg-gradient-to-br from-brand-cream/40 to-brand-cream min-h-screen">

      {/* 🔥 STICKY FILTER BAR */}
      <div className="sticky top-0 z-20 backdrop-blur-lg bg-white/70 border-b border-gray-200 shadow-sm py-3 sm:py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

          {/* HEADER */}
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-dark mb-3 sm:mb-4">
            Explore Our Menu
          </h2>

          {/* SEARCH + SORT (Compact on Mobile) */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mb-2">
            <div className="flex-1 min-w-[150px]">
              <SearchBar value={search} onChange={setSearch} />
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">{filteredItems.length} items</span>

              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="border border-gray-300 bg-white rounded-lg px-2 py-1 text-xs sm:text-sm focus:ring-2 focus:ring-brand-primary/40 transition"
              >
                <option value="default">Sort</option>
                <option value="priceLow">Price: Low → High</option>
                <option value="priceHigh">Price: High → Low</option>
                <option value="rating">Top Rated</option>
              </select>

              <button
                onClick={clearFilters}
                className="text-xs sm:text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          {/* CATEGORY PILLS HORIZONTAL SCROLL */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300
                  ${
                    active === cat
                      ? "bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-md"
                      : "bg-white border border-gray-200 hover:bg-brand-accent hover:text-white hover:shadow-md"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 🍔 FOOD GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-24 bg-white rounded-2xl shadow-sm">
            <img
              src="https://cdn-icons-png.flaticon.com/512/6134/6134065.png"
              className="w-20 sm:w-24 opacity-60 mb-4"
            />
            <h3 className="text-lg sm:text-xl font-semibold text-gray-700">
              No food found
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">
              Try another category or keyword
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {filteredItems.map(item => (
              <FoodCard key={item.id} item={item} addToCart={addToCart} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
