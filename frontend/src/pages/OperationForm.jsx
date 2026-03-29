import { useEffect, useState } from "react"
import StockDataTable from "../components/StockDataTable"
import Pagination from "../components/Pagination"
import useAutoPageSize from "../hooks/useAutoPageSize"
import useDebounce from "../hooks/useDebounce"
import useConfirm from "../hooks/useConfirm"
import { getProducts } from "../api/productApi"
import {initializeStock} from "../api/cashierApi"

export default function StockInitializationPage() {
  const [selected, setSelected] = useState([])
  const [loading, setLoading] = useState(false)

  const[search, setSearch] = useState("")
  const[order, setOrder] = useState("")
  const[sortBy, setSortBy] = useState("name")
  const[products, setProducts] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const debouncedSearch = useDebounce(search)
      
  const pageSize = useAutoPageSize(57, 300)
  
  const {confirmState, openConfirm, closeConfirm} = useConfirm()
  
  const fetchData = async (p = 1) => {
      const res = await getProducts({
          page: p,
          pageSize: 200,
          sortBy,
          order,
          search: debouncedSearch
      })

      if (res.success) {
          setProducts(res.data)
          setTotalPages(res.totalPages)
          setPage(p)
      }
  }
  
  useEffect(() => {
      fetchData(1)
  }, [debouncedSearch, pageSize, sortBy, order])

  const today = new Date().toISOString().split("T")[0]

  const handleSubmit = async () => {
    if (selected.length === 0) {
      alert("No products selected")
      return
    }

    setLoading(true)

    try {
      for (const item of selected) {
        if (!item.initial_stock || item.initial_stock <= 0) continue

        await initializeStock({
          product_id: item.id,
          operation_date: today,
          initial_stock: item.initial_stock
        })
      }

      alert("Stock initialized successfully ✅")
    } catch (err) {
      alert(err.message)
    }

    setLoading(false)
  }

  return (
    <div className="space-y-6 p-8">

      <div className="flex justify-end rounded-lg py-2 my-2">
        <div className="flex flex-row gap-3">
          <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="input-field p-2"
          />

          <select
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              className="input-field p-2"
          >
              <option value="ASC">Name A-Z</option>
              <option value="DESC">Name Z-A</option>
          </select>
        
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="p-2 rounded bg-green-600 text-white hover:bg-green-700"
          >
            {loading ? "Saving..." : "Initialize Stock"}
          </button>
        </div>
      </div>
            
      <h1 className="text-xl font-semibold mb-3">
        Stock Initialization ({today})
      </h1>

      <StockDataTable
        columns={[
          { key: "name", label: "Product" },
          { key: "price", label: "Price" }
        ]}
        data={products}
        onSelectionChange={setSelected}
      />
      
    </div>
  )
}