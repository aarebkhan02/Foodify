import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import CategoryCard from "../components/CategoryCard"

export default function Home() {
  const images = [
    "/hero/hero1.png",
    "/hero/hero2.png",
    "/hero/hero3.png"
  ]

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [images.length])

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length)
  }

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    )
  }

  return (
    <div className="bg-brand-cream/30">

      {/* HERO CAROUSEL */}
     <section className="relative h-[70vh] md:h-[90vh] overflow-hidden max-w-7xl mx-auto">
  {/* SLIDES */}
  {images.map((img, index) => (
    <div
      key={index}
      className={`absolute inset-0 transition-opacity duration-1000 ${
        index === current ? "opacity-100" : "opacity-0"
      }`}
      style={{
        backgroundImage: `url(${img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
  ))}

        {/* DARK GRADIENT OVERLAY */}
         <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/10" />


        {/* CONTENT */}
         <div className="relative z-10 h-full flex items-center px-6 md:px-20">
    <div className="max-w-xl text-white">
      <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
        Savor the Delight, <br /> Every Bite!
      </h1>

      <p className="text-sm md:text-base opacity-90 mb-6">
        Handcrafted meals, delivered fresh.  
        Explore our menu and find your new favorite.
      </p>

      <Link
        to="/menu"
        className="inline-block bg-brand-primary hover:bg-brand-primary-hover transition px-8 py-3 rounded-full font-semibold shadow-lg"
      >
        View Menu
      </Link>
    </div>
  </div>

        {/* LEFT ARROW */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60"
        >
          ‹
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60"
        >
          ›
        </button>

        {/* DOTS */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2 w-2 rounded-full transition ${
                index === current ? "bg-white w-6" : "bg-white/50"
              }`}
            />
          ))}
        </div>

      </section>

      {/* CATEGORIES */}
      <section className="px-6 md:px-12 py-14 max-w-7xl mx-auto">
  <h2 className="text-3xl font-bold text-brand-dark mb-8">
    Categories
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
    <CategoryCard title="Burgers" img="/Products/burger4.jpg" />
    <CategoryCard title="Pizzas" img="/Products/pizza3.jpg" />
    <CategoryCard title="Indian" img="/Products/indian1.jpg" />
    <CategoryCard title="Chinese" img="/Products/chinese3.jpg" />
  </div>
</section>

    </div>
  )
}
