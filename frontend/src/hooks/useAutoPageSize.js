import { useEffect, useState } from "react"

export default function useAutoPageSize(rowHeight = 60, headerHeight = 250) {
  const [pageSize, setPageSize] = useState(5)

  useEffect(() => {
    let timeout

    const updatePageSize = () => {
      const height = window.innerHeight
      const availableHeight = height - headerHeight
      const rows = Math.floor(availableHeight / rowHeight)

      setPageSize(rows > 0 ? rows : 5)
    }

    const handleResize = () => {
      clearTimeout(timeout)
      timeout = setTimeout(updatePageSize, 150)
    }

    updatePageSize()
    window.addEventListener("resize", handleResize)

    return () => window.removeEventListener("resize", handleResize)
  }, [rowHeight, headerHeight])

  return pageSize
}