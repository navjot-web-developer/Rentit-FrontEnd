import axios from 'axios'
import { ADMIN_BASE_URL, RENTER_BASE_URL, PRODUCTS_ALL,PRODUCT_ADD,RENTER_PRODUCTS_ALL} from '../endpoints'

//FOR Admin
export const productsAll = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + PRODUCTS_ALL, data)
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
