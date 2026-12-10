import axios from 'axios'
import { ADMIN_BASE_URL, CATEGORY_ALL,CATEGORY_MIN_DATA,CATEGORY_ADD,CATEGORY_SINGLE_DATA,CATEGORY_UPDATE,CATEGORY_DELETE,CATEGORY_CHANGE_STATUS} from '../endpoints'
import { getToken } from "./authService";

export const categoryAll = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_ALL, data,{headers: getToken()})
    return response.data
}

export const categoryMinData = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_MIN_DATA, data)
    return response.data
}

export const singleCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_SINGLE_DATA, data)
    return response.data
}

export const addCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_ADD, data)
    return response.data
}

export const editCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_UPDATE, data)
    return response.data
}

export const deleteCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_DELETE, data)
    return response.data
}

export const changeStatus = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_CHANGE_STATUS, data)
    return response.data
}

