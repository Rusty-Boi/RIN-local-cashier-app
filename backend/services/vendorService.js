const repo = require("../repositories/vendorRepository")

exports.create = (data) => {
    if(!data.name){
        throw new Error("Invalid Data!")
    }

    return repo.create(data.name,data.created_by,data.modified_by)
}

exports.getVendors = (params) => {
    const {result, total} = repo.getAll(params)
    const totalPages = Math.ceil(total.total / params.pageSize)
    return { data: result, totalPages: totalPages}
}

exports.searchVendors = (keyword) => {
    
    const result = repo.searchVendor(keyword)
    return {data: result}
}

exports.deleteVendor = (id) => {
    const result = repo.delete(id)
    console.log(result)
    return {success: result.changes > 0}
}

exports.getVendorById = (id) => {
    if(!id) {
       throw new Error("Vendor ID required")
    }

    return repo.getVendorById(id)
}