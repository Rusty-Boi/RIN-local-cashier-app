import { Trash } from "lucide-react"
import { useState } from "react"

export default function CartItems({
  data,
  increaseQty,
  decreaseQty,
  removeItem,
  updateQty
}) {
  const [editingId, setEditingId] = useState(null)
  return (
    <div className="glass rounded-2xl shadow-md my-3 min-h-70 sm:max-h-70 max-h-100 overflow-y-auto">
      <table className="w-full table-fixed text-sm">
        <thead className="sticky top-0 bg-white z-10">
          <tr className="glass shadow-md">
            <th className="text-center py-2 font-normal">Item</th>
            <th className="text-center py-2 font-normal">Qty</th>
            <th className="text-center py-2 font-normal">Total</th>
            <th className="w-8"></th>
          </tr>
        </thead>

        <tbody>
          {data.map((row) => {
            const total = row.price * row.qty

            return (
              <tr
                key={row.id}
                className="border-t border-white/10 transition"
              >

                {/* Product */}
                <td className="px-2 py-2">
                  {row.name}
                </td>

                {/* Quantity Controls */}
                <td className="text-center">
                  <div className="flex items-center justify-center gap-2">

                    <button
                      onClick={() => decreaseQty(row.id)}
                      className="glass w-6 h-6 rounded-md cursor-pointer
                      hover:bg-gray-200"
                    >
                      -
                    </button>

                    {editingId === row.id ? (
                      <input
                        type="number"
                        autoFocus
                        defaultValue={row.qty}
                        className="w-12 text-center border rounded"
                        onBlur={(e) => {
                          updateQty(row.id, Number(e.target.value))
                          setEditingId(null)
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            updateQty(row.id, Number(e.target.value))
                            setEditingId(null)
                          }
                        }}
                      />
                    ) : (
                      <span
                        className="w-6 text-center tabular-nums cursor-pointer"
                        onClick={() => setEditingId(row.id)}
                      >
                        {row.qty}
                      </span>
                    )}

                    <button
                      onClick={() => increaseQty(row.id)}
                      className="glass w-6 h-6 rounded-md cursor-pointer
                      hover:bg-gray-200"
                    >
                      +
                    </button>

                  </div>
                </td>

                {/* Total */}
                <td className="text-center p-0 tabular-nums">
                  {total.toLocaleString()}
                </td> 

                {/* Delete */}
                <td className="text-center">
                  <button
                    onClick={() => removeItem(row.id)}
                    className="text-red-400 cursor-pointer border-red border rounded-md
                    hover:bg-red-400 hover:text-white"
                  >
                    <Trash />
                  </button>
                </td>

              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}