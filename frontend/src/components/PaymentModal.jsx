import { useState } from "react"

export default function PaymentModal({ isOpen, onClose, cart = [], onComplete }) {
  const [method, setMethod] = useState("cash")
  const [amount, setAmount] = useState("")

  if (!isOpen) return null

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0)
  const change = Number(amount || 0) - total

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-md p-4 shadow-lg">
        {/* Header */}
        <h2 className="text-lg font-semibold mb-3">Payment</h2>

        {/* Method Switch */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setMethod("cash")}
            className={`cursor-pointer flex-1 p-2 rounded-lg ${method === "cash" ? "bg-blue-500 text-white" : "bg-gray-100 hover:bg-blue-100"}`}
          >
            Cash
          </button>
          <button
            onClick={() => setMethod("transfer")}
            className={`cursor-pointer flex-1 p-2 rounded-lg ${method === "transfer" ? "bg-blue-500 text-white" : "bg-gray-100 hover:bg-blue-100"}`}
          >
            Transfer
          </button>
        </div>

        {/* CASH METHOD */}
        {method === "cash" && (
          <div className="space-y-3">
            {/* Cart Items */}
            <div className="max-h-40 overflow-y-auto border border-black/40 rounded-lg p-2 text-sm">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>{item.name} x{item.qty}</span>
                  <span>{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>Rp {total.toLocaleString()}</span>
            </div>

            {/* Input */}
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-black/40 rounded-lg p-2"
            />

            {/* Change */}
            <div className="flex justify-between text-sm">
              <span>Change</span>
              <span className={change < 0 ? "text-red-500" : "text-green-600"}>
                {change >= 0 ? "Rp " + change.toLocaleString() : "Not enough"}
              </span>
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-2">
              <button
                onClick={onClose}
                className="cursor-pointer flex-1 bg-gray-200 rounded-lg p-2 transition hover:bg-red-200 hover:text-red-600"
              >
                Cancel
              </button>
              <button
                onClick={() => onComplete({ method, amount, change })}
                disabled={change < 0}
                className="cursor-pointer hover:bg-green-600 transition flex-1 bg-green-500 text-white rounded-lg p-2 disabled:opacity-50"
              >
                Complete
              </button>
            </div>
          </div>
        )}

        {/* TRANSFER METHOD */}
        {method === "transfer" && (
          <div className="space-y-3">
            <div className="max-h-40 overflow-y-auto border border-black/40 rounded-lg p-2 text-sm">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>{item.name} x{item.qty}</span>
                  <span>{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>
            
            <p className="text-sm text-gray-500">
              Confirm transfer has been completed.
            </p>

            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>Rp {total.toLocaleString()}</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="cursor-pointer flex-1 bg-gray-200 rounded-lg p-2 transition hover:bg-red-200 hover:text-red-600"
              >
                Cancel
              </button>
              <button
                onClick={() => onComplete({ method })}
                className="cursor-pointer hover:bg-green-600 transition flex-1 bg-green-500 text-white rounded-lg p-2 disabled:opacity-50"
              >
                Complete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
