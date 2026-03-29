import { useState } from "react"

export default function StockDataTable({
  columns,
  data,
  renderActions,
  onRowClick,
  onSelectionChange
}) {
  const [selectedRows, setSelectedRows] = useState({})
  const [stocks, setStocks] = useState({})

  // Toggle single row
  const toggleRow = (id) => {
    const updated = {
      ...selectedRows,
      [id]: !selectedRows[id]
    }
    setSelectedRows(updated)
    emitSelection(updated, stocks)
  }

  // Toggle all
  const toggleAll = () => {
    const allSelected = Object.keys(selectedRows).length === data.length

    const updated = {}
    if (!allSelected) {
      data.forEach(row => {
        updated[row.id] = true
      })
    }

    setSelectedRows(updated)
    emitSelection(updated, stocks)
  }

  // Handle stock input
  const handleStockChange = (id, value) => {
    const updatedStocks = {
      ...stocks,
      [id]: Number(value)
    }

    setStocks(updatedStocks)
    emitSelection(selectedRows, updatedStocks)
  }

  // Emit selected data to parent
  const emitSelection = (selected, stockMap) => {
    const result = data
      .filter(row => selected[row.id])
      .map(row => ({
        ...row,
        initial_stock: stockMap[row.id] || 0
      }))

    onSelectionChange?.(result)
  }

  return (
    <div className="glass rounded-2xl shadow-md my-3">
      <div className="max-h-[400px] overflow-y-auto rounded-2xl">
      <table className="w-full table-fixed">
        <thead className="sticky top-0 z-10 bg-white">
          <tr className="glass shadow-md">
            {/* SELECT ALL */}
            <th className="w-10 p-0">
              <input
                type="checkbox"
                onChange={toggleAll}
              />
            </th>

            {columns.map((col) => (
              <th key={col.key} className="px-4 py-2 text-start">
                {col.label}
              </th>
            ))}

            {/* INITIAL STOCK COLUMN */}
            <th className="px-4 py-2 text-start">Initial Stock</th>

            {renderActions && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {data.map((row) => {
            const isSelected = !!selectedRows[row.id]

            return (
              <tr
                key={row.id}
                onClick={() => onRowClick?.(row)}
                className="border-t border-white/10 hoverBtn transition cursor-pointer"
              >
                {/* CHECKBOX */}
                <td
                  className="py-4 flex items-center justify-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleRow(row.id)}
                    className="scale-125"
                  />
                </td>

                {columns.map((col) => {
                  let value = row[col.key]

                  if (col.key.toLowerCase().includes("price")) {
                    value = Number(value).toLocaleString()
                  }

                  if (col.key === "total") {
                    value = Number(row.price * row.qty).toLocaleString()
                  }

                  return (
                    <td key={col.key} className="lg:px-4 xl:px-4 xl:p-2">
                      {value}
                    </td>
                  )
                })}

                {/* INITIAL STOCK INPUT */}
                <td
                  className="p-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="number"
                    min="0"
                    value={stocks[row.id] || ""}
                    onChange={(e) =>
                      handleStockChange(row.id, e.target.value)
                    }
                    className="w-20 px-2 py-1 rounded bg-transparent border border-white/20"
                    placeholder="0"
                  />
                </td>

                {renderActions && (
                  <td
                    className="p-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {renderActions(row)}
                  </td>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
      </div>
    </div>
  )
}