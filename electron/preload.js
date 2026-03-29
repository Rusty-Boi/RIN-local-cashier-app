const { contextBridge, ipcRenderer } = require("electron")

contextBridge.exposeInMainWorld("api", {
    // ================= PRODUCT =================
    createProduct: (data) => ipcRenderer.invoke("create-product", data),
    getProducts: (params) => ipcRenderer.invoke("get-products", params),
    deleteProduct: (id) => ipcRenderer.invoke("delete-product", id),
    getProductByVendor: (vendor_id) => ipcRenderer.invoke("get-product-by-vendor", vendor_id),

    // ================= VENDOR =================
    getVendors: (params) => ipcRenderer.invoke("get-vendors", params),
    createVendor: (data) => ipcRenderer.invoke("create-vendor", data),
    searchVendor: (params) => ipcRenderer.invoke("search-vendors", params),
    deleteVendor: (id) => ipcRenderer.invoke("delete-vendor", id),
    getVendorById: (id) => ipcRenderer.invoke("get-vendor", id),

    // ================= CASHIER =================
    createTransaction: (data) => ipcRenderer.invoke("create-transaction", data),
    initializeStock: (data) => ipcRenderer.invoke("initialize-stock", data),
    adjustStock: (data) => ipcRenderer.invoke("adjust-stock", data),
    refundTransaction: (data) => ipcRenderer.invoke("refund-transaction", data) ,
    getOperationalStocks: (params) => ipcRenderer.invoke("get-operational-stocks", params)
})