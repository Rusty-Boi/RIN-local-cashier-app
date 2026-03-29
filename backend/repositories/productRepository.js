const db = require("../db")
const {buildQuery, buildDeleteQuery} = require("../utils/queryBuilder")

exports.create = ({vendor_id, name, price}) => {
    const stmt = db.prepare(`
        INSERT INTO products (vendor_id, name, price) 
        VALUES (@vendor_id, @name, @price)`)
    return stmt.run({vendor_id, name, price})
}

exports.getAll = (params) => {
    const {dataQuery, countQuery, values, countValues} = buildQuery({
        table: "products p",
        join: "JOIN vendors v ON v.id = p.vendor_id",
        select: "p.id, p.name, p.price, p.category, v.name AS vendor_name",
        searchColumn: "p.name",
        search: params.search,
        order: params.order,
        filterBy: params.filterBy,
        sortBy: "p.name",
        page: params.page,
        pageSize: params.pageSize
    })

    try {
        const result = db.prepare(dataQuery).all(...values)
        const total = db.prepare(countQuery).get(...countValues)
        return {result, total}
    } catch (err){
        console.log(err)
    }

    return result
}

exports.delete = (id) => {
    const query = buildDeleteQuery({table: "products"})
    try {
        return db.prepare(query).run(id)
    } catch (err){
        console.log(err)
    }
}

exports.getProductByVendor = (vendor_id) => {
    const query = `SELECT * FROM products WHERE vendor_id = ?`
    try {
        return db.prepare(query).run(vendor_id)
    } catch (err){
        console.log(err)
    }
}