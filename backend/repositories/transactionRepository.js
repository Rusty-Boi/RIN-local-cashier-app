const db = require("../db")
const {buildQuery,buildCountQuery, buildDeleteQuery} = require("../utils/queryBuilder")

exports.create = ({transaction_date, total, method, payment_status, paymnt, change}) => {
    const stmt = db.prepare(`
    INSERT INTO transactions (
        transaction_date,
        total,
        method,
        payment_status,
        payment,
        change
    )
    VALUES (
        ?,
        ?,
        ?,
        ?,
        ?,
        ?
    );    
    `)
    return stmt.run(transaction_date, total, method, payment_status, change)
}

exports.createItem = ({transaction_id, product_id, quantity, price}) => {
    const stmt = db.prepare(`
        INSERT INTO transaction_items (transaction_id, product_id, quantity, price)
        VALUES (?,?,?,?)
    `)
    return stmt.run(transaction_id, product_id, quantity, price)
}