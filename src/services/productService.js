import axios from 'axios'
import { ADMIN_BASE_URL, PRODUCT_ALL } from '../endpoints'

export const productAll = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + PRODUCT_ALL, data)
    return response.data
}
/*export const addSubCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + SUB_CATEGORY_ADD, data)
    return response.data
	
	
}*/
