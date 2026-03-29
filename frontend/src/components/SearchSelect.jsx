import { useState, useEffect, useRef } from "react"

export default function SearchSelect({
  label,
  placeholder = "Search...",
  value,
  onChange,
  fetchOptions
}) {
  const [query, setQuery] = useState("")
  const [options, setOptions] = useState([])
  const [open, setOpen] = useState(false)

  const containerRef = useRef(null)

  const handleSearch = async (text) => {
    setQuery(text)

    if (text.length < 2) {
      setOptions([])
      return
    }

    const result = await fetchOptions(text)

    setOptions(result.data)
    setOpen(true)
  }

  const handleSelect = (item) => {
    setQuery(item.name)
    setOpen(false)
    onChange(item)
  }

  // close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!containerRef.current?.contains(e.target)) {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div
      ref={containerRef}
      className="flex flex-row justify-between items-center relative"
    >
      <label>{label}</label>

      <div className="w-59 relative">

        <input
          type="text"
          value={query}
          placeholder={placeholder}
          onChange={(e) => handleSearch(e.target.value)}
          className="input-field p-2 m-2"
          required
        />

        {open && options.length > 0 && (
          <div className="absolute bg-white border shadow-md max-h-40 overflow-y-auto z-10">

            {options.map((item) => (
              <div
                key={item.vendor_id || item.id}
                onClick={() => handleSelect(item)}
                className="p-2 hover:bg-gray-100 cursor-pointer"
              >
                {item.name}
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  )
}