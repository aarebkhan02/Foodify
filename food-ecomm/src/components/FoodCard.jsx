import { useState } from "react"
import { Heart } from "lucide-react"
import toast from "react-hot-toast"

export default function FoodCard({ item, addToCart }) {
  const [liked, setLiked] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addToCart(item)
    setAdded(true)
    toast.success("Added to cart 🍔")
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="group bg-white/80 backdrop-blur-md rounded-3xl shadow-sm 
                    hover:shadow-2xl transition-all duration-500 border border-gray-100 
                    overflow-hidden hover:-translate-y-1 sm:hover:-translate-y-2">
      
      {/* IMAGE + BADGES */}
      <div className="relative">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-36 sm:h-44 md:h-48 lg:h-52 object-cover group-hover:scale-105 transition duration-700"
        />

        {/* LIKE BUTTON */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-white/80 p-1.5 sm:p-2 rounded-full shadow hover:scale-110"
        >
          <Heart
            size={16}
            className={liked ? "fill-red-500 text-red-500" : "text-gray-600"}
          />
        </button>

        {/* RATING BADGE */}
        {item.rating && (
          <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-green-600 text-white 
                          px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm font-semibold shadow">
            ⭐ {item.rating}
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-3 sm:p-5 flex flex-col gap-2">
        <h3 className="font-semibold text-base sm:text-lg md:text-xl text-gray-800 group-hover:text-brand-primary transition-colors">
          {item.name}
        </h3>

        {item.description && (
          <p className="text-xs sm:text-sm md:text-base text-gray-500 line-clamp-2">
            {item.description}
          </p>
        )}

        <div className="flex justify-between items-center mt-2">
          <span className="text-lg sm:text-xl md:text-2xl font-bold text-brand-dark">
            ₹{item.price}
          </span>

          <button
            onClick={handleAdd}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm md:text-base 
                        font-semibold shadow transition-all duration-300
              ${added
                ? "bg-green-500 text-white"
                : "bg-gradient-to-r from-brand-primary to-brand-secondary text-white hover:scale-105"} 
            `}
          >
            {added ? "Added ✓" : "Add"}
          </button>
        </div>
      </div>
    </div>
  )
}
