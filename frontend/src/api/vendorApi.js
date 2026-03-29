export const getVendors = (params) => {
  return window.api.getVendors(params)
}

export const createVendor = (data) => {
  return window.api.createVendor(data)
}

export const searchVendor = (keyword) => {
  return window.api.searchVendor(keyword)
}

export const deleteVendor = (id) => {
  return window.api.deleteVendor(id)
}

export const getVendorById = (id) => {
  return window.api.getVendorById(id)
}