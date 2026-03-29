import { Package2 } from "lucide-react"

export default function DataCardList({ columns, data, renderActions, onRowClick }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4 my-4 max-h-[65vh] overflow-y-auto pr-2">
      {data.map((row) => {
        const mainColumn = columns[0] // assume first column is main title
        const secondaryColumns = columns.slice(1)

        return (
          <div
            key={row.id}
            onClick={() => onRowClick?.(row)}
            className="glass rounded-2xl shadow-md p-4 cursor-pointer
            transition-all duration-200 hover:scale-[1.02] hover:shadow-lg
            flex flex-col "
          >
            {/* Title */}
            <div className="mb-2">
              <h3 className="text-sm font-semibold truncate">
                {row[mainColumn.key]}
              </h3>
            </div>

            {/* Secondary Info */}
            <div className="flex flex-col gap-1 text-xs text-gray-500">
              {secondaryColumns.map((col) => (
                <span key={col.key}>
                  {row[col.key]}
                </span>
              ))}
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center mt-3">
              {/* Stock */}
              <div
                className={`flex items-center gap-1 text-xs font-medium ${
                  row.remaining_stock < 5
                    ? "text-red-500"
                    : "text-gray-600"
                }`}
              >
                <Package2 size={14} />
                {row.remaining_stock}
              </div>

              {/* Actions */}
              {renderActions && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex gap-2"
                >
                  {renderActions(row)}
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}