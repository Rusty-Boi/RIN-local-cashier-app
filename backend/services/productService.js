const repo = require("../repositories/productRepository")

exports.createProduct = (data) => {
    if(!data.name || !data.price){
        throw new Error("Invalid Product")
    }
    const result = repo.create({vendor_id: data.vendor_id,name: data.name,price: data.price})
    return result
}

exports.getProducts = (params) => {
    const {result, total} = repo.getAll(params)
    const totalPages = Math.ceil(total.total / params.pageSize)
    console.log(result)
    console.log(`Total data: ${total.total} pageSize: ${params.pageSize} Total pages: ${totalPages}`)
    return { data: result, totalPages: totalPages}
}

exports.deleteProduct = (id) => {
    const result = repo.delete(id)
    return {success: result.changes > 0}
}

exports.getProductByVendor = (vendor_id) => {
    const result = repo.getProductByVendor(vendor_id)
    return result
}