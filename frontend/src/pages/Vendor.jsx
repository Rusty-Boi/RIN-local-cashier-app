import { useEffect, useState } from "react"
import { Edit, Trash2 } from "lucide-react"

import { deleteVendor, getVendors } from "../api/vendorApi.js"
import DataTable from "../components/Datatable.jsx"
import Pagination from "../components/Pagination"
import useAutoPageSize from "../hooks/useAutoPageSize"
import useDebounce from "../hooks/useDebounce"

import ConfirmModal from "../components/ConfirmModal"
import useConfirm from "../hooks/useConfirm"

export default function VendorList({ onAdd, onDetail }) {
  const [vendors, setVendors] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const [search, setSearch] = useState("")
  const [sortBy, setSortBy] = useState("name")
  const [order, setOrder] = useState("ASC")
  const debouncedSearch = useDebounce(search)

  const [vendorPage, setVendorPage] = useState("list")
  const [selectedVendor, setSelectedVendor] = useState(null)

  const pageSize = useAutoPageSize(57, 300)

  const {confirmState, openConfirm, closeConfirm} = useConfirm()

  const handleDelete = (id) => {
    deleteVendor(id)
    fetchData(1)
  }

  const fetchData = async (p = 1) => {
    const res = await getVendors({
      page: p,
      pageSize,
      sortBy,
      order,
      search: debouncedSearch
    })

    if (res.success) {
      setVendors(res.data)
      setTotalPages(res.totalPages)
      setPage(p)
    }
  }

  useEffect(() => {
    fetchData(1)
  }, [debouncedSearch, pageSize, sortBy, order])

  const columns = [
    { key: "name", label: "Name" },
    { key: "created_at", label: "Created At" },
    { key: "modified_at", label: "Modified At" }
  ]

  return (
    <div className="space-y-6 p-8">
      <div className="flex justify-between rounded-lg py-2 my-2">
        <button className="primaryBtn px-6 py-2" onClick={onAdd}>
          + Add Vendor
        </button>

        <div className="flex flex-row gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="input-field px-3"
          />

          <select
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            className="input-field px-3"
          >
            <option value="ASC">Name A-Z</option>
            <option value="DESC">Name Z-A</option>
          </select>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={vendors}
        onRowClick={(vendor) => onDetail(vendor)}
        renderActions={(vendor) => (
          <div className="flex gap-2 justify-center">
            <button className="flex items-center gap-2 px-3 py-1 text-sm rounded-lg bg-indigo-500/80 hover:bg-indigo-600 text-white transition">
              <Edit size={18} /> Edit
            </button>

            <button onClick={() => 
                openConfirm({
                    title: "Delete Vendor",
                    message: `Are you sure you want to delete vendor ${vendor.name}?`,
                    onConfirm: () => handleDelete(vendor.id)
                })
            }
            className="flex items-center gap-2 px-4 py-2 bg-red-400 text-white rounded-lg hover:bg-red-600 transition">
              <Trash2 size={18} /> Delete
            </button>
          </div>
        )}
      />
      <Pagination page={page} totalPages={totalPages} onPage={fetchData} />
      <ConfirmModal
          isOpen={confirmState.isOpen}
          title={confirmState.title}
          message={confirmState.message}
          onCancel={closeConfirm}
          onConfirm={() => {
          confirmState.onConfirm()
          closeConfirm()
          }}
      />
    </div>
  )
}