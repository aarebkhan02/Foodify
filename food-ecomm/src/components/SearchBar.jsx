export default function SearchBar({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder="Search pizza, momos, biryani..."
      className="w-full md:w-1/2 px-5 py-3 rounded-full border shadow focus:outline-none"
    />
  )
}
