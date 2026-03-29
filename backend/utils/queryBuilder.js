exports.buildQuery = ({
    table,
    join = "",
    select = "*",
    searchColumn,
    search,
    filterBy,
    sortBy,
    order,
    page = 1,
    pageSize = 10
}) => {

    let baseQuery = `FROM ${table} ${join} WHERE 1=1`
    const values = []

    if (search && searchColumn) {
        baseQuery += ` AND ${searchColumn} LIKE ?`
        values.push(`%${search}%`)
    }

    const filterMap = {
        vendor_name: "v.name",
        price: "p.price",
        product_name: "p.name"
    }

    // FILTER
    if (filterBy) {
        for (const key in filterBy) {
            const column = filterMap[key]

            if (column && filterBy[key] !== undefined && filterBy[key] !== "") {
                baseQuery += ` AND ${column} = ?`
                values.push(filterBy[key])
            }
        }
    }

    if (!sortBy) {
        sortBy = "id"
    }

    const sortOrder = order === "DESC" ? "DESC" : "ASC"

    const offset = (page - 1) * pageSize

    const dataQuery = `
        SELECT ${select}
        ${baseQuery}
        ORDER BY ${sortBy} ${sortOrder}
        LIMIT ? OFFSET ?
    `

    const countQuery = `
        SELECT COUNT(*) as total
        ${baseQuery}
    `

    return {
        dataQuery,
        countQuery,
        values: [...values, pageSize, offset],
        countValues: values
    }
}

exports.buildCountQuery = ({
  table,
  searchColumn,
  search
}) => {

  let query = `SELECT COUNT(*) as total FROM ${table} WHERE 1=1`
  const values = []

  if (search && searchColumn) {
    query += ` AND ${searchColumn} LIKE ?`
    values.push(`%${search}%`)
  }

  return { query, values }
}

exports.buildDeleteQuery = ({ table }) => {
  let query = `DELETE FROM ${table} WHERE id = ?`
  return query
}