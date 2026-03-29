export default function Pagination({ page, totalPages, onPage }) {
  return (
    <div className="flex justify-center gap-2">
      <button
        disabled={page === 1}
        onClick={() => onPage(page - 1)}
        className="px-3 py-1 rounded-lg glass hover:bg-gray-300 disabled:opacity-50"
      >
        Prev
      </button>

      <span className="py-1">
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => onPage(page + 1)}
        className="px-3 py-1 rounded-lg glass hover:bg-gray-300 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  )
}