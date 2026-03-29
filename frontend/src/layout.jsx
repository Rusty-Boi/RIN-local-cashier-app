import { useState } from "react"
import Sidebar from "./components/Sidebar"

import Vendors from "./pages/Vendor"
import VendorForm from "./pages/VendorForm"
import Product from "./pages/Product"
import ProductForm from "./pages/ProductForm"
import VendorDetail from "./pages/VendorDetail"
import Cashier from "./pages/Cashier"
import OperationForm from "./pages/OperationForm"

export default function Layout() {
  const [active, setActive] = useState("Dashboard")
  const [vendorPage, setVendorPage] = useState("list")
  const [productPage, setProductPage] = useState("list")
  const [selectedVendor, setSelectedVendor] = useState(null)

  return (
    <div className="flex h-screen bg-[url('/bgimg.png')] bg-cover bg-center">
      <Sidebar active={active} onNavigate={setActive} />

      <main className="flex-1 p-4 overflow-hidden">
        <div className="main-content glass rounded-lg min-h-full">
        <h1 className="text-3xl font-semibold px-6 pt-6">{active}</h1>

        {active === "Vendors" && vendorPage === "list" && (
          <Vendors 
            onAdd={() => setVendorPage("form")}
            onDetail={(vendor) => {
              setSelectedVendor(vendor)
              setVendorPage("detail")
            }}
          />
        )}

        {active === "Vendors" && vendorPage === "form" && (
          <VendorForm onBack={() => setVendorPage("list")} />
        )}

        {active === "Vendors" && vendorPage === "addProduct" && (
          <ProductForm
            vendor={selectedVendor}
            onBack={() => setVendorPage("detail")}
          />
        )}

        {active === "Vendors" && vendorPage === "detail" && (
          <VendorDetail 
            vendor={selectedVendor} 
            onBack={() => setVendorPage("list")} 
            onAddProduct={() => setVendorPage("addProduct")}
          />
        )}

        {active === "Products" && productPage === "list" && (
          <Product onAdd={() => setProductPage("form")}/>
        )}

        {active === "Products" && productPage === "form" && (
          <ProductForm onBack={() => setProductPage("list")}/>
        )}

        {active === "Cashier" && (
          <Cashier />
        )}

        {active === "Stocks" && (
          <OperationForm />
        )}
        </div>
      </main>
    </div>
  )
}