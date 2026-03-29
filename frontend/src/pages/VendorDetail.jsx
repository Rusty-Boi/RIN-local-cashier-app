import { useEffect, useState } from "react"
import { getVendorById } from "../api/vendorApi"
import DataTable from "../components/Datatable"
import Pagination from "../components/Pagination"
import useAutoPageSize from "../hooks/useAutoPageSize"
import useDebounce from "../hooks/useDebounce"

import { Trash2, Edit, ArrowLeft } from "lucide-react"
import { deleteProduct, getProducts } from "../api/productApi"

import ConfirmModal from "../components/ConfirmModal"
import useConfirm from "../hooks/useConfirm"

export default function VendorDetail({ vendor, onBack, onAddProduct }) {
    
    const columns = [
        { key: "name", label: "Product Name" },
        { key: "price", label: "Price (Rp)" }
    ]

    const[search, setSearch] = useState("")
    const[order, setOrder] = useState("")
    const[sortBy, setSortBy] = useState("name")
    const[products, setProducts] = useState([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    const debouncedSearch = useDebounce(search)
        
    const pageSize = useAutoPageSize(57, 300)

    const {confirmState, openConfirm, closeConfirm} = useConfirm()

    const handleDelete = (id) => {
        deleteProduct(id)
        fetchData(1)
    }

    const fetchData = async (p = 1) => {
        const res = await getProducts({
            page: p,
            pageSize,
            sortBy,
            order,
            search: debouncedSearch,
            filterBy: {
                vendor_name: vendor.name
            }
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

    if (!vendor) {
        return <div>Loading...</div>
    }

    return (
        <div className="p-8 rounded-xl">    

        <button
            onClick={onBack}
            className="px-2 back-btn flex flex-row"
        >
            <ArrowLeft /> Back
        </button>

        <div className="vendor-detail py-4">

        <div className="space-y-2 text-lg">
            <p>Vendor Name: <b>{vendor.name}</b></p>
        </div>
        
        <div className="flex justify-between rounded-lg py-2 my-2">
            <button
                onClick={onAddProduct}
                className="primaryBtn px-4 py-2"
                >
                + Add Product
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
                data={products}
                renderActions={(item) => (
                <div className="flex gap-2 justify-center">
                    <button className="flex items-center gap-2 px-3 py-1 text-sm rounded-lg bg-indigo-500/80 hover:bg-indigo-600 text-white transition">
                    <Edit size={18} /> Edit
                    </button>

                    <button onClick={() => 
                        openConfirm({
                            title: "Delete Product",
                            message: `Are you sure you want to delete ${item.name}?`,
                            onConfirm: () => handleDelete(item.id)
                        })
                    }
                    className="flex items-center gap-2 px-4 py-2 bg-red-400 text-white rounded-lg hover:bg-red-600 transition">
                    <Trash2 size={18} /> Delete
                    </button>
                </div>
                )}
            />
            <Pagination page={page} totalPages={totalPages} onPage={fetchData} />
            </div>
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