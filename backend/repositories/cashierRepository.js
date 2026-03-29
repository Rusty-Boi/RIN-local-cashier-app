const db = require("../db")

// ================= STOCK INIT =================
exports.create = ({ product_id, operation_date, initial_stock }) => {
    const stmt = db.prepare(`
        INSERT INTO operational_stocks 
        (product_id, operation_date, initial_stock, remaining_stock)
        VALUES (?, ?, ?, ?)
    `)

    return stmt.run(product_id, operation_date, initial_stock, initial_stock)
}

// ================= TRANSACTION =================
exports.createTransaction = (data) => {
    const stmt = db.prepare(`
        INSERT INTO transactions 
        (transaction_date, total, method, payment_status, payment, change, created_by, modified_by)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `)

    const result = stmt.run(
        data.transaction_date,
        data.total,
        data.method,
        data.payment_status,
        data.payment,
        data.change,
        data.created_by || -1,
        data.modified_by || -1
    )

    return result.lastInsertRowid
}

exports.createTransactionItems = (items) => {
    const stmt = db.prepare(`
        INSERT INTO transaction_items 
        (transaction_id, product_id, quantity, price, created_by, modified_by)
        VALUES (?, ?, ?, ?, ?, ?)
    `)

    const insertMany = db.transaction((items) => {
        for (const item of items) {
            stmt.run(
                item.transaction_id,
                item.product_id,
                item.quantity,
                item.price,
                item.created_by || -1,
                item.modified_by || -1
            )
        }
    })

    insertMany(items)
}

// ================= STOCK =================
exports.getOperationalStock = (product_id, operation_date) => {
    return db.prepare(`
        SELECT * FROM operational_stocks
        WHERE product_id = ? AND operation_date = ?
    `).get(product_id, operation_date)
}

exports.getOperationalStocks = (params) => {
    const {
        page = 1,
        pageSize = 10,
        search = "",
        sortBy = "name",
        order = "ASC",
        operation_date
    } = params

    const offset = (page - 1) * pageSize

    // 🔒 whitelist sortable columns (VERY IMPORTANT)
    const sortMap = {
        name: "p.name",
        price: "p.price",
        initial_stock: "os.initial_stock",
        remaining_stock: "os.remaining_stock"
    }

    const sortColumn = sortMap[sortBy] || "p.name"
    const sortOrder = order === "DESC" ? "DESC" : "ASC"

    // 🧠 base WHERE
    let whereClause = `WHERE p.name LIKE ?`
    let queryParams = [`%${search}%`]

    // 📅 filter by operation_date (IMPORTANT)
    if (operation_date) {
        whereClause += ` AND os.operation_date = ?`
        queryParams.push(operation_date)
    }

    // 📦 main query
    const query = `
        SELECT 
            os.*, 
            p.name, 
            p.price
        FROM operational_stocks os
        JOIN products p ON p.id = os.product_id
        ${whereClause}
        ORDER BY ${sortColumn} ${sortOrder}
        LIMIT ? OFFSET ?
    `

    // 📊 count query
    const countQuery = `
        SELECT COUNT(*) as total
        FROM operational_stocks os
        JOIN products p ON p.id = os.product_id
        ${whereClause}
    `

    const result = db.prepare(query).all(
        ...queryParams,
        pageSize,
        offset
    )

    const total = db.prepare(countQuery).get(...queryParams)

    return { result, total }
}

exports.createOperationalStock = (data) => {
    return db.prepare(`
        INSERT INTO operational_stocks
        (product_id, operation_date, initial_stock, remaining_stock, created_by, modified_by)
        VALUES (?, ?, ?, ?, ?, ?)
    `).run(
        data.product_id,
        data.operation_date,
        data.initial_stock,
        data.remaining_stock,
        data.created_by || -1,
        data.modified_by || -1
    )
}

exports.updateRemainingStock = (product_id, operation_date, qty) => {
    return db.prepare(`
        UPDATE operational_stocks
        SET remaining_stock = remaining_stock - ?,
            modified_at = CURRENT_TIMESTAMP
        WHERE product_id = ? AND operation_date = ?
    `).run(qty, product_id, operation_date)
}

// ================= ADJUSTMENT =================
exports.createStockAdjustment = (data) => {
    return db.prepare(`
        INSERT INTO stock_adjustments
        (product_id, operation_date, adjustment, reason)
        VALUES (?, ?, ?, ?)
    `).run(
        data.product_id,
        data.operation_date,
        data.adjustment,
        data.reason || null
    )
}

// ================= TRANSACTION WRAPPER =================
exports.withTransaction = (callback) => {
    return db.transaction(callback)
}

// Add stock (used for adjustment + refund)
exports.addStock = (product_id, operation_date, qty) => {
    return db.prepare(`
        UPDATE operational_stocks
        SET remaining_stock = remaining_stock + ?,
            modified_at = CURRENT_TIMESTAMP
        WHERE product_id = ? AND operation_date = ?
    `).run(qty, product_id, operation_date)
}

// Get transaction items + date
exports.getTransactionItems = (transaction_id) => {
    return db.prepare(`
        SELECT ti.*, t.transaction_date
        FROM transaction_items ti
        JOIN transactions t ON t.id = ti.transaction_id
        WHERE ti.transaction_id = ?
    `).all(transaction_id)
}

// Update transaction status
exports.updateTransactionStatus = (transaction_id, status) => {
    return db.prepare(`
        UPDATE transactions
        SET payment_status = ?, modified_at = CURRENT_TIMESTAMP
        WHERE id = ?
    `).run(status, transaction_id)
}