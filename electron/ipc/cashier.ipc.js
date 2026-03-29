const { ipcMain } = require("electron")
const cashierService = require("../../backend/services/cashierService")

// ================= TRANSACTION =================
ipcMain.handle("create-transaction", async (event, params) => {
    try {
        const result = cashierService.createTransaction(params)
        return { success: true, data: result }
    } catch (err) {
        return { success: false, message: err.message }
    }
})

// ================= STOCK INIT =================
ipcMain.handle("initialize-stock", async (event, params) => {
    try {
        const result = cashierService.initializeStock(params)
        return { success: result.success }
    } catch (err) {
        return { success: false, message: err.message }
    }
})

// ================= STOCK ADJUSTMENT =================
ipcMain.handle("adjust-stock", async (event, params) => {
    try {
        const result = cashierService.adjustStock(params)
        return { success: result.success }
    } catch (err) {
        return { success: false, message: err.message }
    }
})

// ================= REFUND =================
ipcMain.handle("refund-transaction", async (event, params) => {
    try {
        const result = cashierService.refundTransaction(
            params.transaction_id,
            params.reason
        )

        return { success: result.success }
    } catch (err) {
        return { success: false, message: err.message }
    }
})

ipcMain.handle("get-operational-stocks", async (event, params) => {
    try {
        const result = cashierService.getOperationalStocks(params)
        return {
            success: true,
            data: result.data,
            totalPages: result.totalPages
        }
    } catch (err) {
        return { success: false, message: err.message }
    }
})