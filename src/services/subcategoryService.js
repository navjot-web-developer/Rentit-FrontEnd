import axios from 'axios'
import { ADMIN_BASE_URL, SUB_CATEGORY_ALL,GET_LIST_ACC_CATEGORY,SUB_CATEGORY_ADD,SUB_CATEGORY_SINGLE_DATA,SUB_CATEGORY_UPDATE,SUB_CATEGORY_DELETE,SUB_CATEGORY_CHANGE_STATUS } from '../endpoints'

export const subcategoryAll = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + SUB_CATEGORY_ALL, data)
    return response.data
}
export const getListAccToCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + GET_LIST_ACC_CATEGORY, data)
    return response.data
}
export const addSubCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + SUB_CATEGORY_ADD, data)
    return response.data
	
	
}
export const singleSubCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + SUB_CATEGORY_SINGLE_DATA, data)
    return response.data
}
export const updateSubCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + SUB_CATEGORY_UPDATE, data)
    return response.data
}
export const deleteSubCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + SUB_CATEGORY_DELETE, data)
    return response.data
}

export const changeStatus = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + SUB_CATEGORY_CHANGE_STATUS, data)
    return response.data
}
