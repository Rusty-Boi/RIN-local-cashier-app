const repo = require("../repositories/cashierRepository")

// ================= TRANSACTION =================
exports.createTransaction = (data) => {
    if (!data.items || data.items.length === 0) {
        throw new Error("Transaction must have items")
    }

    if (!data.transaction_date || !data.method || !data.payment_status) {
        throw new Error("Invalid transaction data")
    }

    if (data.method === "cash" && data.payment < data.total) {
        throw new Error("Insufficient payment")
    }

    const operation_date = data.operation_date || data.transaction_date.split("T")[0]

    const trx = repo.withTransaction(() => {
        // 1. Create transaction
        const transactionId = repo.createTransaction({
            transaction_date: data.transaction_date,
            total: data.total,
            method: data.method,
            payment_status: data.payment_status,
            payment: data.payment || 0,
            change: data.change || 0
        })

        // 2. Insert items
        const items = data.items.map(item => ({
            transaction_id: transactionId,
            product_id: item.product_id,
            quantity: item.quantity,
            price: item.price
        }))

        repo.createTransactionItems(items)

        // 3. Stock handling
        for (const item of data.items) {
            const stock = repo.getOperationalStock(
                item.product_id,
                operation_date
            )

            if (!stock) {
                throw new Error(`Stock not initialized (product_id: ${item.product_id})`)
            }

            if (stock.remaining_stock < item.quantity) {
                throw new Error(`Insufficient stock (product_id: ${item.product_id})`)
            }

            // ✅ Update stock
            repo.updateRemainingStock(
                item.product_id,
                operation_date,
                item.quantity
            )

            // ✅ Log adjustment
            repo.createStockAdjustment({
                product_id: item.product_id,
                operation_date,
                adjustment: -item.quantity,
                reason: "SALE"
            })
        }

        return transactionId
    })

    const transactionId = trx()

    return {
        success: true,
        transaction_id: transactionId
    }
}


exports.initializeStock = (data) => {
    if (!data.product_id || !data.operation_date || data.initial_stock == null) {
        throw new Error("Invalid stock data")
    }

    const existing = repo.getOperationalStock(
        data.product_id,
        data.operation_date
    )

    if (existing) {
        throw new Error("Stock already initialized")
    }

    const result = repo.createOperationalStock({
        product_id: data.product_id,
        operation_date: data.operation_date,
        initial_stock: data.initial_stock,
        remaining_stock: data.initial_stock
    })

    return {
        success: result.changes > 0
    }
}

exports.getOperationalStocks = (params) => {
    const { result, total } = repo.getOperationalStocks(params)

    const totalPages = Math.ceil(total.total / params.pageSize)

    return {
        data: result,
        totalPages
    }
}

exports.adjustStock = (data) => {
    if (!data.product_id || !data.operation_date || data.adjustment == null) {
        throw new Error("Invalid adjustment data")
    }

    const trx = repo.withTransaction(() => {
        const stock = repo.getOperationalStock(
            data.product_id,
            data.operation_date
        )

        if (!stock) {
            throw new Error("Stock not found")
        }

        // update stock
        repo.addStock(
            data.product_id,
            data.operation_date,
            data.adjustment
        )

        // log adjustment
        repo.createStockAdjustment(data)
    })

    trx()

    return {
        success: true
    }
}

exports.refundTransaction = (transaction_id, reason = "refund") => {
    if (!transaction_id) {
        throw new Error("Transaction ID required")
    }

    const trx = repo.withTransaction(() => {
        // 1. Get transaction items
        const items = repo.getTransactionItems(transaction_id)

        if (!items || items.length === 0) {
            throw new Error("Transaction not found or no items")
        }

        // 2. Restore stock
        for (const item of items) {
            repo.addStock(
                item.product_id,
                item.transaction_date,
                item.quantity
            )

            // log adjustment
            repo.createStockAdjustment({
                product_id: item.product_id,
                operation_date: item.transaction_date,
                adjustment: item.quantity,
                reason: reason
            })
        }

        // 3. Mark transaction as refunded
        repo.updateTransactionStatus(transaction_id, "refunded")
    })

    trx()

    return {
        success: true
    }
}