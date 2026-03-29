export const createTransaction = (params) => {
  return window.api.createTransaction(params)
}

export const initializeStock = (params) => {
  return window.api.initializeStock(params)
}

export const adjustStock = (params) => {
  return window.api.adjustStock(params)
}

export const refundTransaction = (params) => {
  return window.api.refundTransaction(params)
}

export const getOperationalStocks = (params) => {
  return window.api.getOperationalStocks(params)
}