const db = require("../db")
const {buildQuery,buildDeleteQuery} = require("../utils/queryBuilder")

exports.getAll = (params) => {
    const {dataQuery, countQuery, values, countValues} = buildQuery({
        table: "vendors",
        searchColumn: "name",
        ...params
    })
    try {
        const result = db.prepare(dataQuery).all(...values)
        const total = db.prepare(countQuery).get(...countValues)
        return {result, total}
    } catch (err){
        console.log(err)
    }
}

exports.searchVendor = (keyword) => {
    const stmt = db.prepare(`SELECT id, name FROM vendors WHERE name like ?`)
    return stmt.all(`%${keyword}%`)
}

exports.create = (name,created_by,modified_by) => {
    const stmt = db.prepare(`INSERT INTO vendors (name, created_by, modified_by) 
        VALUES (?, ?, ?)`)
    return stmt.run(name,created_by,modified_by)
}

exports.delete = (id) => {
    const query = buildDeleteQuery({table: "vendors"})
    try {
        return db.prepare(query).run(id)
    } catch (err){
        console.log(err)
    }
}

exports.getVendorById = (id) => {
    const stmt = db.prepare(`
        SELECT id, name
        FROM vendors
        WHERE id = ?    
    `)

    return stmt.get(id)
}