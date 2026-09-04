import { useCart } from "../context/CartContext"
import { Link, useNavigate } from "react-router-dom"
 import emptyCartImg from '/hero/empty-cart.png'


export default function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart()
  const Navigate = useNavigate()
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )

// or move to public and use "/empty-cart.png"

if (cart.length === 0) {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center  px-4">
      {/* Small image div */}
      <div className="w-60 h-60 md:w-100 md:h-100">
        <img
          src={emptyCartImg}
          alt="Empty Cart"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Button */}
      <Link
        to="/menu"
        className="bg-brand-dark hover:bg-brand-dark-hover transition text-white py-3 px-8 rounded-full text-lg font-medium"
      >
        Browse Menu
      </Link>
    </div>
  )
}




  return (
    <div className="px-6 md:px-12 py-10">
      <h2 className="text-3xl font-bold text-brand-dark mb-8">Order Summary</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {/* ITEMS */}
        <div className="md:col-span-2 space-y-5">
          {cart.map(item => (
            <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl shadow">
              <img src={item.img} className="w-24 h-20 object-cover rounded-lg" />

              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-brand-primary font-bold">₹{item.price}</p>

                <div className="flex items-center gap-3 mt-3">
                  <button onClick={() => decreaseQty(item.id)} className="px-3 py-1 border rounded">−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increaseQty(item.id)} className="px-3 py-1 border rounded">+</button>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 text-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* TOTAL */}
        {/* TOTAL / BILL DETAILS */}
        <div className="bg-white p-6 rounded-2xl shadow-md h-fit border border-gray-100">
          <h3 className="font-semibold text-lg mb-5 text-brand-dark">Price Details</h3>

          {/** Calculations */}
          {(() => {
            const itemsCount = cart.reduce((sum, item) => sum + item.qty, 0)
            const itemsTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
            const deliveryFee = itemsTotal > 499 ? 0 : 40
            const platformFee = 5
            const discount = itemsTotal > 599 ? 60 : 0
            const grandTotal = itemsTotal + deliveryFee + platformFee - discount

            return (
              <>
                <div className="space-y-3 text-sm">

                  <div className="flex justify-between text-gray-600">
                    <span>Items ({itemsCount})</span>
                    <span>₹{itemsTotal}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    {deliveryFee === 0 ? (
                      <span className="text-green-600 font-medium">FREE</span>
                    ) : (
                      <span>₹{deliveryFee}</span>
                    )}
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Platform Fee</span>
                    <span>₹{platformFee}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 font-medium">
                      <span>Discount</span>
                      <span>− ₹{discount}</span>
                    </div>
                  )}

                  <hr />

                  <div className="flex justify-between text-lg font-bold text-black">
                    <span>Total Amount</span>
                    <span>₹{grandTotal}</span>
                  </div>
                </div>

                {itemsTotal < 499 && (
                  <p className="text-xs text-orange-600 mt-4">
                    Add ₹{499 - itemsTotal} more to get FREE delivery 🚀
                  </p>
                )}

                {discount > 0 && (
                  <p className="text-xs text-green-600 mt-2">
                    You saved ₹{discount} on this order 🎉
                  </p>
                )}

                <button className="w-full mt-6 bg-brand-primary hover:bg-brand-primary-hover transition text-white py-3 rounded-full font-medium shadow" onClick={() => Navigate("/place-order")}>
                  Place Order
                </button>
              </>
            )
          })()}
        </div>

      </div>
    </div>
  )
}
