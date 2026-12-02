import axios from 'axios'
import { ADMIN_BASE_URL, LOGIN } from '../endpoints'

export const login = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + LOGIN, data)
    return response.data
}

