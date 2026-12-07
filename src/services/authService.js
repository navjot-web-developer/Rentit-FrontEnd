import axios from 'axios'
import { ADMIN_BASE_URL, LOGIN } from '../endpoints'

export const getToken = () => {
    let token = localStorage.getItem("token")
    return {
        Authorization: token
    }
}

export default function setItems(data) {
    localStorage.setItem("token", data.token)
    localStorage.setItem("userType", data.userType)
    localStorage.setItem("name", data.name)
    localStorage.setItem("email", data.email)
    localStorage.setItem("_id", data._id)
}


export const login = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + LOGIN, data)
    return response.data
}

