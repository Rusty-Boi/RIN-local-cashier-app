const { ipcMain } = require("electron")
const productService = require("../../backend/services/productService")

ipcMain.handle("create-product", async (event, params) => {
    try {
        const result = productService.createProduct(params)
        console.log({ success: true, data: result })
        return { success: true, data: result }
    } catch (err) {
        return { success: false, message: err.message }
    }
})

ipcMain.handle("get-products", async (event, params) => {
    try {
        const result = productService.getProducts(params)
        return { success: true, data: result.data, totalPages: result.totalPages }
    } catch (err) {
        return { success: false, message: err.message }
    }
})

ipcMain.handle("delete-product", async (event, id) => {
    try {
        const result = productService.deleteProduct(id)
        return { success: result.success}
    } catch (err) {
        return { success: false, message: err.message }
    }
})

ipcMain.handle("get-product-by-vendor", async (event, vendor_id) => {
    try {
        const result = productService.getProductByVendor(vendor_id)
        return { success: true, data: result}
    } catch (err) {
        return { success: false, message: err.message }
    }
})