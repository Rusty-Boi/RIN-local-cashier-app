import { useState, useEffect } from "react"
import { createProduct } from "../api/productApi.js"
import SearchSelect from "../components/SearchSelect.jsx"
import { searchVendor } from "../api/vendorApi.js"

export default function ProductForm({ onBack, vendor = null }) {
  const [error, setError] = useState("")
  const [form, setForm] = useState({
    vendor_id: "",
    name: "",
    price: "",
    category: ""
  })

  useEffect(() => {
    if (vendor) {
      setForm((prev) => ({
        ...prev,
        vendor_id: vendor.id
      }))
    }
  }, [vendor])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    try {
      const params = {
        vendor_id: Number(form.vendor_id),
        name: form.name,
        price: Number(form.price),
        category: form.category
      }

      if(!params.vendor_id){
        setError("Please select a vendor!")
        return
      }

      if(!params.name){
        setError("Product must have a name!")
        return
      }

      if(!params.price){
        setError("Please set the product price!")
        return
      }

      if(!params.category){
        setError("Please select product's category!")
        return
      }

      const response = await createProduct(params)
      console.log(params)
      console.log(response)

      if(response.success){
        onBack()
      } else {
        setError("Error creating product: ", response.message)
      }
    } catch (err) {
      setError("Something went wrong!")
    }
  }

  return (
    <div className="space-y-6 max-w-xl p-8">
        <button
            onClick={onBack}
            className="back-btn my-2"
        >
           {vendor ? ("← Back to Vendor") : ("← Back to Products")} 
        </button>
        <div className="glass rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-6">Add Product</h2>
        <form onSubmit={handleSubmit} className="space-y-4 p-2">

        {vendor ? (
          <div className="flex flex-row justify-between items-center">
            <label>Vendor</label>
            <input
              value={vendor.name}
              disabled
              className="input-field p-2 m-2 bg-gray-200"
            />
          </div>
        ) : (
          <SearchSelect
            label={"Vendor"}
            placeholder="Search Vendor"
            value={form.vendor_id}
            fetchOptions={searchVendor}
            onChange={(vendor) =>
              setForm({
                ...form,
                vendor_id: vendor.id
              })
            }
          />
        )}

        {/* Product Name */}
        <div className="flex flex-row justify-between items-center">
            <label>Product Name</label>
            <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            className="input-field p-2 m-2"
            required
            />
        </div>

        {/* Price */}
        <div className="flex flex-row justify-between items-center">
            <label>Price</label>
            
            <input
            name="price"
            type="number"
            className="input-field mx-2 py-2 px-2"
            value={form.price}
            onChange={handleChange}
            required
            />
        </div>

        {/*Category*/}
        <div className="flex flex-row justify-between items-center">
          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="input-field p-2"
            required
          >
            <option value="Makanan">Makanan</option>
            <option value="Minuman">Minuman</option>
            <option value="Snack">Snack</option>
        </select>

        </div>
        <button type="submit" className="primaryBtn px-3 py-2">
            Save Product
        </button>

        </form>
        </div>
    </div>
  )
}