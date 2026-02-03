import { useNavigate } from "react-router-dom"

export default function CategoryCard({ title, img }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/menu?category=${title}`)}
      className="cursor-pointer rounded-2xl overflow-hidden shadow hover:scale-105 transition"
    >
      <img src={img} className="h-40 w-full object-cover" />
      <div className="p-4 text-center font-semibold">{title}</div>
    </div>
  )
}
