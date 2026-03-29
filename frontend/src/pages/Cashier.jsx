import { useState, useEffect } from "react"

import DataCardList from "../components/DataCardList"
import Pagination from "../components/Pagination"
import useAutoPageSize from "../hooks/useAutoPageSize"
import useDebounce from "../hooks/useDebounce"

import { getOperationalStocks } from "../api/cashierApi"
import ConfirmModal from "../components/ConfirmModal"

import PaymentModal from "../components/PaymentModal"

import useConfirm from "../hooks/useConfirm"
import CartItems from "../components/CartItems"
import { Banknote, CreditCard } from "lucide-react"

export default function Cashier(){
    const[search, setSearch] = useState("")
    const[order, setOrder] = useState("")
    const[sortBy, setSortBy] = useState("name")
    const[products, setProducts] = useState([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    const [isPaymentOpen, setIsPaymentOpen] = useState(false)

    const [operation_date, setOperationDate] = useState(
        new Date().toISOString().split("T")[0]
    )

    const debouncedSearch = useDebounce(search)
        
    const pageSize = useAutoPageSize(25, 250)

    const {confirmState, openConfirm, closeConfirm} = useConfirm()

    const columns = [
        { key: "name", label: "Product Name" }
    ]

    const[cart, setCart] = useState([])
    const addToCart = (product) => {
        setCart((prev) => {
            const exist = prev.find((p) => p.id === product.id)

            if (exist) {
                return prev.map((p) =>
                p.id === product.id
                    ? { ...p, qty: p.qty + 1 }
                    : p
                )
            }

            return [...prev, { ...product, qty: 1 }]
        })
    }

    const increaseQty = (id) => {
        setCart((prev) =>
            prev.map((item) =>
            item.id === id
                ? { ...item, qty: item.qty + 1 }
                : item
            )
        )
    }

    const decreaseQty = (id) => {
        setCart((prev) =>
            prev
            .map((item) =>
                item.id === id
                ? { ...item, qty: item.qty - 1 }
                : item
            )
            .filter((item) => item.qty > 0)
        )
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    )

    const updateQty = (id, qty) => {
        setCart((prev) =>
            prev.map((item) =>
            item.id === id ? { ...item, qty: Math.max(1, qty) } : item
            )
        )
    }

    const removeItem = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id))
    }

    const cartCol = [
        { key: "name", label: "Product" },
        { key: "price", label: "Price (Rp)"}
    ]

    // const fetchData = async (p = 1) => {
    //     const res = await getProducts({
    //         page: p,
    //         pageSize,
    //         sortBy,
    //         order,
    //         search: debouncedSearch
    //     })

    //     if (res.success) {
    //         setProducts(res.data)
    //         setTotalPages(res.totalPages)
    //         setPage(p)
    //     }
    // }

    // useEffect(() => {
    //     fetchData(1)
    // }, [debouncedSearch, pageSize, sortBy, order])

    const fetchData = async (p = 1) => {
        const res = await getOperationalStocks({
            page: p,
            pageSize,
            sortBy,
            order,
            search: debouncedSearch,
            operation_date: operation_date
        })

        console.log(res.data)

        if (res.success) {
            setProducts(res.data)
            setTotalPages(res.totalPages)
            setPage(p)
        }
    }

    useEffect(() => {
        fetchData(1)
    }, [debouncedSearch, pageSize, sortBy, order, operation_date])

    return (
        <div className="container-cashier flex flex-row gap-2 p-4 h-full">
            {/* Product List */}
            <div className="container-items flex-[2] bg-white/40 rounded-lg p-4 min-h-full">
                <div className="flex flex-row justify-end gap-3 h-10">
                    <input
                        type="date"
                        value={operation_date}
                        onChange={(e) => setOperationDate(e.target.value)}
                        className="input-field px-2"
                    />

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search..."
                        className="input-field px-2"
                    />

                    <select
                        value={order}
                        onChange={(e) => setOrder(e.target.value)}
                        className="input-field px-2"
                    >
                        <option value="ASC">Name A-Z</option>
                        <option value="DESC">Name Z-A</option>
                    </select>
                </div>
                <DataCardList 
                columns={columns}
                data={products}
                onRowClick={addToCart}
                />
                <Pagination page={page} totalPages={totalPages} onPage={fetchData} />
            </div>

            {/* Cart List */}
            <div className="container-cart flex-1 min-w-[320px] shrink-0 bg-white/40 p-4 rounded-lg overflow-hidden">
                <h1 className="text-center font-bold text-lg py-1.5">Checkout</h1>
                <CartItems
                    data={cart}
                    decreaseQty={decreaseQty}
                    increaseQty={increaseQty}
                    removeItem={removeItem}
                    updateQty={updateQty}
                />
                    <div className="px-2 mt-4 text-lg flex-row flex justify-between">
                        <span>Total:</span>
                        <span className="text-bold">Rp {total.toLocaleString()}</span>
                    </div>

                    <button 
                    onClick={() => {
                        // setPaymentMethod("cash")
                        setIsPaymentOpen(true)
                    }}
                    className="border p-2 px-6 my-3 flex flex-row justify-between gap-3 rounded-md w-full
                    text-indigo-500 hover:bg-indigo-500 hover:text-white transition
                    cursor-pointer"
                    >
                        <span>Proceed to Payment</span> <Banknote />
                    </button>
                    {/* <button 
                    onClick={() => {
                        setPaymentMethod("transfer")
                        setIsPaymentOpen(true)
                    }}
                    className="border p-2 px-6 my-3 flex flex-row justify-between gap-3 rounded-md w-full
                    text-indigo-500 hover:bg-indigo-500 hover:text-white transition">
                        <span>Pay By Card / Transfer</span> <CreditCard />
                    </button> */}
            </div>
            <PaymentModal
                isOpen={isPaymentOpen}
                onClose={() => setIsPaymentOpen(false)}
                cart={cart}
                onComplete={(data) => {
                    console.log("Transaction success:", data)

                    // ✅ clear cart after success
                    setCart([])

                    // ✅ close modal
                    setIsPaymentOpen(false)
                }}
            />
        </div>
    )
}