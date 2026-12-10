import axios from 'axios'
import { ADMIN_BASE_URL, RENTER_BASE_URL, PRODUCTS_ALL,PRODUCT_ADD,PRODUCT_DELETE,PRODUCT_UPDATE,PRODUCT_VIEW,PRODUCTS_UPDATE_STATUS,RENTER_PRODUCTS_ALL} from '../endpoints'

//FOR Admin
export const productsAll = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + PRODUCTS_ALL, data)
    return response.data
}

export const productUpdateStatus = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + PRODUCTS_UPDATE_STATUS, data)
    return response.data
}

//For Renter
export const renter_productsAll = async (data) => {
    const response = await axios.post(RENTER_BASE_URL + RENTER_PRODUCTS_ALL, data)
    return response.data
}
export const addProduct = async (data) => {
    const response = await axios.post(RENTER_BASE_URL + PRODUCT_ADD, data)
    return response.data
	
}
export const updateProduct = async (data) => {
    const response = await axios.post(RENTER_BASE_URL + PRODUCT_UPDATE, data)
    return response.data
	
}
export const viewProduct = async (data) => {
    const response = await axios.post(RENTER_BASE_URL + PRODUCT_VIEW, data)
    return response.data

	
}
export const deleteProduct = async (data) => {
    const response = await axios.post(RENTER_BASE_URL + PRODUCT_DELETE, data)
    return response.data
	
}
