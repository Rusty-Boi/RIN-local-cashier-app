export default function DataTable({ columns, data, renderActions, onRowClick }) {
  return (
    <div className="glass rounded-2xl shadow-md overflow-hidden my-3">
      <table className="w-full table-fixed">
        <thead className="">
          <tr className="glass shadow-md">
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-2 text-start">
                {col.label}
              </th>
            ))}
            {renderActions && <th className="">Actions</th>}
          </tr>
        </thead>

        <tbody>
          {data.map((row) => (
            <tr
              key={row.id}
              onClick={() => onRowClick?.(row)}
              className="border-t border-white/10 hoverBtn transition cursor-pointer"
            >
              {columns.map((col) => {
                let value = row[col.key]

                if(col.key.toLowerCase().includes("price")){
                  value = Number(value).toLocaleString()
                }

                if (col.key === "total") {
                  value = Number(row.price * row.qty).toLocaleString()
                }
                
                return (
                <td key={col.key} className="lg:px-4 xl:px-4 xl:p-2">
                  {value}
                </td>)
              })}

              {renderActions && (
                <td className="p-2"
                  onClick={(e) => e.stopPropagation()}
                >{renderActions(row)}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}