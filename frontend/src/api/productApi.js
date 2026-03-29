export const getProducts = (params) => {
  return window.api.getProducts(params)
}

export const createProduct = (params) => {
  return window.api.createProduct(params)
}

export const deleteProduct = (id) => {
  return window.api.deleteProduct(id)
}

export const getProductByVendor = (vendor_id) => {
  return window.api.getProductByVendor(vendor_id)
}