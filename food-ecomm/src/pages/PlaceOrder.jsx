import { useEffect, useState } from "react"
import { useCart } from "../context/CartContext"
import toast from "react-hot-toast"

export default function PlaceOrder() {
  const { cart, clearCart } = useCart()

  // ================= STATES =================
  const [addresses, setAddresses] = useState([])
  const [selected, setSelected] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    pincode: "",
    address: "",
  })
  const [loaded, setLoaded] = useState(false) // to prevent overwrite on load

  // ================= LOAD DATA ON MOUNT =================
  useEffect(() => {
    const savedAddresses = JSON.parse(localStorage.getItem("addresses")) || []
    const savedSelected = JSON.parse(localStorage.getItem("selectedAddress"))
    setAddresses(savedAddresses)
    if (savedSelected !== null && savedSelected < savedAddresses.length) {
      setSelected(savedSelected)
    }
    setLoaded(true)
  }, [])

  // ================= SAVE ADDRESSES =================
  useEffect(() => {
    if (loaded) localStorage.setItem("addresses", JSON.stringify(addresses))
  }, [addresses, loaded])

  // ================= SAVE SELECTED ADDRESS =================
  useEffect(() => {
    if (selected !== null) {
      localStorage.setItem("selectedAddress", JSON.stringify(selected))
    } else {
      localStorage.removeItem("selectedAddress")
    }
  }, [selected])

  // ================= ADDRESS FUNCTIONS =================
  const handleSaveAddress = () => {
    if (!form.name || !form.phone || !form.address) {
      toast.error("Please fill required fields")
      return
    }
    setAddresses(prev => [...prev, form])
    setForm({ name: "", phone: "", city: "", pincode: "", address: "" })
    setShowForm(false)
    toast.success("Address saved!")
  }

  const handleDelete = (index) => {
    setAddresses(prev => prev.filter((_, i) => i !== index))
    if (selected === index) setSelected(null)
    toast.success("Address removed")
  }

  // ================= ORDER TOTAL =================
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  // ================= PLACE ORDER =================
  const handleOrder = () => {
    if (selected === null) {
      toast.error("Select delivery address")
      return
    }
    if (cart.length === 0) {
      toast.error("Cart is empty")
      return
    }

    clearCart() // clear cart in context and localStorage
    toast.success("Order Placed Successfully 🎉")
    setSelected(null) // reset selected address
    localStorage.removeItem("selectedAddress") // clear selected from localStorage
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-cream/60 to-brand-cream p-4 md:p-10">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">

        {/* ================= ADDRESS SECTION ================= */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-lg shadow-xl rounded-3xl p-6 border border-stone-200/50">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl font-bold text-brand-dark">Delivery Address</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-gradient-to-r from-brand-primary to-brand-secondary text-white px-4 py-2 rounded-xl text-sm shadow-md hover:scale-105 transition"
            >
              + Add Address
            </button>
          </div>

          {/* ADD FORM */}
          {showForm && (
            <div className="bg-brand-cream/50 border border-stone-200/60 p-4 rounded-2xl mb-6 grid gap-3">
              <input
                placeholder="Full Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="input"
              />
              <input
                placeholder="Phone"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                className="input"
              />
              <input
                placeholder="City"
                value={form.city}
                onChange={e => setForm({ ...form, city: e.target.value })}
                className="input"
              />
              <input
                placeholder="Pincode"
                value={form.pincode}
                onChange={e => setForm({ ...form, pincode: e.target.value })}
                className="input"
              />
              <textarea
                placeholder="Full Address"
                value={form.address}
                onChange={e => setForm({ ...form, address: e.target.value })}
                className="input"
              />
              <button
                onClick={handleSaveAddress}
                className="bg-brand-primary text-white py-2 rounded-xl hover:bg-brand-primary-hover transition"
              >
                Save Address
              </button>
            </div>
          )}

          {/* ADDRESS CARDS */}
          <div className="grid sm:grid-cols-2 gap-4">
            {addresses.map((addr, i) => (
              <div
                key={i}
                onClick={() => setSelected(i)}
                className={`p-4 rounded-2xl border cursor-pointer shadow-sm transition-all
                  ${selected === i
                    ? "border-brand-primary bg-brand-primary/5 shadow-md"
                    : "border-gray-200 bg-white hover:shadow-md"}`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{addr.name}</h3>
                    <p className="text-sm text-gray-600">{addr.phone}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {addr.address}, {addr.city} - {addr.pincode}
                    </p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(i) }}
                    className="text-red-500 text-xs"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= ORDER SUMMARY ================= */}
        <div className="bg-white/90 backdrop-blur-lg shadow-xl rounded-3xl p-6 border border-stone-200/50 h-fit sticky top-6">
          <h2 className="text-xl font-bold text-brand-dark mb-4">Order Summary</h2>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.name} × {item.qty}</span>
                <span>₹{item.price * item.qty}</span>
              </div>
            ))}
          </div>

          <div className="border-t mt-4 pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-brand-primary">₹{total}</span>
            </div>
          </div>

          <div className="mt-4 bg-green-50 border border-green-200 p-3 rounded-xl text-sm">
            Payment Method: <strong>Cash on Delivery</strong>
          </div>

          <button
            onClick={handleOrder}
            disabled={selected === null || cart.length === 0}
            className={`w-full mt-5 py-3 rounded-xl text-white font-semibold shadow-md transition
              ${selected === null || cart.length === 0
                ? "bg-gray-400"
                : "bg-gradient-to-r from-brand-primary to-brand-secondary hover:scale-105"}`}
          >
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  )
}
