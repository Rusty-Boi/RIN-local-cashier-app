const { ipcMain } = require("electron")
const vendorService = require("../../backend/services/vendorService")

ipcMain.handle("get-vendors", async (event, params) => {
    try {
        const result = vendorService.getVendors(params)
        return {success: true, data: result.data, totalPages: result.totalPages}
    } catch (err) {
        console.log(err)
        return { success: false, message: err.message }
    }
})

ipcMain.handle("create-vendor", async (event, params) => {
    try {
        const result = vendorService.create(params)
        return { success: true, data: result}
    } catch (err) {
        console.log(err)
        return { success: false, message: err.message }
    }
})

ipcMain.handle("search-vendors", async (event, params) => {
    try {
        const result = vendorService.searchVendors(params)
        const response = {success: true, data: result.data}
        return response
    } catch (err) {
        console.log(err)
        return { success: false, message: err.message }
    }
})

ipcMain.handle("delete-vendor", async (event, id) => {
    try {
        console.log("Delete vendor with id: ", id)
        const result = vendorService.deleteVendor(id)
        return { success: result.success}
    } catch (err) {
        return { success: false, message: err.message }
    }
})

ipcMain.handle("get-vendor", async (event, id) => {
    try {
        console.log("Get vendor with id: ", id)
        const result = vendorService.getVendorById(id)
        console.log(result)
        return {success: true, data: result}
    } catch (err) {
        return { success: false, message: err.message }
    }
})