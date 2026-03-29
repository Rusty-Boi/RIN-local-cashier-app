import { useState } from "react"

export default function VendorForm({ onBack }) {
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const newVendor = {
      name,
      created_by: 1,
      modified_by: 1,
    }

    try {
        const response = await window.api.createVendor(newVendor)
        if(response.success){
            console.log("Vendor Created!: ", response.data)
            onBack()
        } else {
            setError(response.message)
        }
    } catch (err){
        setError("Something went wrong!")
    }

    setLoading(false)
  }

  return (
    <div className="space-y-6 max-w-xl p-8">
      <button
        onClick={onBack}
        className="back-btn my-2"
      >
        ← Back to Vendors
      </button>

      <div className="glass rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-6">Add Vendor</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 font-medium">
              Vendor Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-white/80 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 primaryBtn"
          >
            {loading ? "Saving..." : "Save Vendor"}
          </button>
        </form>
      </div>
    </div>
  )
}